// What the line page's route map and the station page's small map share.
// The street map. For heavy public traffic, swap this for a tile provider with a usage plan.
export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const TILE_ATTR = '&copy; OpenStreetMap contributors';

// The map library and its styles, fetched from this site when a map is drawn.
export const leaflet = () => Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]).then(([m]) => m.default || m);

// Loads one tile to learn whether the street map is reachable.
export const tilesLoad = () => new Promise(done => {
  const img = new Image();
  img.onload = () => done(true);
  img.onerror = () => done(false);
  img.src = TILE_URL.replace('{z}', '10').replace('{x}', '855').replace('{y}', '472');
});

// A colour from site.css, by its token.
export const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
