// Fact-check ledger, used by the fact-check skill and the commit hook.
//   node factcheck-tools.js status            counts per tag, and what blocks a commit
//   node factcheck-tools.js todo [--all] [--type ref|line|news|photo|faq|video] [--limit n]
//                                             claims waiting for a check, with their sources, as JSON.
//                                             Default: new and changed claims. --all adds the backlog.
//   node factcheck-tools.js read <url>        the text of a source page, as the check will see it
//   node factcheck-tools.js record <file.json>  check the verdicts in the file and write them to the ledger
//   node factcheck-tools.js gate              exit 1 if a new or changed claim has no verdict (commit hook)
//   node factcheck-tools.js report            rewrite FACTCHECK-REPORT.md from the ledger
//
// A CLAIM is one piece of content the site shows: a reference, a sourced statement in a line
// file, a news link, a photo credit, a sentence of an FAQ answer, or a video link. The ledger
// (src/data/factcheck.json) keeps one verdict per claim, with a hash of the claim's text. Edit the claim and the hash no longer matches,
// so the claim needs a new check.
//
// Verdicts:
//   verified           every fact in the claim is stated in a cited source. Needs evidence:
//                      [{ url, quote }]. This tool opens each url and refuses the verdict
//                      unless the quote is on the page word for word.
//   speculation        the claim says more than its sources do. Needs reason.
//   unverified-source  the source could not be read, or is not one that can stand behind a
//                      fact. Needs sourceState "blocked" | "unreadable" | "not-approved" and
//                      reason. "blocked" is refused if the page opens. A site can stand
//                      behind a fact only if it is on the publishers list in src/data/news.js.
//                      One exception: a general FAQ claim (how things work, not about our
//                      lines) may also rest on generalPublishers in src/data/faq.js.
//                      A video is confirmed only from a channel marked approved in
//                      src/data/videos.js. Whatever its verdict, its title, channel, date and
//                      length must match the YouTube page.
//   pending            in the ledger from before the first full run. Never accepted by record.
//
// speculation and unverified-source also need readerReason: one or two plain sentences the
// site shows in the label's pop-up, saying what the fact is based on and why it isn't
// confirmed. `reason` is for the checker; readerReason is for readers. To add or change only
// the readerReason of a current flagged verdict, record { id, readerReason } with no verdict.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const dir = __dirname;
const LEDGER = process.env.FACTCHECK_LEDGER || path.join(dir, 'src/data/factcheck.json');
const news = require('./news-tools.js');
const LINE_FILES = ['nscr', 'mmsp', 'mrt7', 'lrt1'];
const VERDICTS = ['verified', 'speculation', 'unverified-source'];
const STATES = ['blocked', 'unreadable', 'not-approved'];
// Claim ids and the words readers see for each verdict (shared with the site).
const { claimId, LABELS } = require('./src/lib/claim-ids.js');
// Under "Unconfirmed", a short reason for the reader.
const REASONS = {
  blocked: 'The source site blocks automatic checks',
  unreadable: 'The source could not be read',
  'not-approved': 'From a source that is not on the approved list, such as Wikipedia',
};
// Not facts from a source: ids and page addresses, map positions (marked approximate on the
// site), and the parts that are claims of their own.
const SKIP = new Set(['id', 'slug', 'lat', 'lng', 'coordApprox', 'photos', 'segments', 'stations', 'alignments', 'leadStation']);

