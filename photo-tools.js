// Station photo helpers, shared by the site build (src/data/index.js).
//   node photo-tools.js find [line]   list reusable Wikimedia Commons photos for each station
//                                     (line: nscr, mmsp, mrt7 or lrt1; default all).
//                                     Writes photos/candidates.json and photos/review.html.
//                                     It changes no data: a person picks what goes on the page.
//                                     Wikimedia limits how fast it may be asked, so a full run
//                                     takes about half an hour. A stopped run resumes; add
//                                     --fresh to look everything up again.
//   node photo-tools.js add <picks.json>  copy picked photos into photos/ and list them in
//                                     src/data/photos.json. picks.json is
//                                     { "<station id>": { "title": "<Commons file name>", "caption": "...",
//                                       "kind": "photo" | "render", "shows": "old-station" (optional) } }.
//                                     Licence, author and date are read again from Commons, never typed in.
//   node photo-tools.js search [line]    look for photos by words, not by article: the station's name
//                                     plus the line's name, across all of Commons. This finds
//                                     construction photos filed outside the station's own category.
//                                     Writes photos/search.json and photos/search.html. Changes no data.
//   node photo-tools.js thumbs            make the small copy of any photo that lacks one ("add" does
//                                     this itself; this is for photos added by hand).
// "find" starts from each station's Wikipedia article (src/data/photos.js, wiki{}), follows
// it to the station's Commons category, and reads each photo's licence, author and date from
// Commons itself. Only photos under a licence that allows reuse are listed.
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const LINE_FILES = ['nscr', 'mmsp', 'mrt7', 'lrt1'];
const UA = 'railway-tracker-photo-finder/1.0 (static site build tool)';
const KINDS = ['photo', 'render'];
const PHOTOS_JSON = path.join(dir, 'src/data/photos.json');
const NEED = ['file', 'caption', 'takenOn', 'author', 'licence', 'sourceUrl', 'kind'];

// ---- Build check ----
// Returns a list of problems with photos{}; empty means every photo may be shown.
function check(photos, stationIds) {
  const errs = [];
  Object.keys(photos || {}).forEach(id => {
    if (!stationIds.includes(id)) errs.push('Photo for unknown station: ' + id);
    (photos[id] || []).forEach((p, i) => {
      const at = id + ' photo ' + (i + 1);
      NEED.forEach(k => { if (!p[k]) errs.push(at + ': missing ' + k); });
      if (p.kind && !KINDS.includes(p.kind)) errs.push(at + ': kind must be one of ' + KINDS.join(', '));
      if (p.takenOn && !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(p.takenOn)) errs.push(at + ': takenOn must be YYYY, YYYY-MM or YYYY-MM-DD');
      if (p.licence && !/public domain|cc0/i.test(p.licence) && !p.licenceUrl) errs.push(at + ': missing licenceUrl');
      ['file', 'thumb'].forEach(k => { if (p[k] && !fs.existsSync(path.join(dir, 'photos', p[k]))) errs.push(at + ': file not found: photos/' + p[k]); });
    });
  });
  return errs;
}

