// How figures are worded and coloured. Nothing here holds railway facts.

export const COMPONENTS = [
  ['civil', 'Civil & structural works'],
  ['roofing', 'Roofing / canopy'],
  ['elevators', 'Elevators & escalators'],
  ['platformDoors', 'Platform railings or screen doors'],
  ['trackwork', 'Trackwork and signalling'],
];
export const BASIS = { station: 'Station completion', package: 'Figure is for the whole contract package, not this station alone', group: 'Figure is for a group of stations, not this station alone', phase: 'Figure is for the whole phase, not this station alone' };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function fmtDate(d) {
  if (!d) return '';
  const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(d);
  if (!m) return d;
  if (!m[2]) return m[1];
  const mon = MONTHS[+m[2] - 1];
  return m[3] ? mon + ' ' + (+m[3]) + ', ' + m[1] : mon + ' ' + m[1];
}
// An FAQ source by name and date. A page that gives no date shows the day we read it instead.
export function faqSource(s) { return s.source + ', ' + (s.date ? fmtDate(s.date) + (s.dateNote ? ' (' + s.dateNote + ')' : '') : 'no date given, read ' + fmtDate(s.read)); }
export function hasSrc(o) { return !!(o && o.sourceIds && o.sourceIds.length); }
// A figure counts only if it carries a number AND a source. Otherwise it is Unreported.
// For a range, the lower bound sets the shade of green; the text shows the range as published.
export function pct(o) { if (!o || !hasSrc(o)) return null; if (typeof o.value === 'number') return o.value; if (o.range) return o.range[0]; return null; }
export function ptxt(o) {
  if (!o || !hasSrc(o)) return 'Unreported';
  if (typeof o.value === 'number') return (o.approx ? '~' : '') + (Math.round(o.value * 100) / 100) + '%';
  if (o.range) return o.range[0] + ' to ' + o.range[1] + '%';
  return 'Unreported';
}
export function asOfTxt(o) { return (o && o.asOf) ? (o.asOfBasis === 'reported' ? 'reported ' : 'as of ') + fmtDate(o.asOf) : ''; }
export function pctText(v) { return v == null ? 'Unreported' : (Math.round(v * 100) / 100) + '%'; }
// The look of every station dot, badge and map marker. Returns the classes; site.css draws them.
// 'pg' = a source gives a percent (p0 at 0%, p100 at 100%), 'na' = no source gives a number,
// 'pg st' = started with no percent. The --p value is kept for anything that wants the number.
export function dotScale(v, isStarted) {
  if (v == null) return isStarted ? { cls: 'pg st', style: '--p:10' } : { cls: 'na', style: undefined };
  const p = Math.max(0, Math.min(100, v));
  return { cls: 'pg' + (p <= 0 ? ' p0' : p >= 100 ? ' p100' : ''), style: '--p:' + p };
}
// "Started" is a sourced status, never a number: { text, basis "station" | "section",
// asOf, asOfBasis, sourceIds }. It counts only for a station with no percent.
export const STARTED = 'Started, no percent reported';
export function started(s) { return !!(s && pct(s.completion) == null && hasSrc(s.started) && s.started.text); }
// What shows where a station's percent would be.
export function stationTxt(s) { return started(s) ? STARTED : ptxt(s && s.completion); }
// The short form under a station's name on the home strip: a range with a dash, "Started", or nothing when unreported.
export function stationShort(s) { return started(s) ? 'Started' : pct(s && s.completion) == null ? '' : ptxt(s.completion).replace(' to ', '\u2013'); }
// The label under a group of stations: its own percent, else "started" when every one of its
// stations without a percent is started, else Unreported.
export function groupTxt(S, sts) {
  const noPct = (sts || []).filter(s => pct(s.completion) == null);
  return pct(S.completion) == null && noPct.length && noPct.every(started) ? STARTED : ptxt(S.completion);
}
// An outer ring means the figure is shared by a group of stations or a contract package.
export function shared(s) { const c = s && s.completion; return pct(c) != null && (c.basis === 'group' || c.basis === 'package'); }
export function text(o) { return (o && o.text && hasSrc(o)) ? o.text : null; }
export function statusClass(s) {
  s = (s || '').toLowerCase();
  if (/partial/.test(s)) return 's-partial';
  if (/operational|open|completed/.test(s)) return 's-op';
  if (/delay|stalled|suspend|hold/.test(s)) return 's-delay';
  if (/pre|procure|planned|proposed|pending|not yet|not started/.test(s)) return 's-pre';
  if (/early/.test(s)) return 's-delay';
  return 's-uc';
}
export function segName(line, id) { const s = (line.segments || []).find(x => x.id === id); return s ? s.name : ''; }
export function collectIds(o, out = {}) {
  if (!o || typeof o !== 'object') return out;
  if (Array.isArray(o)) { o.forEach(x => collectIds(x, out)); return out; }
  Object.keys(o).forEach(k => {
    if (k === 'sourceIds' && Array.isArray(o[k])) o[k].forEach(id => { out[id] = 1; });
    else collectIds(o[k], out);
  });
  return out;
}
// One answer for "how far along is this line", used by the dashboard and the line page.
// A list: the whole-line figure alone, or, when there is none, every segment's figure in route
// order, each saying which part it covers. One figure alone would stand in for the whole line.
export function headlines(L) {
  if (pct(L.completion) != null) return [{ txt: ptxt(L.completion), sub: 'whole line, ' + asOfTxt(L.completion), o: L.completion, note: L.completion.note, seg: null }];
  const own = (L.segments || []).filter(S => pct(S.completion) != null);
  if (!own.length) return [{ txt: 'Unreported', sub: 'whole line', o: null, na: true }];
  return own.map(S => ({ txt: ptxt(S.completion), sub: S.name + ' only' + (S.completion.asOf ? ', ' + asOfTxt(S.completion) : ''), o: S.completion, part: true, seg: S }));
}
export function compValue(c) {
  if (c && hasSrc(c)) {
    if (typeof c.value === 'number') return { t: (Math.round(c.value * 100) / 100) + '%', u: false };
    if (c.status) return { t: c.status, u: false };
    if (c.ongoing) return { t: 'Exact % Unreported', u: true };
  }
  return { t: 'Unreported', u: true };
}
// A station's first photo. A photo with no author, licence, date or source is never shown.
export function shownPhoto(s) { return (s.photos || []).find(x => x.file && x.author && x.licence && x.takenOn && x.sourceUrl); }
// The photos in a line's header on the home page, up to four, as { s: station, p: photo }.
// The line's headerStations in order if it lists any; otherwise its lead station, then the
// next stations along the route. A station with no photo that can be shown is skipped.
export function headerPhotos(L) {
  const at = id => L.stations.find(x => x.id === id);
  const lead = at(L.leadStation);
  const picks = L.headerStations && L.headerStations.length
    ? L.headerStations.map(at)
    : [lead, ...L.stations.filter(x => x !== lead)];
  return picks.filter(Boolean).map(s => ({ s, p: shownPhoto(s) })).filter(x => x.p).slice(0, 4);
}

// Page addresses.
export function lineHref(L) { return '/' + L.id + '/'; }
export function stationHref(L, s) { return '/' + L.id + '/' + s.slug + '/'; }
// The line page with this station's panel open.
export function panelHref(L, s) { return '/' + L.id + '/?station=' + s.slug; }
