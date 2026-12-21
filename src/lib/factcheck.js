// The fact-check verdicts, read from the ledger once per build, and the label readers see
// for each. A Confirmed fact, or one with no ledger entry, gets no label.
// The ledger is written only by `node factcheck-tools.js record`; the commit hook makes sure
// every claim's entry matches its current text, so this reads it as it is.
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.join(process.cwd(), 'package.json'));
const LEDGER = require('./src/data/factcheck.json');

// General reasons, by verdict and source state. Shown only when the ledger entry has no
// readerReason (the short reason for readers that `record` takes with each flagged verdict).
const OUR = 'Based on what our sources report, but not stated in these exact terms.';
const UNC = {
  'not-approved': 'This comes from a source that is not on our approved list. We show it, but we only confirm facts against the news outlets and official reports on that list.',
  blocked: "The publisher's site blocks automated reading, so we could not open the page to match the text. This does not mean it is wrong.",
  unreadable: 'We could not read the source page to match the text. This does not mean it is wrong.',
};

// Unchecked news links carry no verdict: the data marks them, and they all share this reason.
const NEWS = 'We have not checked this link against the article yet. The title shown is our own short description, not the headline.';

// Claim ids, as factcheck-tools.js builds them.
export const claimId = {
  line: L => 'line:' + L.id,
  // One claim per station detail: name, city, status, structure, packageId, contractor,
  // interchanges, note.
  detail: (L, s, key) => 'line:' + L.id + '/station/' + s.id + '/' + key,
  completion: (L, s) => 'line:' + L.id + '/station/' + s.id + '/completion',
  started: (L, s) => 'line:' + L.id + '/station/' + s.id + '/started',
  component: (L, s, key) => 'line:' + L.id + '/station/' + s.id + '/components/' + key,
  rollingStock: L => 'line:' + L.id + '/rollingStock',
  ref: refId => 'ref:' + refId,
  // A line's own nested fact, such as targetPartial, targetFull or completion.
  lineField: (L, key) => 'line:' + L.id + '/' + key,
  // A segment's own text (name, note, status, targetLabel), and its nested facts.
  segment: (L, S) => 'line:' + L.id + '/segment/' + S.id,
  segmentField: (L, S, key) => 'line:' + L.id + '/segment/' + S.id + '/' + key,
  // The figure headline(L) shows: the line's completion, or the segment's it falls back to.
  headline: (L, H) => H.na ? null : H.seg ? claimId.segmentField(L, H.seg, 'completion') : claimId.lineField(L, 'completion'),
};

// Reasons for a source we could not confirm, shown next to the source itself.
// `r` is the reference ({ url }). The site is named by its web address, since a source's
// name can include an approved outlet it was copied from (e.g. "The Manila Times via Newswav").
const host = r => { try { return new URL(r.url).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const REF_UNC = {
  wikipedia: () => 'This is a Wikipedia page, which is not on our approved list. We show it, but we only confirm facts against the news outlets and official reports on that list.',
  'not-approved': r => (host(r) || 'This site') + ' is not on our approved list. We show it, but we only confirm facts against the news outlets and official reports on that list.',
  blocked: r => (host(r) || 'This site') + ' blocked our check: it stops automated reading, so we could not open the page to match the text. This does not mean it is wrong.',
};
const isWikipedia = r => /(^|\.)wikipedia\.org$/i.test(host(r));

// { kind: 'our' | 'unc', label, reason } for a claim id, or null when it needs no label.
// The reason is the claim's own reason for readers when the ledger has one. Otherwise it is
// the general one; pass the reference as `ref` for a source's label, so that one names the site.
export function factLabel(id, ref) {
  const e = id && LEDGER[id];
  if (!e) return null;
  const label = { speculation: ['our', 'Our reading'], 'unverified-source': ['unc', 'Unconfirmed'] }[e.verdict];
  if (label && e.readerReason) return { kind: label[0], label: label[1], reason: e.readerReason };
  if (ref && e.verdict === 'unverified-source') {
    const why = isWikipedia(ref) ? REF_UNC.wikipedia : REF_UNC[e.sourceState];
    if (why) return { kind: 'unc', label: 'Unconfirmed', reason: why(ref) };
  }
  if (e.verdict === 'speculation') return { kind: 'our', label: 'Our reading', reason: OUR };
  if (e.verdict === 'unverified-source') return { kind: 'unc', label: 'Unconfirmed', reason: UNC[e.sourceState] || UNC.unreadable };
  return null;
}

// The label for a link on the news page: Unconfirmed when the data marks it unchecked, else none.
export function newsLabel(it) {
  return it && it.unchecked ? { kind: 'unc', label: 'Unconfirmed', reason: NEWS } : null;
}
