// The station page: the small map, and the buttons that show the rest of a list.
import { holdClicks } from './hold-clicks.js';
import { TILE_ATTR, TILE_URL, css, leaflet, tilesLoad } from './map.js';

// Draws the small map. False when the street map cannot load: this far in, a map says nothing without streets.
async function draw({ lat, lng, approx, paths }, box) {
  const LF = await leaflet().catch(() => null);
  if (!LF || !(await tilesLoad())) return false;
  const at = [+lat, +lng];
  // On phones a one-finger drag scrolls the page, not the map. Pinch still zooms and moves it.
  const map = LF.map(box, { scrollWheelZoom: false, dragging: !LF.Browser.mobile }).setView(at, 15);
  map.attributionControl.setPrefix(false);
  LF.tileLayer(TILE_URL, { maxZoom: 19, attribution: TILE_ATTR }).addTo(map);
  const G = css('--g'), INK = css('--ink-2'), SURF = css('--surface');
  JSON.parse(paths).forEach(pts => {
    LF.polyline(pts, { color: SURF, weight: 9, opacity: 1, interactive: false }).addTo(map);
    LF.polyline(pts, { color: INK, weight: 4, opacity: .9, interactive: false }).addTo(map);
  });
  // The position is rough, so show an area, not a pin on one building.
  if (approx) LF.circle(at, { radius: 250, color: G, weight: 2, dashArray: '6 6', fillColor: G, fillOpacity: .12, interactive: false }).addTo(map);
  LF.circleMarker(at, { radius: 8, weight: 3, color: G, fillColor: SURF, fillOpacity: 1, interactive: false }).addTo(map);
  return true;
}

// The map's space is held from the start, so nothing moves when it loads. It goes away only if the map cannot load.
const map = document.querySelector('.st-map');
if (map) draw(map.dataset, map.querySelector('.st-map-box')).then(ok => {
  if (ok) return;
  map.hidden = true;
  document.querySelector('.st-main').classList.add('no-map');
});

document.querySelectorAll('.st-all').forEach(b => {
  const extra = [...document.getElementById(b.getAttribute('aria-controls')).children].filter(x => x.hidden);
  b.addEventListener('click', () => {
    holdClicks();
    const open = b.getAttribute('aria-expanded') !== 'true';
    extra.forEach(x => { x.hidden = !open; });
    b.setAttribute('aria-expanded', open); b.textContent = open ? b.dataset.less : b.dataset.more;
    if (open) extra[0].querySelector('a').focus({ preventScroll: true });
    // A long list closing can leave its button above the screen.
    else b.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  });
});
