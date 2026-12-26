// Puts the tracker's data together and checks it. The site build reads everything from here.
// A failed check throws, which stops the build.
//
// RULE: a figure is shown only if it has a value AND at least one sourceId that exists in
// "references". A fact with no report is left out of the page; a missing built figure reads "No figure reported". Never estimate. If a source gives
// no number, leave the value out.
//
// meta.lastUpdated   "YYYY-MM-DD"
// references{}       id -> { claim, source, date "YYYY-MM-DD" | "YYYY-MM" | "",
//                      type "Official report" | "News article" |
//                           "Contractor or drone update" | "Reference", url }
// lines[]            id (also the page address, e.g. /nscr/), name, shortName,
//                    status, summary, note,
//                    completion, targetPartial, targetFull, rollingStock,
//                    segments[], stations[], alignments[] (optional)
// completion         { value: number | null, range: [low, high] (optional),
//                      approx: true (shows "~"), asOf: date,
//                      asOfBasis: "reported" when the source gives only its
//                      publication date, basis: "station" | "package" |
//                      "group" | "phase", note, sourceIds[] }
// targetPartial/Full { text, sourceIds[], and for the home page, each taken word for word
//                      from text: date (the date alone), note (optional, shown under it),
//                      label (optional, replaces "First part opens" or "Whole line opens") }
// rollingStock       { status, detail, sourceIds[] }   (line-level)
// segments[]         { id, name, note, status, completion, targetLabel,
//                      targetOpening { text, sourceIds[] } }
// stations[]         in route order: { id, name, city, segmentId,
//                      structure "Elevated" | "Underground" | "At grade" | null,
//                      packageId, contractor, interchanges[], amenities[],
//                      lat, lng (null = not on the map), coordApprox,
//                      status, note, completion, started, components{}, sourceIds[],
//                      landmarks { places[], sourceIds[] } (optional: places the
//                      station's own Wikipedia article names as near it),
//                      photos[] (optional, from photos.js),
//                      slug (added here: the id without its line prefix, used in
//                      the page address, e.g. /nscr/balagtas/) }
// photos[]           best first: { file (under photos/), caption, takenOn, author,
//                      licence, licenceUrl, sourceUrl, kind "photo" | "render",
//                      shows "old-station" (optional), notStation (optional),
//                      thumb (optional small copy) }.
//                      No photos = none shown. A line's leadStation (optional) names
//                      the station whose photo shows on the home page, and headerStations
//                      (optional) lists the station ids for its header photos, in order.
// started            { text, basis "station" | "section", asOf, asOfBasis, sourceIds[] }
//                    A source says work has begun on this station or its section (a
//                    whole line "under construction" is not enough). Counts only when the
//                    station has no percent: it shows "Work started" and the
//                    green outline dot. Never store it as a number.
// components{}       keys: civil, roofing, elevators, platformDoors, trackwork
//                    each one of: { value: 70, sourceIds }      -> "70%"
//                                 { status: "Delivered", sourceIds }
//                                 { ongoing: true, sourceIds }  -> its note, with no percent
//                                 (missing)                     -> no row
// news               built from news.json and the cited references:
//                    { categories[] { id, label }, items[] { url, title (headline,
//                      optional), summary, source, date, category, lines[], cited,
//                      unchecked (not confirmed against the live page),
//                      ref (a cited source's id: its label comes from the ledger) } }
// faq                { sources{}, claims{}, questions[] } from faq.json; the shape is in faq.js
// videos             { items[], topics{}, channels{} }; the shape is in videos.js. Each station also
//                    gets videos[], the ones that name it
// alignments[]       lists of station ids to join with a route line; use more
//                    than one list for a branch. Default: all stations in order.
//
// Example station:
// { "id": "nscr-balagtas", "name": "Balagtas", "city": "Balagtas, Bulacan",
//   "segmentId": "nscr-p1", "structure": "Elevated", "packageId": "CP02",
//   "contractor": "Sumitomo Mitsui Construction", "interchanges": [],
//   "amenities": [], "lat": 14.82521, "lng": 120.90603, "coordApprox": true,
//   "completion": { "value": 98, "basis": "station", "asOf": "2026-12-07",
//                   "asOfBasis": "reported", "sourceIds": ["nscr-3"] },
//   "components": { "trackwork": { "ongoing": true, "sourceIds": ["nscr-3"] } },
//   "sourceIds": ["nscr-1"] }
const LAST_UPDATED = '2026-12-15';