// A reason for readers: one or two sentences, short enough for a pop-up.
const READER_MAX = 320;
function readerProblems(r) {
  if (typeof r !== 'string' || !r.trim()) return ['needs readerReason: one or two plain sentences for readers on what the fact is based on and why it is not confirmed'];
  const t = r.trim(), probs = [];
  if (t.length > READER_MAX) probs.push('readerReason is ' + t.length + ' characters; keep it under ' + READER_MAX);
  // A sentence ends with . ! or ? (maybe a closing quote) followed by a capital or the end.
  const n = (t.match(/[.!?]["'\u201d\u2019)]?(?=\s+["'\u201c\u2018(]?[A-Z]|$)/g) || []).length;
  if (n > 2) probs.push('readerReason has ' + n + ' sentences; use one or two');
  if (!/[.!?]["'\u201d\u2019)]?$/.test(t)) probs.push('readerReason must end with a full stop');
  return probs;
}
const flagged = v => v === 'speculation' || v === 'unverified-source';

const hash = o => crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0, 16);
const isObj = o => o && typeof o === 'object' && !Array.isArray(o);
const empty = v => v == null || v === '' || (Array.isArray(v) && !v.length);

// Every claim in the tracker: { id, type, text{}, sources[] { id?, url, source?, date?, type? } }
function claims() {
  const out = [];
  const newsCfg = require('./src/data/news.js');
  const parts = LINE_FILES.map(n => require('./src/data/' + n + '.js'));
  const refs = Object.assign({}, ...parts.map(p => p.refs));
  const src = id => Object.assign({ id }, refs[id]);

  Object.keys(refs).forEach(id => {
    const r = refs[id];
    out.push({ id: claimId.ref(id), type: 'ref', text: r, sources: [{ id, url: r.url, source: r.source, date: r.date, type: r.type }] });
  });

  parts.forEach(p => {
    const L = p.line, lineRefs = Object.keys(p.refs);
    // The text an object carries itself. Nested objects with their own sourceIds are claims
    // of their own, so they are left out here.
    const own = o => {
      const t = {};
      Object.keys(o).forEach(k => {
        const v = o[k];
        if (SKIP.has(k) || k === 'sourceIds' || empty(v)) return;
        if (isObj(v)) { if (!('sourceIds' in v)) { const c = own(v); if (Object.keys(c).length) t[k] = c; } }
        else t[k] = v;
      });
      return t;
    };
    const visit = (o, id, about, split) => {
      const t = own(o), ids = o.sourceIds || [];
      // A node with no text shows as "Unreported" and claims nothing.
      if (split) {
        // A station's details (name, city, status, structure, package, contractor, transfers,
        // note) are one claim each, so each gets its own verdict. segmentId only says which
        // segment the station is listed under, like the line's station list.
        Object.keys(t).forEach(k => {
          if (k === 'segmentId') return;
          out.push({ id: claimId.sub(id, k), type: 'line', about: about + ' > ' + k, text: { [k]: t[k] }, sourceIds: ids, sources: ids.map(src) });
        });
      } else if (Object.keys(t).length) {
        // The line's own summary and note cite no ids; any of the line's sources may back them.
        const use = o === L ? lineRefs : ids;
        out.push({ id, type: 'line', about, text: t, sourceIds: ids, sources: use.map(src) });
      }
      Object.keys(o).forEach(k => {
        if (SKIP.has(k)) return;
        const v = o[k];
        if (isObj(v) && 'sourceIds' in v) visit(v, claimId.sub(id, k), about + ' > ' + k);
        else if (isObj(v)) Object.keys(v).forEach(k2 => { if (isObj(v[k2]) && 'sourceIds' in v[k2]) visit(v[k2], claimId.sub(id, k, k2), about + ' > ' + k + ' > ' + k2); });
      });
    };
    visit(L, claimId.line(L), L.name);
    (L.segments || []).forEach(S => visit(S, claimId.segment(L, S), L.name + ' > segment ' + S.name));
    (L.stations || []).forEach(S => visit(S, claimId.station(L, S), L.name + ' > station ' + S.name, true));
  });

  newsCfg.items.forEach(it => {
    const t = {};
    ['title', 'date', 'category', 'lines', 'summary', 'quote', 'source', 'unchecked'].forEach(k => { if (!empty(it[k])) t[k] = it[k]; });
    out.push({ id: claimId.news(news.urlKey(it.url)), type: 'news', text: t, unchecked: it.unchecked === true, sources: [{ url: it.url, source: it.source, date: it.date }] });
  });

  const photos = require('./src/data/photos.js').photos;
  Object.keys(photos).forEach(st => photos[st].forEach(ph => {
    const t = {};
    ['caption', 'takenOn', 'author', 'licence', 'licenceUrl', 'kind', 'shows'].forEach(k => { if (!empty(ph[k])) t[k] = ph[k]; });
    out.push({ id: claimId.photo(st, ph.file), type: 'photo', about: st, text: t, sources: [{ url: ph.sourceUrl }] });
  }));

  // Every sentence of the FAQ. The scope is part of the text, so changing it needs a new check.
  const faq = require('./src/data/faq.js');
  Object.keys(faq.claims).forEach(id => {
    const f = faq.claims[id];
    out.push({ id: claimId.faq(id), type: 'faq', about: 'FAQ > ' + id, text: { text: f.text, scope: f.scope }, sourceIds: f.sourceIds, sources: f.sourceIds.map(s => Object.assign({ id: s }, faq.sources[s])) });
  });

  // Each video link: what the site says about it, which only its own YouTube page may back.
  const vid = require('./src/data/videos.js');
  vid.items.forEach(v => {
    const { id, ...text } = v;
    out.push({ id: claimId.video(id), type: 'video', about: 'Video > ' + v.title, text, sources: [{ url: vid.videoUrl(id), source: (vid.channels[v.channel] || {}).name, date: v.date }] });
  });

  // The hash covers the text and where it is said to come from.
  out.forEach(c => { c.hash = hash([c.text, c.sourceIds || [], c.sources.map(s => s.url)]); });
  return out;
}

const readLedger = () => { try { return JSON.parse(fs.readFileSync(LEDGER, 'utf8')); } catch (e) { return {}; } };
function writeLedger(led) {
  const keys = Object.keys(led).sort();
  fs.writeFileSync(LEDGER, '{\n' + keys.map(k => ' ' + JSON.stringify(k) + ': ' + JSON.stringify(led[k])).join(',\n') + '\n}\n');
}

// Where each claim stands. A news link already marked "unchecked" is tagged by the data
// itself: the site shows it as "Not checked".
function state(c, led) {
  if (c.unchecked) return 'unverified-source';
  const e = led[c.id];
  if (!e || e.hash !== c.hash) return 'todo';
  return e.verdict;
}
function sort(all, led) {
  const by = { todo: [], pending: [], verified: [], speculation: [], 'unverified-source': [] };
  all.forEach(c => by[state(c, led)].push(c));
  return by;
}

// ---- Reading a source page ----
// The text of a PDF, or '' when it cannot be had. -layout keeps each table row on one line,
// so a label and its figure can be quoted together.
function pdfText(url) {
  const { execFile } = require('child_process'), os = require('os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'factcheck-')), file = path.join(tmp, 'source.pdf');
  const run = (cmd, a) => new Promise(r => execFile(cmd, a, { maxBuffer: 64 * 1024 * 1024 }, (e, out) => r(e ? null : out)));
  return run('curl', ['-sL', '-m', '60', '-A', 'Mozilla/5.0', '-o', file, url])
    .then(ok => ok === null ? '' : run('pdftotext', ['-layout', '-enc', 'UTF-8', file, '-']))
    .then(t => { fs.rmSync(tmp, { recursive: true, force: true }); return (t || '').trim(); });
}
const cache = new Map(), lastHit = {};
async function page(url, tries) {
  if (cache.has(url)) return cache.get(url);
  let res;
  const id = news.feedId(url);
  if (id) {
    // Government releases are read from the feed itself (see news-tools.js).
    const a = await news.feedJson(news.FEED + '/' + id);
    res = a && a.id ? { ok: true, code: 200, html: a.description + '\n' + a.body } : { ok: false, code: 0, html: '' };
  } else {
    let host = ''; try { host = new URL(url).hostname; } catch (e) {}
    let code = 0, html = '';
    for (let i = 0; i < (tries || 3); i++) {
      // One request per site at a time, with a pause: some sites block a burst.
      const wait = (lastHit[host] || 0) + 1500 - Date.now();
      if (wait > 0) await new Promise(r => setTimeout(r, wait));
      ({ code, html } = await news.fetchPage(url));
      lastHit[host] = Date.now();
      if (code === 200 && html.length >= 2000) break;
      if (i < (tries || 3) - 1) await new Promise(r => setTimeout(r, 6000));
    }
    const pdf = /^%PDF/.test(html);
    if (pdf && code === 200) {
      // A PDF is read as text with pdftotext (poppler). One that holds only scanned images
      // gives no text and stays unreadable.
      const text = await pdfText(url);
      res = { ok: text.length >= 200, code, html: text, pdf: text.length < 200 };
    } else res = { ok: code === 200 && html.length >= 2000 && !pdf, code, html, pdf };
  }
  cache.set(url, res);
  return res;
}

// A video's title, channel, date (Philippine time) and length, against its YouTube page.
function videoProblems(t, p, url) {
  if (!p.ok) return ['YouTube page did not open (HTTP ' + p.code + '): ' + url];
  const get = k => { const m = p.html.match(new RegExp('"' + k + '":("(?:[^"\\\\]|\\\\.)*")')); return m ? JSON.parse(m[1]) : ''; };
  const when = new Date(get('publishDate')), probs = [];
  const day = isNaN(when) ? 'nothing' : new Date(+when + 8 * 3600e3).toISOString().slice(0, 10);
  const handle = decodeURIComponent(get('ownerProfileUrl').split('/').pop());
  if (!news.norm(p.html).includes(news.norm(t.title))) probs.push('title is not on the YouTube page');
  if (handle.toLowerCase() !== t.channel.toLowerCase()) probs.push('YouTube gives the channel as ' + (handle || 'nothing'));
  if (day !== t.date) probs.push('YouTube gives the date as ' + day);
  if (!(Math.abs(+get('lengthSeconds') - t.seconds) <= 2)) probs.push('YouTube gives the length as ' + get('lengthSeconds') + ' seconds');
  return probs;
}

// Returns a list of problems with one verdict. An empty list means it can be recorded.
async function checkVerdict(v, c, led) {
  const probs = [];
  if (!c) return ['no such claim (run todo for the current ids)'];
  if (c.unchecked) return ['this news link is marked unchecked, which already tags it; no verdict is needed'];
  if (v.verdict === undefined && 'readerReason' in v) {
    // Only the reason for readers, for a verdict already in the ledger.
    const e = led[c.id];
    if (!e || e.hash !== c.hash) return ['no current verdict to add a readerReason to (record the full verdict)'];
    if (!flagged(e.verdict)) return ['readerReason is only for ' + LABELS.speculation + ' and ' + LABELS['unverified-source'] + ' verdicts'];
    return readerProblems(v.readerReason);
  }
  if (!VERDICTS.includes(v.verdict)) return ['verdict must be one of: ' + VERDICTS.join(', ')];
  const allowed = new Set(c.sources.map(s => s.url));
  // A source can stand behind a fact only if its site is on the publishers list in
  // src/data/news.js. A photo's own Wikimedia Commons page is the source for its credit.
  const pubs = require('./src/data/news.js').publishers;
  // A general FAQ claim may also rest on the FAQ's own list; a claim about our lines may not.
  const general = c.type === 'faq' && c.text.scope === 'general' ? require('./src/data/faq.js').generalPublishers : {};
  const approved = u => !!news.publisherOf(u, pubs) || !!news.publisherOf(u, general) || (c.type === 'photo' && /^https:\/\/commons\.wikimedia\.org\//.test(u))
    || (c.type === 'video' && (require('./src/data/videos.js').channels[c.text.channel] || {}).kind === 'approved');
  if (c.type === 'video') probs.push(...videoProblems(c.text, await page(c.sources[0].url), c.sources[0].url));
  if (v.verdict === 'verified') {
    if (!Array.isArray(v.evidence) || !v.evidence.length) return ['verified needs evidence: [{ url, quote }]'];
    for (const ev of v.evidence) {
      if (!ev || !allowed.has(ev.url)) { probs.push('evidence url is not one of this claim\'s sources: ' + (ev && ev.url)); continue; }
      if (!approved(ev.url)) { probs.push('site is not on the publishers list, so it cannot make a claim verified (use unverified-source, sourceState "not-approved"): ' + ev.url); continue; }
      if (!ev.quote || news.norm(ev.quote).length < 12) { probs.push('quote is missing or too short to prove anything'); continue; }
      const p = await page(ev.url);
      if (!p.ok) probs.push('source did not open (HTTP ' + p.code + (p.pdf ? ', PDF' : '') + '): ' + ev.url);
      else if (!news.norm(p.html).includes(news.norm(ev.quote))) probs.push('quote not found on the page word for word: "' + ev.quote.slice(0, 80) + '"');
    }
  } else {
    if (!v.reason || !v.reason.trim()) probs.push(v.verdict + ' needs a reason');
    probs.push(...readerProblems(v.readerReason));
    if (v.verdict === 'unverified-source') {
      if (!STATES.includes(v.sourceState)) probs.push('sourceState must be one of: ' + STATES.join(', '));
      else if (v.sourceState === 'blocked') {
        for (const s of c.sources) { const p = await page(s.url); if (p.ok) probs.push('sourceState is "blocked" but the page opens: ' + s.url); }
      }
      else if (v.sourceState === 'not-approved' && c.sources.length && c.sources.every(s => approved(s.url))) probs.push('sourceState is "not-approved" but every source is on the publishers list');
    }
  }
  return probs;
}

module.exports = { claims, readLedger, state, sort, claimId, LABELS, REASONS };

if (require.main === module) (async () => {
  const args = process.argv.slice(2), cmd = args[0];
  const opt = n => { const i = args.indexOf('--' + n); return i < 0 ? null : (args[i + 1] || true); };
  const today = new Date().toISOString().slice(0, 10);
  const all = claims(), led = readLedger(), by = sort(all, led);
  if (cmd === 'status' || cmd === 'gate') {
    const line = k => String(by[k].length).padStart(5) + '  ';
    // Flagged facts (not the unchecked news links, which share one reason) need a reason for readers.
    const noReader = by.speculation.concat(by['unverified-source']).filter(c => !c.unchecked && !led[c.id].readerReason);
    console.log(line('verified') + LABELS.verified + ' (verified)\n' + line('speculation') + LABELS.speculation + ' (speculation)\n' + line('unverified-source') + LABELS['unverified-source'] + ' (unverified-source)\n'
      + line('pending') + 'not checked yet (from before the first full run)\n' + line('todo') + 'new or changed, no verdict\n'
      + String(noReader.length).padStart(5) + '  ' + LABELS.speculation + ' or ' + LABELS['unverified-source'] + ', no reason for readers');
    const list = (title, l) => { if (!l.length) return; console.log(title); l.slice(0, 20).forEach(c => console.log('  ' + c.id)); if (l.length > 20) console.log('  and ' + (l.length - 20) + ' more'); };
    list('New or changed, no verdict:', by.todo);
    list('No reason for readers:', noReader);
    if (cmd === 'gate' && (by.todo.length || noReader.length)) {
      if (by.todo.length) console.error('\nCommit stopped: ' + by.todo.length + ' new or changed claim(s) have no fact-check verdict.');
      if (noReader.length) console.error('\nCommit stopped: ' + noReader.length + ' ' + LABELS.speculation + ' or ' + LABELS['unverified-source'] + ' claim(s) have no reason for readers (readerReason).');
      console.error('Run the fact-check skill (/fact-check), then stage src/data/factcheck.json and commit again.');
      process.exit(1);
    }
  } else if (cmd === 'todo') {
    let list = by.todo.concat(opt('all') ? by.pending : []);
    if (opt('type')) list = list.filter(c => c.type === opt('type'));
    if (opt('limit')) list = list.slice(0, +opt('limit'));
    console.log(JSON.stringify(list.map(c => ({ id: c.id, type: c.type, about: c.about, claim: c.text, sources: c.sources })), null, 1));
    console.error(list.length + ' claim(s).');
  } else if (cmd === 'read' && args[1]) {
    const p = await page(args[1], 2);
    if (!p.ok) { console.error('Did not open (HTTP ' + p.code + (p.pdf ? ', PDF: this tool cannot read it' : '') + ').'); process.exit(1); }
    console.log(news.plain(p.html.replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ')));
  } else if (cmd === 'record' && args[1]) {
    const incoming = JSON.parse(fs.readFileSync(args[1], 'utf8'));
    const byId = Object.fromEntries(all.map(c => [c.id, c]));
    const errs = [];
    let ok = 0;
    for (const v of incoming) {
      const c = byId[v.id], probs = await checkVerdict(v, c, led);
      process.stderr.write(probs.length ? 'x' : '.');
      if (probs.length) { probs.forEach(p => errs.push(v.id + ': ' + p)); continue; }
      if (v.verdict === undefined) { led[v.id].readerReason = v.readerReason.trim(); ok++; continue; }
      const e = { hash: c.hash, verdict: v.verdict, checked: today };
      if (v.verdict === 'verified') e.evidence = v.evidence.map(x => ({ url: x.url, quote: x.quote }));
      else { e.reason = v.reason.trim(); if (v.sourceState) e.sourceState = v.sourceState; e.readerReason = v.readerReason.trim(); }
      led[v.id] = e; ok++;
    }
    process.stderr.write('\n');
    // Drop verdicts for claims that no longer exist.
    Object.keys(led).forEach(k => { if (!byId[k]) delete led[k]; });
    writeLedger(led);
    console.log('Recorded ' + ok + ' of ' + incoming.length + '.');
    if (errs.length) { console.error(errs.join('\n') + '\n' + errs.length + ' problem(s). Those verdicts were NOT recorded.'); process.exit(1); }
  } else if (cmd === 'report') {
    // Rewrite FACTCHECK-REPORT.md from the ledger. The hand-written "Text changed" section
    // at the end of the old report is kept as it is.
    const file = path.join(dir, 'FACTCHECK-REPORT.md'), CHANGED = '## Text changed to match the sources';
    const old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    const tail = old.includes(CHANGED) ? old.slice(old.indexOf(CHANGED)) : '';
    const item = c => '- **' + (c.about || c.id) + '** (`' + c.id + '`): ' + led[c.id].reason;
    const unc = by['unverified-source'], checked = unc.filter(c => !c.unchecked), news = unc.filter(c => c.unchecked);
    const out = ['# Fact-check report, ' + today, '',
      'All ' + all.length + ' claims. Every verdict was recorded by `node factcheck-tools.js record`, which re-opened each source and matched each quote word for word.', '',
      '| Label | Claims | Meaning |', '|---|---|---|',
      '| ' + LABELS.verified + ' | ' + by.verified.length + ' | An approved source states every fact |',
      '| ' + LABELS.speculation + ' | ' + by.speculation.length + " | The tracker's own conclusion; no source says it in those words |",
      '| ' + LABELS['unverified-source'] + ' | ' + unc.length + ' | The check could not be done. Not a sign the claim is wrong |', ''];
    if (by.pending.length || by.todo.length) out.push('Not checked yet: ' + by.pending.length + '. New or changed, no verdict: ' + by.todo.length + '.', '');
    out.push('## ' + LABELS.speculation + ' (' + by.speculation.length + ')', '', ...by.speculation.map(item), '');
    out.push('## ' + LABELS['unverified-source'] + ' (' + unc.length + ')', '');
    STATES.forEach(s => {
      const list = checked.filter(c => led[c.id].sourceState === s);
      if (list.length) out.push('### ' + REASONS[s] + ' (' + list.length + ')', '', ...list.map(item), '');
    });
    if (news.length) out.push('### News links marked "Not checked" in the data (' + news.length + ')', '',
      ...news.map(c => '- ' + c.text.title + ' (' + [c.text.source, c.text.date].filter(Boolean).join(', ') + ')'), '');
    fs.writeFileSync(file, out.join('\n') + (tail ? '\n' + tail : ''));
    console.log('Wrote FACTCHECK-REPORT.md: ' + all.length + ' claims.');
  } else {
    console.error('Usage: node factcheck-tools.js status | todo [--all] [--type ref|line|news|photo|faq|video] [--limit n] | read <url> | record <file.json> | gate | report');
    process.exit(1);
  }
})();
