// What the station page works out at build time: the facts, the small map's route and the videos.
// Its sources are in src/lib/page-sources.js.
import { D, videoUrl } from './data.js';
import { claimId, factLabel } from './factcheck.js';
import { fmtDate, hasSrc, pct, ptxt, videoLength } from './format.js';
import { located, point, routes } from './route.js';

export const WORKS = { civil: 'Civil and structural works', roofing: 'Roof or canopy', elevators: 'Elevators and escalators', platformDoors: 'Platform railings or screen doors', trackwork: 'Trackwork and signalling' };

// Works with something reported. Works that share one status and one note become one row,
// which leaves the note out: it says only that all of Phase 1 is done, as the figure above it does.
function works(s) {
  const groups = new Map();
  for (const k of Object.keys(WORKS)) {
    const o = (s.components || {})[k];
    if (!hasSrc(o)) continue;
    const status = pct(o) != null ? ptxt(o) : o.status || '';
    if (!status && !o.note) continue;
    const key = JSON.stringify([status, o.note]);
    if (!groups.has(key)) groups.set(key, { status, note: o.note, names: [] });
    groups.get(key).names.push(WORKS[k]);
  }
  return [...groups.values()].map(g => g.names.length > 1
    ? { name: g.status, values: g.names }
    : { name: g.names[0], values: [g.status, g.note].filter(Boolean) });
}

// One contractor per row. Where packages are named in brackets, a pair such as "Taisei / DMCI (CP01)" stays together.
const firms = t => t.split(/\) \/ /.test(t) ? /(?<=\)) \/ / : ' / ');

// The rows of facts: { name, values }. A fact with no report has no row.
export function facts(s) {
  const row = (name, values) => ({ name, values });
  return [
    s.status && row('Status', [s.status]),
    s.structure && row('Structure', [s.structure]),
    s.interchanges?.length && row('Transfer to', s.interchanges),
    s.landmarks && row('Near', s.landmarks.places),
    s.amenities?.length && row('Amenities', s.amenities),
    ...works(s),
    s.contractor && row('Contractor', firms(s.contractor)),
    s.packageId && row('Contract package', [s.packageId]),
  ].filter(Boolean);
}

// The small map: the route from the station to the ones next to it, once per branch. Null with no map position.
export function mapPaths(L, s) {
  if (!located(s)) return null;
  return routes(L).filter(r => r.includes(s))
    .map(r => { const i = r.indexOf(s); return r.slice(Math.max(0, i - 1), i + 2).map(point); })
    .filter(pts => pts.length > 1);
}

// Rows for the list of videos: { href, text, tip, mark, info (short texts under the link) }.
export const videoRows = s => (s.videos || []).map(v => ({
  href: videoUrl(v.id), text: v.caption.replace(/\.$/, ''), tip: v.title, mark: factLabel(claimId.video(v.id)),
  info: [D.videos.channels[v.channel].name, fmtDate(v.date), videoLength(v.seconds)],
}));