function load() {
  // Start from fresh copies so a second load never sees the first one's changes.
  const parts = ['nscr', 'mmsp', 'mrt7', 'lrt1'].map(n => JSON.parse(JSON.stringify(require('./' + n + '.js'))));
  const data = {
    meta: { lastUpdated: LAST_UPDATED },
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
  if (missing.size) throw new Error('Unknown sourceIds: ' + [...missing].join(', '));

  // "Started" is a sourced status, not a figure.
  data.lines.forEach(l => l.stations.forEach(s => {
    const g = s.started;
    if (g === undefined) return;
    if (!g || !g.text || !(g.sourceIds || []).length || !['station', 'section'].includes(g.basis) || 'value' in g || 'range' in g)
      throw new Error('Started on ' + s.id + ' needs text, sourceIds and basis "station" or "section", and no number');
  }));

  // Page addresses: a station's slug is its id without the line prefix. Two stations on
  // one line must not share a slug.
  data.lines.forEach(l => {
    const seen = new Set();
    l.stations.forEach(s => {
      s.slug = s.id.replace(/^[a-z0-9]+-/, '');
      if (!s.slug || seen.has(s.slug)) throw new Error('Station address is empty or used twice on ' + l.id + ': ' + s.id);
      seen.add(s.slug);
    });
  });

  // Photos: photos.js, joined to each station. A photo missing its author, licence,
  // date, source link or file stops the build.
  const photoCfg = require('./photos.js');
  const photoErrs = require('../../photo-tools.js').check(photoCfg.photos, data.lines.flatMap(l => l.stations.map(s => s.id)));
  if (photoErrs.length) throw new Error(photoErrs.join('\n'));
  data.lines.forEach(l => l.stations.forEach(s => { if ((photoCfg.photos[s.id] || []).length) s.photos = photoCfg.photos[s.id]; }));
  // The home page's photo for a line must be a real photo of the new works at one of its stations.
  Object.keys(photoCfg.lead || {}).forEach(id => {
    const l = data.lines.find(x => x.id === id), s = l && l.stations.find(x => x.id === photoCfg.lead[id]), p = s && (s.photos || [])[0];
    if (!p || p.shows || p.kind !== 'photo') throw new Error('Lead photo for ' + id + ' must be a station on that line whose first photo shows the new works: ' + photoCfg.lead[id]);
    l.leadStation = s.id;
  });
  // The stations whose photos show in a line's header, in order. Each must be on that line.
  Object.keys(photoCfg.header || {}).forEach(id => {
    const l = data.lines.find(x => x.id === id), ids = photoCfg.header[id];
    if (!l || !Array.isArray(ids)) throw new Error('Header photos are for an unknown line or are not a list: ' + id);
    const bad = ids.filter(sid => !l.stations.some(x => x.id === sid));
    if (bad.length) throw new Error('Header photos for ' + id + ' name stations not on that line: ' + bad.join(', '));
    l.headerStations = ids.slice();
  });

  // News feed: the links in news.json plus every article the tracker already cites.
  const newsCfg = require('./news.js');
  const { urlKey, check } = require('../../news-tools.js');
  const newsErrs = check(newsCfg.items, newsCfg, data.lines.map(l => l.id));
  if (newsErrs.length) throw new Error(newsErrs.join('\n'));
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
    // A cited source carries its own fact-check verdict (ledger id ref:<id>), so the news
    // page labels it from that, not as an unchecked link.
    else byUrl.set(k, { url: r.url, summary: r.claim, source: r.source, date: r.date, category: u ? u.cat : 'news', lines, cited: !!u, ref: id });
  });
  data.news = {
    categories: Object.keys(newsCfg.categories).map(id => ({ id, label: newsCfg.categories[id].label })),
    items: [...byUrl.values()].sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))),
  };

  // The FAQ: answers built from claims, each with its sources (see faq.js).
  const faq = require('./faq.js');
  const faqErrs = faq.check();
  if (faqErrs.length) throw new Error(faqErrs.join('\n'));
  data.faq = { sources: faq.sources, claims: faq.claims, questions: faq.questions };

  // Videos: joined to each station they name (see videos.js).
  const vid = require('./videos.js');
  const vidErrs = vid.check(data.lines);
  if (vidErrs.length) throw new Error(vidErrs.join('\n'));
  data.videos = { items: vid.items, topics: vid.topics, channels: vid.channels };
  data.lines.forEach(l => l.stations.forEach(s => {
    const own = vid.items.filter(v => v.stations.includes(s.id));
    if (own.length) s.videos = own;
  }));
  return data;
}

module.exports = { load };

// `node src/data/index.js` runs the checks alone and prints the counts.
if (require.main === module) {
  const d = load();
  const n = d.lines.reduce((a, l) => a + l.stations.length, 0);
  console.log('Data OK:', d.lines.length, 'lines,', n, 'stations,', Object.keys(d.references).length, 'references,', d.news.items.length, 'news links,', Object.keys(d.faq.claims).length, 'FAQ claims,', d.videos.items.length, 'videos');
}
