// The route map on the line page.
import { css, leaflet, streets, tilesLoad } from './map.js';

const calm = matchMedia('(prefers-reduced-motion:reduce)');

// Draws the map in `box` from mapData() in src/lib/line.js. pick(slug) runs when a station is chosen on it.
// Gives back mark(slug), which moves to that station, or to the whole route when there is none.
export async function routeMap(box, { paths, stations }, pick) {
  // Asked now, so the answer is in by the time the map library has loaded.
  const tiles = tilesLoad();
  const LF = await leaflet().catch(() => null);
  if (!LF) { box.textContent = 'The map could not load. Use the station list.'; return null; }
  // On phones a one-finger drag scrolls the page, not the map. Pinch still zooms and moves it.
  const map = LF.map(box, { scrollWheelZoom: false, dragging: !LF.Browser.mobile, zoomSnap: .25 });
  map.attributionControl.setPrefix(false).addAttribution('Approximate route');
  // The street map is light in both themes, so the route is drawn on white in both.
  const INK = css('--navy'), SURF = '#fff', G = css('--g'), NA = css('--g-na');
  paths.filter(p => p.length > 1).forEach(p => {
    LF.polyline(p, { color: SURF, weight: 8, opacity: 1, interactive: false }).addTo(map);
    LF.polyline(p, { color: INK, weight: 3, opacity: 1, interactive: false }).addTo(map);
  });
  // The same three looks as the dots in the list (.ln-dot in line.css), drawn here because the map is SVG.
  const style = (s, on) => {
    const na = s.look === 'na';
    return { radius: on ? 10 : na ? 5 : 7, weight: on ? 4 : na ? 2 : 2.5, color: on ? INK : na ? NA : G, fillColor: s.look === 'pg' ? G : SURF, fillOpacity: 1 };
  };
  const label = s => document.createTextNode(s.name), at = {};
  stations.forEach(s => {
    const m = LF.circleMarker(s.at, style(s)).bindTooltip(label(s), { direction: 'top', offset: [0, -8] }).addTo(map);
    m.on('click', () => pick(s.slug)); at[s.slug] = { s, m };
  });
  const all = LF.latLngBounds(stations.map(s => s.at)).pad(.06);
  const fit = () => map.fitBounds(all, { animate: false });
  fit();
  tiles.then(ok => {
    if (ok) return streets(LF, map).bringToBack();
    // Without a street map, label a spread of stations so the route is still readable.
    const step = Math.max(1, Math.ceil(stations.length / 9));
    stations.forEach((s, i) => {
      if (i % step === 0 || i === stations.length - 1) LF.tooltip({ permanent: true, direction: 'right', offset: [10, 0], className: 'lbl' }).setLatLng(s.at).setContent(label(s)).addTo(map);
    });
  });
  let on = null, area = null;
  return {
    mark(slug) {
      // The page may have just changed the map's height.
      map.invalidateSize({ animate: false });
      if (on) on.m.setStyle(style(on.s));
      if (area) { area.remove(); area = null; }
      on = at[slug] || null;
      if (!on) return fit();
      on.m.setStyle(style(on.s, true)).bringToFront();
      // A rough position gets an area around it, not only a point.
      if (on.s.approx) area = LF.circle(on.s.at, { radius: 250, color: INK, weight: 2, dashArray: '6 6', fill: false, interactive: false }).addTo(map);
      map.setView(on.s.at, 14, { animate: !calm.matches });
    },
  };
}
