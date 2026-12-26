// What the line page's route map and the station page's small map share.
// The street map: CARTO Voyager, drawn from OpenStreetMap data. Free for a non-commercial site up to 5 million tiles a month.
// CARTO needs a key on every tile, or it sends a blank one marked "API key required". The key is free at carto.com/basemaps/apikey.
// Anyone can read it here, so limit it to this site's addresses on CARTO's side.
const TILE_KEY = 'cb1_5vjl_1_ac809a220391496b8c4206b8';
// One server name, so every tile shares one connection. The line page opens it early, with the link in its head.
export const TILE_HOST = 'https://basemaps.cartocdn.com';
const TILE_URL = `${TILE_HOST}/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${TILE_KEY}`;
const TILE_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attribution/" target="_blank" rel="noopener">CARTO</a>';

// Puts the street map on a map. CARTO draws tiles up to zoom 18 and refuses closer ones, so past 18 the map stretches those.
// crossOrigin lets the tiles use the same connection as that link and as tilesLoad().
export const streets = (LF, map) => LF.tileLayer(TILE_URL, { maxNativeZoom: 18, maxZoom: 19, crossOrigin: true, attribution: TILE_ATTR }).addTo(map);

// The map library and its styles, fetched from this site when a map is drawn.
export const leaflet = () => Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]).then(([m]) => m.default || m);

// Fetches one tile to learn whether the street map can be drawn.
// A dead key still gets a tile: a blank one marked "API key required", 2,049 bytes. CARTO does not promise that size.
// If it changes, this says yes to a dead key and the maps draw with marked tiles.
const NO_KEY_BYTES = 2049;
export const tilesLoad = () => fetch(TILE_URL.replace('{z}', '10').replace('{x}', '855').replace('{y}', '472').replace('{r}', ''))
  .then(r => r.ok ? r.arrayBuffer() : null)
  .then(b => !!b && b.byteLength !== NO_KEY_BYTES, () => false);

// A colour from site.css, by its token.
export const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
