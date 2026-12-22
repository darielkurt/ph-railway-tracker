// Claim ids and the labels readers see, shared by factcheck-tools.js (which builds the ledger)
// and src/lib/factcheck.js (which reads it for the site), so the two can never disagree.
// CommonJS, so factcheck-tools.js can require it; the site loads it through src/lib/data.js.

// The words readers see. The ledger keeps the verdict keys; these are the labels for them.
const LABELS = { verified: 'Confirmed', speculation: 'Our reading', 'unverified-source': 'Unconfirmed' };

const claimId = {
  ref: refId => 'ref:' + refId,
  news: urlKey => 'news:' + urlKey,
  photo: (stationId, file) => 'photo:' + stationId + '/' + file,
  faq: id => 'faq:' + id,
  video: id => 'video:' + id,
  line: L => 'line:' + L.id,
  segment: (L, S) => claimId.line(L) + '/segment/' + S.id,
  station: (L, s) => claimId.line(L) + '/station/' + s.id,
  // A fact nested inside another claim: the parent's id, then the keys down to it.
  sub: (id, ...keys) => [id, ...keys].join('/'),
  // One claim per station detail: name, city, status, structure, packageId, contractor,
  // interchanges, note.
  detail: (L, s, key) => claimId.sub(claimId.station(L, s), key),
  completion: (L, s) => claimId.detail(L, s, 'completion'),
  started: (L, s) => claimId.detail(L, s, 'started'),
  component: (L, s, key) => claimId.sub(claimId.station(L, s), 'components', key),
  rollingStock: L => claimId.sub(claimId.line(L), 'rollingStock'),
  // A line's own nested fact, such as targetPartial, targetFull or completion.
  lineField: (L, key) => claimId.sub(claimId.line(L), key),
  // A segment's nested facts, such as completion or targetOpening.
  segmentField: (L, S, key) => claimId.sub(claimId.segment(L, S), key),
  // The figure headline(L) in format.js shows: the line's completion, or the segment's it falls back to.
  headline: (L, H) => H.na ? null : H.seg ? claimId.segmentField(L, H.seg, 'completion') : claimId.lineField(L, 'completion'),
};

module.exports = { claimId, LABELS };
