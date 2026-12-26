// The fact-check verdicts, read from the ledger once per build, and the label readers see
// for each. A ? goes only on our own reading and on a source the check could not open.
// The ledger is written only by `node factcheck-tools.js record`; the commit hook makes sure
// every claim's entry matches its current text, so this reads it as it is.
import { LEDGER, LABELS, claimId } from './data.js';

export { claimId };

// General reasons, shown only when the ledger entry has no readerReason (the short reason for
// readers that `record` takes with each flagged verdict).
const OUR = 'Based on what our sources report, but not stated in these exact terms.';
const UNC = {
  blocked: "The publisher's site blocks automated reading, so we could not open the page to match the text. This does not mean it is wrong.",
  unreadable: 'We could not read the source page to match the text. This does not mean it is wrong.',
};

// Unchecked news links carry no verdict: the data marks them, and they all share this reason.
const NEWS = 'We have not checked this link against the article yet. The title shown is our own short description, not the headline.';

// The reason for a source that blocked the check, shown next to the source itself.
// `r` is the reference ({ url }). The site is named by its web address, since a source's
// name can include an approved outlet it was copied from (e.g. "The Manila Times via Newswav").
const host = r => { try { return new URL(r.url).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const REF_BLOCKED = r => (host(r) || 'This site') + ' blocked our check: it stops automated reading, so we could not open the page to match the text. This does not mean it is wrong.';

// Whether the check could not confirm a claim, marked or not. The "Hide unconfirmed" filter uses it.
export const unconfirmed = id => LEDGER[id]?.verdict === 'unverified-source';

// { kind: 'our' | 'unc', label, reason } for a claim id, or null when it gets no ?.
// A claim whose source is only missing from the approved list, such as Wikipedia, gets none:
// the source is named under Sources at the bottom of the page.
// The reason is the claim's own reason for readers when the ledger has one. Otherwise it is
// the general one; pass the reference as `ref` for a source's label, so that one names the site.
export function factLabel(id, ref) {
  const e = id && LEDGER[id];
  if (!e) return null;
  if (e.verdict === 'speculation') return { kind: 'our', label: LABELS.speculation, reason: e.readerReason || OUR };
  if (e.verdict !== 'unverified-source' || e.sourceState === 'not-approved') return null;
  const general = ref && e.sourceState === 'blocked' ? REF_BLOCKED(ref) : UNC[e.sourceState] || UNC.unreadable;
  return { kind: 'unc', label: LABELS['unverified-source'], reason: e.readerReason || general };
}

// The label for a link on the news page. A link that is one of the tracker's cited sources
// takes that source's own label (none when Confirmed). Any other link the data marks
// unchecked is Unconfirmed, with the shared reason; the rest get none.
export function newsLabel(it) {
  if (!it) return null;
  if (it.ref) return factLabel(claimId.ref(it.ref), it);
  return it.unchecked ? { kind: 'unc', label: LABELS['unverified-source'], reason: NEWS } : null;
}
