// The station page: the small map, and the buttons that show the rest of a list.
import { holdClicks } from './hold-clicks.js';
import { css, leaflet, streets, tilesLoad } from './map.js';

// Draws the small map. False when the street map cannot load: this far in, a map says nothing without streets.
async function draw({ lat, lng, approx, paths }, box) {
  const [LF, ok] = await Promise.all([leaflet().catch(() => null), tilesLoad()]);
  if (!LF || !ok) return false;
  const at = [+lat, +lng];
  // On phones a one-finger drag scrolls the page, not the map. Pinch still zooms and moves it.
  const map = LF.map(box, { scrollWheelZoom: false, dragging: !LF.Browser.mobile }).setView(at, 15);
  map.attributionControl.setPrefix(false);
  streets(LF, map);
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
// It is drawn when it comes near the screen. On a phone it sits far down the page, and a reader who never gets there downloads no map.
const map = document.querySelector('.st-map');
if (map) new IntersectionObserver((seen, watch) => {
  if (!seen.some(e => e.isIntersecting)) return;
  watch.disconnect();
  draw(map.dataset, map.querySelector('.st-map-box')).then(ok => {
    if (ok) return;
    map.hidden = true;
    document.querySelector('.st-main').classList.add('no-map');
  });
}, { rootMargin: '200px 0px' }).observe(map);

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
