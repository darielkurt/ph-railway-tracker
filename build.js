// Assembles index.html from src/app.html and the data fragments.
// Run: node build.js        (add a folder name, e.g. `node build.js dist`, to also write the publishable site there)
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const parts = ['nscr', 'mmsp', 'mrt7', 'lrt1'].map(n => require(path.join(dir, 'src/data', n + '.js')));

const data = {
  meta: { lastUpdated: '2026-12-15' },
  lines: parts.map(p => p.line),
  references: Object.assign({}, ...parts.map(p => p.refs)),
};

// Check: every sourceId must exist in references.
const missing = new Set();
(function walk(o) {
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o)) return o.forEach(walk);
  for (const k of Object.keys(o)) {
    if (k === 'sourceIds') o[k].forEach(id => { if (!data.references[id]) missing.add(id); });
    else walk(o[k]);
  }
})(data.lines);
if (missing.size) { console.error('Unknown sourceIds:', [...missing]); process.exit(1); }

// Photos: src/data/photos.js, joined to each station. A photo missing its author, licence,
// date, source link or file stops the build.
const photoCfg = require(path.join(dir, 'src/data/photos.js'));
const photoErrs = require(path.join(dir, 'photo-tools.js')).check(photoCfg.photos, data.lines.flatMap(l => l.stations.map(s => s.id)));
if (photoErrs.length) { console.error(photoErrs.join('\n')); process.exit(1); }
data.lines.forEach(l => l.stations.forEach(s => { if ((photoCfg.photos[s.id] || []).length) s.photos = photoCfg.photos[s.id]; }));
// The dashboard's photo for a line must be a real photo of the new works at one of its stations.
Object.keys(photoCfg.lead || {}).forEach(id => {
  const l = data.lines.find(x => x.id === id), s = l && l.stations.find(x => x.id === photoCfg.lead[id]), p = s && (s.photos || [])[0];
  if (!p || p.shows || p.kind !== 'photo') { console.error('Lead photo for ' + id + ' must be a station on that line whose first photo shows the new works: ' + photoCfg.lead[id]); process.exit(1); }
  l.leadStation = s.id;
});

// News feed: the links in src/data/news.json plus every article the tracker already cites.
const newsCfg = require(path.join(dir, 'src/data/news.js'));
const { urlKey, check } = require(path.join(dir, 'news-tools.js'));
const newsErrs = check(newsCfg.items, newsCfg, data.lines.map(l => l.id));
if (newsErrs.length) { console.error(newsErrs.join('\n')); process.exit(1); }
// How the tracker uses each cited source decides its category: a source behind a completion
// figure is "progress", one behind only an opening target is "schedule", the rest "news".
const RANK = { progress: 3, schedule: 2, news: 1 };
const CTX = { completion: 'progress', components: 'progress', rollingStock: 'progress', targetPartial: 'schedule', targetFull: 'schedule', targetOpening: 'schedule' };
const use = {};
data.lines.forEach(L => (function walk(o, ctx) {
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o)) return o.forEach(x => walk(x, ctx));
  for (const k of Object.keys(o)) {
    if (k === 'sourceIds') o[k].forEach(id => {
      const u = use[id] || (use[id] = { cat: 'news', lines: new Set() });
      if (RANK[ctx] > RANK[u.cat]) u.cat = ctx;
      u.lines.add(L.id);
    });
    else walk(o[k], CTX[k] || ctx);
  }
})(L, 'news'));
const byUrl = new Map();
newsCfg.items.forEach(it => byUrl.set(urlKey(it.url), { url: it.url, title: it.title, summary: it.summary, source: it.source, date: it.date, category: it.category, lines: it.lines, unchecked: it.unchecked || undefined }));
Object.keys(data.references).forEach(id => {
  const r = data.references[id];
  if (r.type === 'Reference' || !r.url) return;
  const k = urlKey(r.url), u = use[id];
  const lines = u ? [...u.lines] : data.lines.filter(l => l.id.split('-')[0] === id.split('-')[0]).map(l => l.id);
  if (byUrl.has(k)) byUrl.get(k).cited = true;
  else byUrl.set(k, { url: r.url, summary: r.claim, source: r.source, date: r.date, category: u ? u.cat : 'news', lines, cited: !!u, unchecked: true });
});
data.news = {
  categories: Object.keys(newsCfg.categories).map(id => ({ id, label: newsCfg.categories[id].label })),
  items: [...byUrl.values()].sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))),
};

