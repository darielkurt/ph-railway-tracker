// News feed helpers, shared by the site build (src/data/index.js) and the railway-news skill.
//   node news-tools.js urls              every link the tracker already has, one per line
//   node news-tools.js publishers        the sites links may come from
//   node news-tools.js verify <file.json>  open each link and check it against the live page; changes nothing
//   node news-tools.js add <file.json>     verify new links, then add them to src/data/news.json
//   node news-tools.js recheck             verify every link already in src/data/news.json
//   node news-tools.js feed <since> [until]  railway articles in the government (PCO) news feed, as candidates
//   node news-tools.js article <id|link>     plain text of one feed article
// "Verify" downloads the page and confirms: it opens, the headline is on it, the date on it
// matches, and for a progress link the quoted sentence is on it word for word.
const fs = require('fs');
const { execFile } = require('child_process');
const path = require('path');
const dir = __dirname;
const NEWS_JSON = path.join(dir, 'src/data/news.json');
const LINE_FILES = ['nscr', 'mmsp', 'mrt7', 'lrt1'];

// Same article, same key: ignore http/https, www, tracking tags, #anchors and a trailing slash.
function urlKey(u) {
  try {
    const x = new URL(u);
    const q = [...x.searchParams].filter(([k]) => !/^(utm_|fbclid|gclid|ref$)/i.test(k)).map(([k, v]) => k + '=' + v).sort().join('&');
    return x.hostname.toLowerCase().replace(/^www\./, '') + x.pathname.replace(/\/+$/, '') + (q ? '?' + q : '');
  } catch (e) { return String(u); }
}
// ---- Government news feed ----
// ws.e.gov.ph is the eGov news feed (the one bettergov.ph shows). Every article in it is a
// PCO release. pco.gov.ph blocks automated reading; this feed does not, and it carries the
// full text. It has no search, so `feed` pages back through it by date.
// A feed article is linked as https://bettergov.ph/news/<id>, the page that shows it to
// readers. Checks read the feed itself, so the headline, date and quote come from the source.
const FEED = 'https://ws.e.gov.ph/pub/news';
const FEED_PAGE = 'https://bettergov.ph/news/';
const FEED_PUBLISHERS = { PCO: 'Presidential Communications Office' };
function feedId(u) {
  const m = /^https:\/\/(?:www\.)?bettergov\.ph\/news\/(\d+)\/?$/.exec(u || '');
  return m ? m[1] : null;
}
// "Dec 17, 2026 12:00:00 AM" -> "2026-12-17"
function feedDate(s) {
  const m = /^([A-Za-z]{3})[a-z]* (\d{1,2}), (\d{4})/.exec(s || '');
  if (!m) return '';
  const mo = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(m[1].toLowerCase()) + 1;
  return mo ? m[3] + '-' + String(mo).padStart(2, '0') + '-' + m[2].padStart(2, '0') : '';
}
async function feedJson(url) {
  for (let i = 0; i < 4; i++) {
    const { code, html } = await fetchPage(url);
    if (code === 200) { try { return JSON.parse(html).data; } catch (e) {} }
    await new Promise(r => setTimeout(r, 5000));
  }
  return null;
}
const plain = html => String(html || '').replace(/<\/(p|div|li|h\d)>/gi, '\n').replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&hellip;/g, '...').replace(/&amp;/g, '&').replace(/&#039;|&rsquo;|&lsquo;/g, "'").replace(/&quot;|&ldquo;|&rdquo;/g, '"')
  .replace(/[ \t]+/g, ' ').replace(/\n\s*/g, '\n').trim();
// Words that tie an article to a line. "General" articles are about railways as a whole.
const FEED_WORDS = {
  nscr: /North[- ]South Commuter|\bNSCR\b|Malolos[- ]Clark|PNR Clark|Clark Railway/i,
  mmsp: /Metro Manila Subway|\bsubway\b/i,
  mrt7: /\bMRT[- ]?7\b|MRT Line 7/i,
  'lrt1-cavite': /LRT[- ]?1 Cavite|Cavite Extension/i,
};
// Checked against the headline only: in the body these words are mostly passing mentions.
const FEED_GENERAL = /\brailways?\b|\brail\b|\btrains?\b|\bdaambakal\b|\btren\b/i;

function publisherOf(u, publishers) {
  if (feedId(u)) return FEED_PUBLISHERS.PCO;
  let host;
  try { host = new URL(u).hostname.toLowerCase(); } catch (e) { return null; }
  const d = Object.keys(publishers).find(d => host === d || host.endsWith('.' + d));
  return d ? publishers[d] : null;
}

// Returns a list of problems. An empty list means the items are fine.
function check(items, cfg, lineIds) {
  const errs = [], seen = new Set(), today = new Date().toISOString().slice(0, 10);
  items.forEach((it, i) => {
    const at = 'Item ' + (i + 1) + ' (' + (it.url || 'no url') + '): ';
    const bad = m => errs.push(at + m);
    if (!/^https:\/\//.test(it.url || '')) bad('url must start with https://');
    else if (!publisherOf(it.url, cfg.publishers)) bad('site is not in the publishers list in src/data/news.js');
    const k = urlKey(it.url);
    if (seen.has(k)) bad('duplicate link'); seen.add(k);
    if (!it.title || !it.title.trim()) bad('title is missing (use the headline as published)');
    // An unchecked link comes from an approved site that blocks automated reading. Its title is our
    // own description, not the headline, and its date may be a year, a month, or empty.
    const un = it.unchecked === true;
    if (!un && (!it.summary || !it.summary.trim())) bad('summary is missing');
    else if (!it.summary) {}
    else if (/[\u2013\u2014\u00b7]/.test(it.summary)) bad('summary has a dash or dot separator; use plain punctuation');
    if (un && /^(\d{4}(-\d{2})?)?$/.test(it.date || '')) {}
    else if (!/^\d{4}-\d{2}-\d{2}$/.test(it.date || '')) bad('date must be YYYY-MM-DD, the day the article was published');
    else if (it.date > today) bad('date is in the future');
    if (!cfg.categories[it.category]) bad('category must be one of: ' + Object.keys(cfg.categories).join(', '));
    if (!Array.isArray(it.lines)) bad('lines must be a list (empty if the article is about railways in general)');
    else it.lines.forEach(l => { if (!lineIds.includes(l)) bad('unknown line "' + l + '"; use: ' + lineIds.join(', ')); });
    if (!un && it.category === 'progress' && !(it.quote && it.quote.trim())) bad('a progress link needs "quote": the exact sentence in the article that gives the figure or milestone');
  });
  return errs;
}

// ---- Checking a link against its live page ----
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
function fetchPage(url) {
  return new Promise(res => execFile('curl', ['-sL', '--compressed', '-m', '40', '-A', UA, '-w', '\n%{http_code}', url],
    { maxBuffer: 64 * 1024 * 1024 }, (err, out) => {
      if (err && !out) return res({ code: 0, html: '' });
      const i = out.lastIndexOf('\n');
      res({ code: +out.slice(i + 1), html: out.slice(0, i) });
    }));
}
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', mdash: '-', ndash: '-', rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', hellip: '...', ntilde: 'n', Ntilde: 'N', eacute: 'e' };
// Old pages store curly quotes and dashes as Windows character codes.
const CP1252 = { 145: "'", 146: "'", 147: '"', 148: '"', 150: '-', 151: '-', 133: '...' };
// Make text comparable: no tags or entities, straight quotes, plain dashes, single spaces, lower case.
function norm(t) {
  return String(t || '')
    .replace(/\\u([0-9a-fA-F]{4})/g, (m, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/\\(["\/])/g, '$1').replace(/\\[nrt]/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (m, d) => CP1252[d] || String.fromCodePoint(+d))
    .replace(/&([a-zA-Z]+);/g, (m, n) => ENT[n] != null ? ENT[n] : ' ')
    .replace(/[\u2018\u2019\u201a\u2032`]/g, "'").replace(/[\u201c\u201d\u201e\u2033]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, '-').replace(/\u2026/g, '...')
    .replace(/[\u00a0\u200b-\u200d\ufeff\u202f]/g, ' ')
    .normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ').trim().toLowerCase();
}
const MON = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
// Dates the page itself gives, as YYYY-MM-DD in Philippine time.
function pageDates(html) {
  const out = new Set();
  const re = /(?:article:published_time|datePublished|dateCreated|publish[_-]?date|pubdate|date_published)[^0-9]{1,40}(\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?)?)/gi;
  let m;
  while ((m = re.exec(html))) {
    const v = m[1];
    if (/(Z|[+-]\d{2}:?\d{2})$/.test(v)) { const d = new Date(v); if (!isNaN(d)) out.add(new Date(d.getTime() + 8 * 3600e3).toISOString().slice(0, 10)); }
    else out.add(v.slice(0, 10));
  }
  return out;
}
// The same date written out, as it might appear in the page text or the address.
function dateSpellings(d) {
  const [y, mo, da] = d.split('-').map(Number), M = MON[mo - 1], m3 = M.slice(0, 3), p = n => String(n).padStart(2, '0');
  const days = [String(da), p(da)], out = [y + '/' + p(mo) + '/' + p(da), y + '-' + p(mo) + '-' + p(da), y + p(mo) + p(da), y + '.' + p(mo) + '.' + p(da)];
  days.forEach(D => [M, m3, m3 + '.', mo === 9 ? 'sept.' : m3].forEach(mm => out.push(mm + ' ' + D + ', ' + y, mm + ' ' + D + ' ' + y, D + ' ' + mm + ' ' + y, D + ' ' + mm + ', ' + y)));
  return out;
}
async function verifyFeed(it, id) {
  const a = await feedJson(FEED + '/' + id);
  if (!a || !a.id) return ['article ' + id + ' not found in the government news feed'];
  const probs = [];
  const pub = a.publisher && a.publisher.name;
  if (!FEED_PUBLISHERS[pub]) probs.push('feed article is from "' + pub + '", which is not an approved publisher');
  if (norm(a.description) !== norm(it.title)) probs.push('headline does not match the feed, which gives: ' + a.description);
  const d = feedDate(a.publish_date || a.created_at);
  if (d !== it.date) probs.push('date does not match the feed, which gives ' + d);
  if (it.category === 'progress' && it.quote && !norm(a.body).includes(norm(it.quote))) probs.push('quote not found in the article word for word');
  return probs;
}
async function verifyOne(it) {
  const id = feedId(it.url);
  if (id) return verifyFeed(it, id);
  const probs = [];
  let { code, html } = await fetchPage(it.url);
  // Some sites time out now and then; wait and try three more times before giving up.
  for (let i = 0; i < 3 && (code !== 200 || html.length < 2000); i++) { await new Promise(r => setTimeout(r, 8000)); ({ code, html } = await fetchPage(it.url)); }
  if (code !== 200 || html.length < 2000) return ['page did not open (HTTP ' + code + ')'];
  const hay = norm(html);
  if (!hay.includes(norm(it.title))) probs.push('headline not found on the page; copy it exactly as published');
  const found = pageDates(html);
  if (found.size) { if (!found.has(it.date)) probs.push('date does not match the page, which gives ' + [...found].slice(0, 3).join(' or ')); }
  else if (!dateSpellings(it.date).some(x => hay.includes(x) || it.url.includes(x))) probs.push('date not found on the page or in its address');
  if (it.category === 'progress' && it.quote && !hay.includes(norm(it.quote))) probs.push('quote not found on the page word for word');
  return probs;
}
// Sites are checked side by side, but each site gets one request at a time with a pause,
// because some (Philstar) block a burst of requests. Returns a list of problems. An empty list means every link was verified.
async function verifyAll(items) {
  const errs = [], bySite = {};
  const site = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  items.forEach(it => (bySite[site(it.url)] = bySite[site(it.url)] || []).push(it));
  await Promise.all(Object.values(bySite).map(async list => {
    for (const it of list) {
      const probs = await verifyOne(it);
      probs.forEach(p => errs.push(it.url + ': ' + p));
      process.stderr.write(probs.length ? 'x' : '.');
      if (list.length > 1) await new Promise(r => setTimeout(r, 1500));
    }
  }));
  process.stderr.write('\n');
  return errs;
}

function load() {
  const cfg = require(path.join(dir, 'src/data/news.js'));
  const parts = LINE_FILES.map(n => require(path.join(dir, 'src/data', n + '.js')));
  return { cfg, parts, lineIds: parts.map(p => p.line.id) };
}

module.exports = { urlKey, publisherOf, check, fetchPage, norm, plain, feedId, feedJson, FEED };


if (require.main === module) (async () => {
  const [cmd, file] = process.argv.slice(2);
  const { cfg, parts, lineIds } = load();
  const today = new Date().toISOString().slice(0, 10);
  const save = all => fs.writeFileSync(NEWS_JSON, JSON.stringify(all.sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))), null, 1) + '\n');
  const stop = errs => { console.error(errs.join('\n')); process.exit(1); };
  if (cmd === 'urls') {
    cfg.items.forEach(it => console.log(it.date + '  ' + it.url));
    parts.forEach(p => Object.values(p.refs).forEach(r => console.log((r.date || '          ') + '  ' + r.url)));
  } else if (cmd === 'publishers') {
    Object.entries(cfg.publishers).forEach(([d, n]) => console.log(d + '  ' + n));
  } else if (cmd === 'verify' && file) {
    const incoming = JSON.parse(fs.readFileSync(file, 'utf8'));
    let errs = check(incoming, cfg, lineIds);
    if (!errs.length) errs = await verifyAll(incoming);
    if (errs.length) stop(errs.concat(errs.length + ' problem(s).'));
    console.log('All ' + incoming.length + ' verified.');
  } else if (cmd === 'add' && file) {
    const incoming = JSON.parse(fs.readFileSync(file, 'utf8'));
    const have = new Set(cfg.items.map(it => urlKey(it.url)));
    let fresh0 = incoming.filter(it => !have.has(urlKey(it.url)));
    const errs = check(cfg.items.concat(fresh0), cfg, lineIds);
    if (errs.length) stop(errs.concat('Nothing was added.'));
    // A link that fails the live check is left out; the rest still go in.
    const failed = await verifyAll(fresh0.filter(it => !it.unchecked));
    const badUrl = new Set(fresh0.filter(it => failed.some(e => e.startsWith(it.url + ': '))).map(it => it.url));
    const fresh = fresh0.filter(it => !badUrl.has(it.url));
    const keep = ['url', 'title', 'source', 'date', 'category', 'lines', 'summary', 'quote', 'added', 'verified', 'unchecked'];
    fresh.forEach(it => {
      it.source = publisherOf(it.url, cfg.publishers);
      it.added = today; if (!it.unchecked) it.verified = today;
      Object.keys(it).forEach(k => { if (!keep.includes(k)) delete it[k]; });
    });
    save(cfg.items.concat(fresh));
    console.log('Added ' + fresh.length + ', skipped ' + (incoming.length - fresh0.length) + ' already listed. Total ' + (cfg.items.length + fresh.length) + '. Now run: npm run build');
    if (failed.length) stop(failed.concat(badUrl.size + ' link(s) failed the live check and were NOT added. Fix them, or run add again if the page only timed out.'));
  } else if (cmd === 'feed' && /^\d{4}-\d{2}-\d{2}$/.test(file || '')) {
    // Railway articles in the government news feed published on or after the given date.
    const since = file, until = process.argv[4] || today;
    const have = new Set(cfg.items.map(it => urlKey(it.url)));
    const inWindow = [];
    for (let page = 1; ; page++) {
      const d = await feedJson(FEED + '?per_page=100&page=' + page);
      if (!d || !Array.isArray(d.news)) stop(['The government news feed did not answer (page ' + page + ').']);
      d.news.forEach(a => { const dt = feedDate(a.publish_date || a.created_at); if (dt >= since && dt <= until) inWindow.push(a); });
      const oldest = feedDate(d.news.length ? d.news[d.news.length - 1].publish_date : '');
      process.stderr.write('page ' + page + ' back to ' + oldest + '\n');
      if (!d.news.length || oldest < since || page >= d.meta.pagination.total_pages) break;
    }
    // Headlines alone miss articles that name a line only in the text, so read each body.
    const out = [];
    for (let i = 0; i < inWindow.length; i += 6) {
      await Promise.all(inWindow.slice(i, i + 6).map(async a => {
        const url = FEED_PAGE + a.id;
        if (have.has(urlKey(url))) return;
        const full = await feedJson(FEED + '/' + a.id);
        const text = a.description + '\n' + plain(full && full.body);
        const lines = Object.keys(FEED_WORDS).filter(k => FEED_WORDS[k].test(text));
        const hits = lines.concat(FEED_GENERAL.test(a.description) ? ['general'] : []);
        if (!hits.length) return;
        // Same-day PCO links already listed, so a run can spot one it has under pco.gov.ph.
        const date = feedDate(a.publish_date || a.created_at);
        const sameDay = cfg.items.filter(it => it.date === date && /pco\.gov\.ph/.test(it.url)).map(it => it.url);
        out.push({ url, title: a.description, date, source: FEED_PUBLISHERS[a.publisher && a.publisher.name] || a.publisher && a.publisher.name, lines, words: hits, ...(sameDay.length ? { pcoSameDay: sameDay } : {}) });
      }));
    }
    out.sort((a, b) => b.date.localeCompare(a.date));
    console.log(JSON.stringify(out, null, 1));
    console.error(inWindow.length + ' feed articles from ' + since + ' to ' + until + ', ' + out.length + ' mention a railway and are not listed yet.');
  } else if (cmd === 'article' && file) {
    // Plain text of one feed article, to write the summary and copy a quote from.
    const id = feedId(file) || (/^\d+$/.test(file) ? file : null);
    if (!id) stop(['Give a feed article id or a https://bettergov.ph/news/<id> link.']);
    const a = await feedJson(FEED + '/' + id);
    if (!a || !a.id) stop(['Article ' + id + ' not found in the government news feed.']);
    console.log(a.description + '\n' + feedDate(a.publish_date) + '  ' + (a.publisher && a.publisher.name) + '  ' + FEED_PAGE + id + '\n\n' + plain(a.body));
  } else if (cmd === 'recheck') {
    const errs = await verifyAll(cfg.items.filter(it => !it.unchecked));
    const bad = new Set(errs.map(e => e.split(': ')[0]));
    cfg.items.forEach(it => { if (!it.unchecked && !bad.has(it.url)) it.verified = today; });
    save(cfg.items);
    if (errs.length) stop(errs.concat(errs.length + ' problem(s). The other links were stamped as verified today.'));
    console.log('All ' + cfg.items.length + ' verified.');
  } else {
    console.error('Usage: node news-tools.js urls | publishers | verify <file.json> | add <file.json> | recheck | feed <since YYYY-MM-DD> [until] | article <id or link>');
    process.exit(1);
  }
})();
