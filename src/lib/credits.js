// The photo credits, built from the photos the site shows, so the list always matches them.
import { D } from './data.js';
import { shownPhoto } from './format.js';

const shots = D.lines.flatMap(L => L.stations.map(s => ({ L, s, p: shownPhoto(s) })).filter(x => x.p));
const uses = {}, groups = {};
shots.forEach(x => {
  uses[x.s.name] = (uses[x.s.name] || 0) + 1;
  (groups[x.p.author + '|' + x.p.licence] ||= []).push(x);
});
// The line is named only when two lines have a station with the same name.
const label = x => x.s.name + (uses[x.s.name] > 1 ? ' (' + x.L.shortName + ')' : '');

// One entry per photographer and licence, most photos first: { author, licence, licenceUrl, photos: [{ name, url }] }
export const credits = Object.values(groups)
  .map(g => ({ author: g[0].p.author, licence: g[0].p.licence, licenceUrl: g[0].p.licenceUrl, photos: g.map(x => ({ name: label(x), url: x.p.sourceUrl })) }))
  .sort((a, b) => b.photos.length - a.photos.length || a.author.localeCompare(b.author));
