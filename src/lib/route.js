// Where the stations are and how the route runs between them, for the maps.
export const located = s => typeof s?.lat === 'number' && typeof s?.lng === 'number';
export const point = s => [s.lat, s.lng];
// The stations with a map position in route order, one list per branch.
export function routes(L) {
  const byId = Object.fromEntries(L.stations.map(s => [s.id, s]));
  return (L.alignments?.length ? L.alignments.map(ids => ids.map(id => byId[id])) : [L.stations]).map(r => r.filter(located));
}
