// How figures are worded and coloured. Nothing here holds railway facts.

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
// A figure counts only if it carries a number AND a source. Otherwise none is reported.
// For a range this is the lower number; the text shows the range as published.
export function pct(o) { if (!o || !hasSrc(o)) return null; if (typeof o.value === 'number') return o.value; if (o.range) return o.range[0]; return null; }
export function ptxt(o) {
  if (pct(o) == null) return 'No figure reported';
  if (typeof o.value === 'number') return (o.approx ? '~' : '') + (Math.round(o.value * 100) / 100) + '%';
  return o.range[0] + ' to ' + o.range[1] + '%';
}
export function asOfTxt(o) { return (o && o.asOf) ? (o.asOfBasis === 'reported' ? 'reported ' : 'as of ') + fmtDate(o.asOf) : ''; }
// "Work started" is a sourced status, never a number: { text, basis "station" | "section",
// asOf, asOfBasis, sourceIds }. It counts only for a station with no percent.
export function started(s) { return !!(s && pct(s.completion) == null && hasSrc(s.started) && s.started.text); }
// A station's figure in words. The short form, on the home strip, has a dash in a range and nothing when none is reported.
export function stationTxt(s) { return started(s) ? 'Work started' : ptxt(s.completion); }
export function stationShort(s) { return started(s) || pct(s.completion) != null ? stationTxt(s).replace(' to ', '\u2013') : ''; }
// A reported 0% before construction is nothing built and no work started, so it gets the grey dot.
export function idle(o) { return pct(o.completion) === 0 && /^pre-construction/i.test(o.status || ''); }
// The look of a station's dot: 'pg' some of it is built, 'st' work started, 'na' neither is reported.
export function look(s) { return pct(s.completion) > 0 ? 'pg' : !idle(s) && (pct(s.completion) === 0 || started(s)) ? 'st' : 'na'; }
// Whose figure it is, when it is not the station's own.
export const SCOPE = { package: 'For the whole contract package', group: 'For a group of stations', phase: 'For the whole phase' };
// Whether a figure is shared by a group of stations or a contract package.
export function shared(s) { const c = s && s.completion; return pct(c) != null && (c.basis === 'group' || c.basis === 'package'); }
export function text(o) { return (o && o.text && hasSrc(o)) ? o.text : null; }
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
// One answer for "how far along is this line", used by the home page and the line page.
// A list: the whole-line figure alone, or, when there is none, every segment's figure in route
// order, each saying which part it covers. One figure alone would stand in for the whole line.
// Empty when no source gives a figure.
export function headlines(L) {
  if (pct(L.completion) != null) return [{ txt: ptxt(L.completion), sub: 'whole line, ' + asOfTxt(L.completion), o: L.completion }];
  return (L.segments || []).filter(S => pct(S.completion) != null)
    .map(S => ({ txt: ptxt(S.completion), sub: S.name + ' only' + (S.completion.asOf ? ', ' + asOfTxt(S.completion) : ''), o: S.completion, seg: S }));
}
// A video's length, as minutes and seconds.
export function videoLength(n) { return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'); }
// A station's first photo. A photo with no author, licence, date or source is never shown.
export function shownPhoto(s) { return (s.photos || []).find(x => x.file && x.author && x.licence && x.takenOn && x.sourceUrl); }
// A line's photo on the home page, as { s: station, p: photo }: from the first of its headerStations
// that has one, or, with no such list, from its lead station or the next one along the route.
export function headerPhoto(L) {
  const at = id => L.stations.find(x => x.id === id);
  const picks = L.headerStations && L.headerStations.length ? L.headerStations.map(at) : [at(L.leadStation), ...L.stations];
  return picks.filter(Boolean).map(s => ({ s, p: shownPhoto(s) })).find(x => x.p);
}

// Page addresses.
export function lineHref(L) { return '/' + L.id + '/'; }
export function stationHref(L, s) { return '/' + L.id + '/' + s.slug + '/'; }
// The line page with this station open beside the map.
export function panelHref(L, s) { return '/' + L.id + '/?station=' + s.slug; }
// The station's figure: its percent, or else the report that work started, or null.
export const figureOf = s => pct(s.completion) != null ? s.completion : started(s) ? s.started : null;
// What a photo's caption adds when the photo is not simply of the station, such as a flyover near it. Otherwise ''.
// A photo of an old station has its own label.
const PLAIN = /^(the )?(elevated |southbound )?(station|platform)|station under construction$/i;
export const photoSays = p => p.shows === 'old-station' || PLAIN.test(p.caption) ? '' : p.caption;
// The note a line's figure needs beside it, such as what the percent counts. Left out when it only repeats the figure.
export const figureNote = o => o.note && !o.note.includes(ptxt(o).replace('~', '')) ? o.note : '';