const doc = `/* =====================================================================
   RAILWAY_DATA: the only place that holds railway facts. To update the tracker,
   replace this whole block. The UI code below never needs to change.

   RULE: a figure is shown only if it has a value AND at least one sourceId
   that exists in "references". Anything else renders as "Unreported".
   Never estimate. If a source gives no number, leave the value out.

   meta.lastUpdated   "YYYY-MM-DD"
   references{}       id -> { claim, source, date "YYYY-MM-DD" | "YYYY-MM" | "",
                        type "Official report" | "News article" |
                             "Contractor or drone update" | "Reference", url }
   lines[]            id (also the page address, e.g. #nscr), name, shortName,
                      status, summary, note,
                      completion, targetPartial, targetFull, rollingStock,
                      segments[], stations[], alignments[] (optional)
   completion         { value: number | null, range: [low, high] (optional),
                        approx: true (shows "~"), asOf: date,
                        asOfBasis: "reported" when the source gives only its
                        publication date, basis: "station" | "package" |
                        "group" | "phase", note, sourceIds[] }
   targetPartial/Full { text, sourceIds[] }
   rollingStock       { status, detail, sourceIds[] }   (line-level)
   segments[]         { id, name, note, status, completion, targetLabel,
                        targetOpening { text, sourceIds[] } }
   stations[]         in route order: { id, name, city, segmentId,
                        structure "Elevated" | "Underground" | "At grade" | null,
                        packageId, contractor, interchanges[], amenities[],
                        lat, lng (null = not on the map), coordApprox,
                        status, note, completion, components{}, sourceIds[],
                        photos[] (optional, from src/data/photos.js) }
   photos[]           best first: { file (under photos/), caption, takenOn, author,
                        licence, licenceUrl, sourceUrl, kind "photo" | "render",
                        shows "old-station" (optional), thumb (optional small copy) }.
                        No photos = "No photo yet". A line's leadStation (optional) names
                        the station whose photo shows on the dashboard.
   components{}       keys: civil, roofing, elevators, platformDoors, trackwork
                      each one of: { value: 70, sourceIds }      -> "70%"
                                   { status: "Delivered", sourceIds }
                                   { ongoing: true, sourceIds }  -> "Exact % Unreported"
                                   (missing)                     -> "Unreported"
   news               built from src/data/news.json and the cited references:
                      { categories[] { id, label }, items[] { url, title (headline,
                        optional), summary, source, date, category, lines[], cited,
                        unchecked (not confirmed against the live page) } }
   alignments[]       lists of station ids to join with a route line; use more
                      than one list for a branch. Default: all stations in order.

   Example station:
   { "id": "nscr-balagtas", "name": "Balagtas", "city": "Balagtas, Bulacan",
     "segmentId": "nscr-p1", "structure": "Elevated", "packageId": "CP02",
     "contractor": "Sumitomo Mitsui Construction", "interchanges": [],
     "amenities": [], "lat": 14.82521, "lng": 120.90603, "coordApprox": true,
     "completion": { "value": 98, "basis": "station", "asOf": "2026-12-07",
                     "asOfBasis": "reported", "sourceIds": ["nscr-3"] },
     "components": { "trackwork": { "ongoing": true, "sourceIds": ["nscr-3"] } },
     "sourceIds": ["nscr-1"] }
   ===================================================================== */
const RAILWAY_DATA = ${JSON.stringify(data, null, 1)};`;

const html = fs.readFileSync(path.join(dir, 'src/app.html'), 'utf8').replace('/*__RAILWAY_DATA__*/', () => doc);
fs.writeFileSync(path.join(dir, 'index.html'), html);
// `node build.js dist` also writes the folder the web host publishes: the page and the
// station photos only, so notes, tools and source files stay off the live site.
if (process.argv[2]) {
  const out = path.resolve(dir, process.argv[2]);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, 'photos'), { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), html);
  fs.readdirSync(path.join(dir, 'photos'), { withFileTypes: true }).filter(e => e.isDirectory())
    .forEach(e => fs.cpSync(path.join(dir, 'photos', e.name), path.join(out, 'photos', e.name), { recursive: true }));
}
const n = data.lines.reduce((a, l) => a + l.stations.length, 0);
console.log('Built index.html:', data.lines.length, 'lines,', n, 'stations,', Object.keys(data.references).length, 'references,', data.news.items.length, 'news links,', Math.round(html.length / 1024) + ' KB');