// ---- Wikimedia ----
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function api(host, params) {
  const url = 'https://' + host + '/w/api.php?' + new URLSearchParams(Object.assign({ format: 'json', formatversion: '2', maxlag: '5' }, params));
  // One request at a time with a short pause; when Wikimedia says slow down, wait as long as it asks.
  let last = '';
  for (let i = 0; i < 8; i++) {
    await sleep(200);
    let wait = 3000 * (i + 1);
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      last = 'HTTP ' + r.status;
      if (r.ok) { const j = await r.json(); if (!j.error) return j; last = j.error.code; }
      const ra = Number(r.headers.get('retry-after'));
      if (ra) wait = Math.max(wait, ra * 1000);
    } catch (e) { last = e.message; }
    await sleep(Math.min(wait, 60000));
  }
  throw new Error('Wikimedia did not answer (' + last + '): ' + url);
}
const chunks = (a, n) => a.length ? [a.slice(0, n), ...chunks(a.slice(n), n)] : [];
const text = html => String(html || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// Licences that allow reuse with credit. Anything else on Commons is listed as "check".
const FREE = /^(cc[ -]by(-sa)?[ -]\d|cc0|public domain|pdm|attribution)/i;
// Not photographs of a station: maps, logos, signs, diagrams.
const NOT_PHOTO = /\b(logo|map|icon|diagram|symbol|signage|roundel|wordmark|route|layout|seal|flag)\b/i;

// Wikipedia article -> { title after redirects, exists, Commons category, article images }
async function articles(titles) {
  const out = {};
  for (const part of chunks([...new Set(titles)], 40)) {
    const q = { action: 'query', titles: part.join('|'), redirects: '1', prop: 'pageprops|images', ppprop: 'wikibase_item', imlimit: '500' };
    const j = await api('en.wikipedia.org', q);
    // A long image list comes in several answers; join them.
    for (let c = j.continue; c;) {
      const more = await api('en.wikipedia.org', Object.assign({}, q, c));
      (more.query.pages || []).forEach(p => { const t = j.query.pages.find(x => x.title === p.title); if (t && p.images) t.images = (t.images || []).concat(p.images); });
      c = more.continue;
    }
    const via = {};
    (j.query.normalized || []).concat(j.query.redirects || []).forEach(r => { via[r.from] = r.to; });
    const pages = {};
    (j.query.pages || []).forEach(p => { pages[p.title] = p; });
    part.forEach(t => {
      let to = t, anchored = false;
      for (let i = 0; i < 4 && via[to]; i++) to = via[to];
      const red = (j.query.redirects || []).find(r => r.to === to && r.tofragment);
      if (red) anchored = true;
      const p = pages[to] || {};
      out[t] = { title: to, exists: !p.missing && !!p.pageid, section: anchored, qid: p.pageprops && p.pageprops.wikibase_item, images: (p.images || []).map(i => i.title) };
    });
  }
  // Wikidata gives the station's own Commons category (P373).
  const qids = [...new Set(Object.values(out).map(o => o.qid).filter(Boolean))];
  const cat = {};
  for (const part of chunks(qids, 40)) {
    const j = await api('www.wikidata.org', { action: 'wbgetentities', ids: part.join('|'), props: 'claims', formatversion: '1' });
    Object.keys(j.entities || {}).forEach(q => {
      const c = (j.entities[q].claims || {}).P373;
      if (c && c[0].mainsnak.datavalue) cat[q] = c[0].mainsnak.datavalue.value;
    });
  }
  Object.values(out).forEach(o => { o.category = o.qid ? cat[o.qid] || null : null; });
  return out;
}

// Files in a Commons category and one level of its subcategories.
async function categoryFiles(category) {
  const files = new Set();
  const members = async (c, type) => {
    const j = await api('commons.wikimedia.org', { action: 'query', list: 'categorymembers', cmtitle: 'Category:' + c, cmtype: type, cmlimit: '200' });
    return (j.query.categorymembers || []).map(m => m.title);
  };
  (await members(category, 'file')).forEach(f => files.add(f));
  for (const sub of (await members(category, 'subcat')).slice(0, 12)) {
    (await members(sub.replace(/^Category:/, ''), 'file')).forEach(f => files.add(f));
  }
  return [...files];
}

// Licence, author and date for each file, read from Commons.
async function fileInfo(titles, width) {
  const out = {};
  for (const part of chunks([...new Set(titles)], 40)) {
    const j = await api('commons.wikimedia.org', { action: 'query', titles: part.join('|'), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: String(width || 480),
      iiextmetadatafilter: 'LicenseShortName|LicenseUrl|Artist|DateTimeOriginal|ImageDescription|Credit' });
    (j.query.pages || []).forEach(p => {
      const ii = p.imageinfo && p.imageinfo[0];
      if (!ii || p.missing) return;   // not on Commons (for example a fair-use file kept on Wikipedia only)
      const m = ii.extmetadata || {}, v = k => text(m[k] && m[k].value);
      const d = /(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(v('DateTimeOriginal'));
      out[p.title] = {
        title: p.title.replace(/^File:/, ''), sourceUrl: ii.descriptionurl, thumb: ii.thumburl, url: ii.url, width: ii.width, height: ii.height, mime: ii.mime,
        takenOn: d ? [d[1], d[2], d[3]].filter(x => x && x !== '00').join('-') : '',
        author: v('Artist'), licence: v('LicenseShortName'), licenceUrl: v('LicenseUrl'), description: v('ImageDescription').slice(0, 300),
      };
    });
  }
  return out;
}

function usable(f) {
  if (!f) return 'not on Commons';
  if (f.mime !== 'image/jpeg' && f.mime !== 'image/png') return 'not a photo file';
  if (NOT_PHOTO.test(f.title)) return 'looks like a map, logo or sign';
  if (f.width < 800) return 'too small';
  if (!FREE.test(f.licence)) return 'licence needs a check: ' + (f.licence || 'none given');
  if (!f.author) return 'no author given';
  if (!f.takenOn) return 'no date given';
  return '';
}

async function find(only, fresh) {
  const cfg = require(path.join(dir, 'src/data/photos.js'));
  const lines = LINE_FILES.map(n => require(path.join(dir, 'src/data', n + '.js')).line).filter(l => !only || l.id.split('-')[0] === only);
  if (!lines.length) throw new Error('Unknown line: ' + only);
  const stations = lines.flatMap(l => l.stations.map(s => ({ line: l, s })));
  const art = await articles(stations.map(x => cfg.wiki[x.s.id]).filter(Boolean));
  // Results are saved after every station, so a run that stops can pick up where it left off.
  const file = path.join(dir, 'photos/candidates.json'), today = new Date().toISOString().slice(0, 10);
  fs.mkdirSync(path.join(dir, 'photos'), { recursive: true });
  const kept = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).stations : [];
  const save = rows => {
    const ids = new Set(rows.map(r => r.id));
    fs.writeFileSync(file, JSON.stringify({ foundOn: today, stations: kept.filter(r => !ids.has(r.id)).concat(rows) }, null, 1) + '\n');
  };
  const report = [];
  for (const { line, s } of stations) {
    const had = !fresh && kept.find(r => r.id === s.id && r.foundOn === today);
    if (had) { report.push(had); console.log(had.id.padEnd(24), String(had.photos.length).padStart(3), 'photos  (found earlier today)'); continue; }
    const want = cfg.wiki[s.id], a = want && art[want];
    const row = { id: s.id, name: s.name, line: line.id, status: s.status || '', foundOn: today, article: null, category: null, photos: [], skipped: 0, note: '' };
    if (!a || !a.exists) row.note = 'No Wikipedia article';
    else if (a.section || !/station/i.test(a.title)) row.note = 'No article of its own (a section of "' + a.title + '")';
    else {
      row.article = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(a.title.replace(/ /g, '_'));
      row.category = a.category;
      const from = {};
      a.images.forEach(t => { from[t] = 'article'; });
      if (a.category) (await categoryFiles(a.category)).forEach(t => { from[t] = from[t] ? 'article and category' : 'category'; });
      const info = await fileInfo(Object.keys(from));
      Object.keys(from).forEach(t => {
        const f = info[t], why = usable(f);
        if (why) { row.skipped++; return; }
        row.photos.push(Object.assign({ foundIn: from[t] }, f));
      });
      row.photos.sort((x, y) => y.takenOn.localeCompare(x.takenOn));
      if (!row.photos.length) row.note = 'No reusable photo found';
    }
    report.push(row);
    save(report);
    console.log(row.id.padEnd(24), String(row.photos.length).padStart(3), 'photos', row.photos.length ? ' newest ' + row.photos[0].takenOn : ' ' + row.note);
  }
  // A photo that turns up under two stations sits on a shared article; say so.
  const seen = {};
  report.forEach(r => r.photos.forEach(p => { (seen[p.title] = seen[p.title] || []).push(r.id); }));
  report.forEach(r => r.photos.forEach(p => { if (seen[p.title].length > 1) p.alsoUnder = seen[p.title].filter(x => x !== r.id); }));

  save(report);   // a one-line run keeps the other lines' results
  fs.writeFileSync(path.join(dir, 'photos/review.html'), reviewPage(JSON.parse(fs.readFileSync(file, 'utf8')).stations));

  console.log('\nLine           Stations  With a photo  Photos');
  lines.forEach(l => {
    const rows = report.filter(r => r.line === l.id);
    console.log(l.id.padEnd(15) + String(rows.length).padStart(8) + String(rows.filter(r => r.photos.length).length).padStart(14) + String(rows.reduce((n, r) => n + r.photos.length, 0)).padStart(8));
  });
  console.log('Total'.padEnd(15) + String(report.length).padStart(8) + String(report.filter(r => r.photos.length).length).padStart(14) + String(report.reduce((n, r) => n + r.photos.length, 0)).padStart(8));
  console.log('\nWrote photos/candidates.json and photos/review.html');
}

// Words that mark a photo as being about the line, for the word search.
const LINE_WORDS = {
  nscr: ['NSCR', '"North–South Commuter Railway"'],
  mmsp: ['"Metro Manila Subway"'],
  mrt7: ['"MRT-7"', '"MRT Line 7"'],
  lrt1: ['"LRT-1"', '"Cavite Extension"'],
};
async function search(only) {
  const lines = LINE_FILES.map(n => require(path.join(dir, 'src/data', n + '.js')).line).filter(l => !only || l.id.split('-')[0] === only);
  if (!lines.length) throw new Error('Unknown line: ' + only);
  const shown = fs.existsSync(PHOTOS_JSON) ? JSON.parse(fs.readFileSync(PHOTOS_JSON, 'utf8')) : {};
  // Search is limited harder than the rest of Commons, so go slowly and save after every station.
  const today = new Date().toISOString().slice(0, 10), report = [], file = path.join(dir, 'photos/search.json');
  fs.mkdirSync(path.join(dir, 'photos'), { recursive: true });
  const kept = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')).stations : [];
  const save = () => { const ids = new Set(report.map(r => r.id)); fs.writeFileSync(file, JSON.stringify({ foundOn: today, stations: kept.filter(r => !ids.has(r.id)).concat(report) }, null, 1) + '\n'); };
  for (const line of lines) for (const s of line.stations) {
    const had = kept.find(r => r.id === s.id && r.foundOn === today);
    if (had) { report.push(had); continue; }
    const name = s.name.replace(/\s*\(.*\)$/, ''), titles = new Set();
    for (const w of LINE_WORDS[line.id.split('-')[0]] || []) {
      await sleep(2000);
      const j = await api('commons.wikimedia.org', { action: 'query', list: 'search', srnamespace: '6', srlimit: '50', srsearch: '"' + name + '" ' + w });
      (j.query.search || []).forEach(x => titles.add(x.title));
    }
    const info = await fileInfo([...titles]);
    const now = (shown[s.id] || [])[0];
    const row = { id: s.id, name: s.name, line: line.id, status: s.status || '', foundOn: today, article: null, category: null, skipped: 0,
      note: now ? 'On the page now: ' + now.takenOn + (now.shows ? ' (' + now.shows + ')' : '') : 'No photo on the page', photos: [] };
    [...titles].forEach(t => { const f = info[t]; if (usable(f)) row.skipped++; else row.photos.push(Object.assign({ foundIn: 'search' }, f)); });
    row.photos.sort((x, y) => y.takenOn.localeCompare(x.takenOn));
    report.push(row);
    save();
    console.log(row.id.padEnd(24), String(row.photos.length).padStart(3), 'photos', row.photos.length ? ' newest ' + row.photos[0].takenOn : '');
  }
  save();
  fs.writeFileSync(path.join(dir, 'photos/search.html'), reviewPage(report));
  console.log('\nWrote photos/search.json and photos/search.html');
}

// A contact sheet for picking photos. Thumbnails load from Commons; nothing is copied.
function reviewPage(rows) {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const body = rows.map(r => '<section><h2>' + esc(r.name) + ' <small>' + esc(r.id) + (r.status ? ' · ' + esc(r.status) : '') + '</small></h2>' +
    '<p>' + (r.article ? '<a href="' + esc(r.article) + '">Wikipedia article</a>' : esc(r.note)) +
    (r.category ? ' · <a href="https://commons.wikimedia.org/wiki/Category:' + esc(encodeURIComponent(r.category.replace(/ /g, '_'))) + '">Commons category</a>' : '') +
    (r.article && !r.photos.length ? ' · ' + esc(r.note) : '') + '</p><div class="g">' +
    r.photos.map(p => '<figure><a href="' + esc(p.sourceUrl) + '"><img loading="lazy" src="' + esc(p.thumb) + '" alt=""></a><figcaption><b>' + esc(p.takenOn) + '</b> · ' + esc(p.licence) +
      '<br>' + esc(p.author.slice(0, 60)) + '<br><span>' + esc(p.title) + '</span>' + (p.alsoUnder ? '<br><i>Also under ' + esc(p.alsoUnder.join(', ')) + '</i>' : '') + '</figcaption></figure>').join('') +
    '</div></section>').join('\n');
  return '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Station photo candidates</title>' +
    '<style>body{font:14px/1.4 system-ui,sans-serif;margin:24px;color:#111}h2{margin:32px 0 4px;font-size:18px}small{font-weight:400;color:#666}' +
    '.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}figure{margin:0}img{width:100%;height:160px;object-fit:cover;border-radius:6px;background:#eee}' +
    'figcaption{font-size:12px;color:#444;margin-top:4px;overflow-wrap:anywhere}figcaption span{color:#888}i{color:#a40}</style>' +
    '<h1>Station photo candidates</h1><p>From Wikimedia Commons, newest first. Each links to its Commons page. Check the date: some articles cover an older station on the same site.</p>\n' + body + '\n';
}

// ---- Add picked photos ----
const SHOW_WIDTH = 960;   // wide enough for the station panel on a sharp screen
async function download(url, to) {
  let last = '';
  for (let i = 0; i < 6; i++) {
    await sleep(1000);
    let wait = 5000 * (i + 1);
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      last = 'HTTP ' + r.status;
      if (r.ok) { fs.writeFileSync(to, Buffer.from(await r.arrayBuffer())); return; }
      const ra = Number(r.headers.get('retry-after'));
      if (ra) wait = Math.max(wait, ra * 1000);
    } catch (e) { last = e.message; }
    await sleep(Math.min(wait, 60000));
  }
  throw new Error('Could not download (' + last + '): ' + url);
}
async function add(file) {
  const picks = JSON.parse(fs.readFileSync(file, 'utf8'));
  const known = LINE_FILES.flatMap(n => require(path.join(dir, 'src/data', n + '.js')).line.stations.map(s => s.id));
  const photos = fs.existsSync(PHOTOS_JSON) ? JSON.parse(fs.readFileSync(PHOTOS_JSON, 'utf8')) : {};
  const info = await fileInfo(Object.values(picks).map(p => 'File:' + p.title), SHOW_WIDTH);
  let added = 0;
  const problems = [];
  for (const id of Object.keys(picks)) {
    const pick = picks[id], f = info['File:' + pick.title];
    const why = !known.includes(id) ? 'unknown station' : !pick.caption ? 'no caption' : usable(f);
    if (why) { problems.push(id + ': ' + why); continue; }
    const ext = f.mime === 'image/png' ? '.png' : '.jpg';
    const rel = id.split('-')[0] + '/' + id.split('-').slice(1).join('-') + ext;
    fs.mkdirSync(path.dirname(path.join(dir, 'photos', rel)), { recursive: true });
    // Commons serves a smaller copy; a photo already narrower than that is taken as it is.
    await download(f.width > SHOW_WIDTH ? f.thumb : f.url, path.join(dir, 'photos', rel));
    const entry = { file: rel, caption: pick.caption, takenOn: f.takenOn, author: f.author, licence: f.licence, licenceUrl: f.licenceUrl || undefined, sourceUrl: f.sourceUrl, kind: pick.kind || 'photo', shows: pick.shows || undefined };
    photos[id] = [entry].concat((photos[id] || []).filter(p => p.sourceUrl !== f.sourceUrl && p.file !== rel));
    fs.writeFileSync(PHOTOS_JSON, JSON.stringify(photos, null, 1) + '\n');
    added++;
    console.log('added', id.padEnd(24), f.takenOn.padEnd(11), f.licence.padEnd(13), f.author);
  }
  await thumbs();
  console.log('\n' + added + ' added, ' + problems.length + ' not added');
  if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
}

