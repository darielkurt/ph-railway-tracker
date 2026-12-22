// The street map behind the route map, and the small map in a station's details.
// Street-map background. For heavy public traffic, swap this for a tile provider with a usage plan.
export const TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const TILE_ATTR = '&copy; OpenStreetMap contributors';

// The map library and its styles, fetched from this site the first time a map is drawn.
let lib = null;
export function leaflet() {
  if (!lib) lib = Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]).then(([m]) => m.default || m);
  return lib;
}

// Load one tile to learn whether the street map is reachable. Asked once per page.
let probe = null;
export function tilesLoad() {
  if (!probe) probe = new Promise(done => {
    const img = new Image();
    img.onload = () => done(true);
    img.onerror = () => done(false);
    img.src = TILE_URL.replace('{z}', '10').replace('{x}', '855').replace('{y}', '472');
  });
  return probe;
}

const ZOOM = 15, AREA_M = 250;
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
let shown = null;

// Draw the small map inside `root`, if the station there has a map position. A map zoomed
// in this far says nothing without streets, so it stays hidden when the tiles cannot load.
export async function miniMap(root) {
  if (shown) { shown.remove(); shown = null; }
  const box = root.querySelector('.mini');
  if (!box) return;
  const LF = await leaflet().catch(() => null);
  if (!LF || !(await tilesLoad()) || !document.contains(box)) return;
  const at = [+box.dataset.lat, +box.dataset.lng];
  box.hidden = false;
  // On phones a one-finger drag scrolls the page, not the map. Pinch still zooms and moves it.
  const map = shown = LF.map(box.querySelector('.mini-map'), { scrollWheelZoom: false, dragging: !LF.Browser.mobile, zoomSnap: 1 }).setView(at, ZOOM);
  map.attributionControl.setPrefix(false);
  LF.tileLayer(TILE_URL, { maxZoom: 19, attribution: TILE_ATTR }).addTo(map);
  const G = css('--g'), INK = css('--ink-2'), SURF = css('--surface');
  JSON.parse(box.dataset.paths).forEach(pts => {
    LF.polyline(pts, { color: SURF, weight: 9, opacity: 1, interactive: false }).addTo(map);
    LF.polyline(pts, { color: INK, weight: 4, opacity: .9, interactive: false }).addTo(map);
  });
  // The position is rough, so show an area, not a pin on one building.
  if (box.dataset.approx) LF.circle(at, { radius: AREA_M, color: G, weight: 2, dashArray: '6 6', fillColor: G, fillOpacity: .12, interactive: false }).addTo(map);
  LF.circleMarker(at, { radius: 8, weight: 3, color: G, fillColor: SURF, fillOpacity: 1, interactive: false }).addTo(map);
}
