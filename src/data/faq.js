// The FAQ page's settings and its checks. The answers, claims and sources are in faq.json.
//
// faq.json
//   sources{}    id -> { url, source, date "YYYY-MM-DD" | "YYYY-MM", dateNote (optional, says what
//                kind of date it is), read (the day we read it, only when the page gives no date) }
//   claims{}     id -> { text (shown word for word on the page), scope, sourceIds[] }
//                scope "general" = how things work anywhere; "mmsp" = about the Metro Manila Subway
//   questions[]  { slug (the address, /faq/#slug), question, short[] claim ids, drawing (optional),
//                sections[] { heading (optional), kind "steps" | "points",
//                             items[] { label, claims[] claim ids } } }
//
// Every sentence of an answer is a claim, so the fact check covers all of it.
const { sources, claims, questions } = require('./faq.json');

// Sites that can confirm a "general" FAQ claim and nothing else. The publishers list in news.js
// covers the whole site; these makers, trade bodies and foreign governments are trusted only on
// how things work. A claim about the subway itself that rests on one of them stays Unconfirmed.
const generalPublishers = {
  'tunnellingjournal.com': 'The Tunnelling Journal',
  'jimt.co.jp': 'JIM Technology Corporation',
  'herrenknecht.com': 'Herrenknecht',
  'global.kawasaki.com': 'Kawasaki Heavy Industries',
  'tunnel.ita-aites.org': 'International Tunnelling Association',
  'ps-philgeps.gov.ph': 'PhilGEPS, government procurement site',
  'english.henan.gov.cn': 'Henan provincial government, China',
  'nsw.gov.au': 'New South Wales Government, Australia',
};
const DRAWINGS = ['machine', 'percent'];
// Words that make a claim about our projects, so it cannot be "general".
const PROJECT = /metro manila|subway|philippine|\bdotr\b|\bmmsp\b|\bcp ?\d/i;

// Returns a list of problems. An empty list means the FAQ is sound.
function check() {
  const errs = [], used = new Set(), usedSrc = new Set(), slugs = new Set();
  const DATE = /^\d{4}-\d{2}(-\d{2})?$/;
  Object.entries(sources).forEach(([id, s]) => {
    const bad = m => errs.push('FAQ source ' + id + ': ' + m);
    if (!/^https?:\/\//.test(s.url || '') || !s.source) bad('needs a url and a source name');
    if (s.date ? !DATE.test(s.date) || s.read : !DATE.test(s.read || '')) bad('needs a date, or the day it was read when the page gives none');
  });
  Object.entries(claims).forEach(([id, c]) => {
    const bad = m => errs.push('FAQ claim ' + id + ': ' + m);
    if (!c.text) bad('has no text');
    if (/[\u2013\u2014]/.test(c.text)) bad('has an en or em dash');
    if (!['general', 'mmsp'].includes(c.scope)) bad('scope must be "general" or "mmsp"');
    if (c.scope === 'general' && PROJECT.test(c.text)) bad('is about our projects, so its scope cannot be "general"');
    if (!Array.isArray(c.sourceIds)) bad('needs sourceIds (a list, empty for our own statement)');
    (c.sourceIds || []).forEach(s => { usedSrc.add(s); if (!sources[s]) bad('unknown source ' + s); });
  });
  questions.forEach(q => {
    const bad = m => errs.push('FAQ question ' + q.slug + ': ' + m);
    if (!/^[a-z0-9-]+$/.test(q.slug || '') || slugs.has(q.slug)) bad('address is missing, not plain, or used twice');
    slugs.add(q.slug);
    if (!q.question || !(q.short || []).length) bad('needs a question and a short answer');
    if (q.drawing && !DRAWINGS.includes(q.drawing)) bad('unknown drawing ' + q.drawing);
    (q.sections || []).forEach(s => { if (!['steps', 'points'].includes(s.kind)) bad('section kind must be "steps" or "points"'); });
    [...(q.short || []), ...(q.sections || []).flatMap(s => s.items.flatMap(it => it.claims))].forEach(id => {
      if (!claims[id]) bad('unknown claim ' + id); used.add(id);
    });
  });
  Object.keys(claims).forEach(id => { if (!used.has(id)) errs.push('FAQ claim ' + id + ' is not used in any answer'); });
  Object.keys(sources).forEach(id => { if (!usedSrc.has(id)) errs.push('FAQ source ' + id + ' is not used by any claim'); });
  return errs;
}

module.exports = { sources, claims, questions, generalPublishers, check };