// A small copy of each photo, for the station list. Taken from Commons, not shrunk here,
// so the tool needs nothing installed.
const THUMB_WIDTH = 250;
async function thumbs() {
  const photos = JSON.parse(fs.readFileSync(PHOTOS_JSON, 'utf8'));
  const todo = Object.values(photos).flat().filter(p => !p.thumb && /commons\.wikimedia\.org\/wiki\/File:/.test(p.sourceUrl));
  const title = p => decodeURIComponent(p.sourceUrl.split('/wiki/')[1]).replace(/_/g, ' ');
  const info = await fileInfo(todo.map(title), THUMB_WIDTH);
  for (const p of todo) {
    const f = info[title(p)];
    if (!f || !f.thumb) { console.log('no small copy for', p.file); continue; }
    const rel = p.file.replace(/(\.\w+)$/, '-small$1');
    await download(f.thumb, path.join(dir, 'photos', rel));
    p.thumb = rel;
    fs.writeFileSync(PHOTOS_JSON, JSON.stringify(photos, null, 1) + '\n');
    console.log('small copy', rel);
  }
}

module.exports = { check };

if (require.main === module) {
  const args = process.argv.slice(2), cmd = args[0], fresh = args.includes('--fresh'), arg = args.slice(1).find(a => a !== '--fresh');
  const fail = e => { console.error(e.message); process.exit(1); };
  if (cmd === 'find') find(arg, fresh).catch(fail);
  else if (cmd === 'thumbs') thumbs().catch(fail);
  else if (cmd === 'search') search(arg).catch(fail);
  else if (cmd === 'add' && arg) add(arg).catch(fail);
  else { console.log('Usage: node photo-tools.js find [nscr|mmsp|mrt7|lrt1] [--fresh]\n       node photo-tools.js search [nscr|mmsp|mrt7|lrt1]\n       node photo-tools.js thumbs\n       node photo-tools.js add <picks.json>'); process.exit(cmd ? 1 : 0); }
}
