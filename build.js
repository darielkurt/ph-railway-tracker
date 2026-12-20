// Assembles index.html from src/app.html and the data fragments.
// Run: node build.js
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const parts = ['nscr', 'mmsp', 'mrt7', 'lrt1'].map(n => require(path.join(dir, 'src/data', n + '.js')));

const data = {
  meta: { lastUpdated: '2026-12-15' },
  lines: parts.map(p => p.line),
  references: Object.assign({}, ...parts.map(p => p.refs)),
};

// Guard: every sourceId must exist in references.
const missing = new Set();
(function walk(o) {
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o)) return o.forEach(walk);
  for (const k of Object.keys(o)) {
    if (k === 'sourceIds') o[k].forEach(id => { if (!data.references[id]) missing.add(id); });
    else walk(o[k]);
  }
})(data.lines);
if (missing.size) { console.error('Unknown sourceIds:', [...missing]); process.exit(1); }

const doc = `/* =====================================================================
   RAILWAY_DATA: the only place railway facts live. To update the tracker,
   replace this whole block. The UI code below never needs to change.

   RULE: a figure is shown only if it has a value AND at least one sourceId
   that exists in "references". Anything else renders as "Unreported".
   Never estimate. If a source gives no number, leave the value out.

   meta.lastUpdated   "YYYY-MM-DD"
   references{}       id -> { claim, source, date "YYYY-MM-DD" | "YYYY-MM" | "",
                        type "Official Report" | "News Article" |
                             "Contractor/Drone Update" | "Reference", url }
   lines[]            id (also the page address, e.g. #nscr), name, shortName,
                      status, summary, note,
                      completion, targetPartial, targetFull, rollingStock,
                      segments[], stations[], alignments[] (optional)
   completion         { value: number | null, range: [low, high] (optional),
                        approx: true (shows "~"), asOf: date,
                        asOfBasis: "reported" when the source gives only its
                        publication date, basis: "station" | "package" |
                        "group" | "phase", note, sourceIds[] }
   targetPartial/Full { text, sourceIds[] }
   rollingStock       { status, detail, sourceIds[] }   (line-level)
   segments[]         { id, name, note, status, completion, targetLabel,
                        targetOpening { text, sourceIds[] } }
   stations[]         in route order: { id, name, city, segmentId,
                        structure "Elevated" | "Underground" | "At-Grade" | null,
                        packageId, contractor, interchanges[], amenities[],
                        lat, lng (null = not on the map), coordApprox,
                        status, note, completion, components{}, sourceIds[] }
   components{}       keys: civil, roofing, elevators, platformDoors, trackwork
                      each one of: { value: 70, sourceIds }      -> "70%"
                                   { status: "Delivered", sourceIds }
                                   { ongoing: true, sourceIds }  -> "Exact % Unreported"
                                   (missing)                     -> "Unreported"
   alignments[]       lists of station ids to join with a route line; use more
                      than one list for a branch. Default: all stations in order.

   Example station:
   { "id": "nscr-balagtas", "name": "Balagtas", "city": "Balagtas, Bulacan",
     "segmentId": "nscr-p1", "structure": "Elevated", "packageId": "CP02",
     "contractor": "Sumitomo Mitsui Construction", "interchanges": [],
     "amenities": [], "lat": 14.82521, "lng": 120.90603, "coordApprox": true,
     "completion": { "value": 98, "basis": "station", "asOf": "2026-12-07",
                     "asOfBasis": "reported", "sourceIds": ["nscr-3"] },
     "components": { "trackwork": { "ongoing": true, "sourceIds": ["nscr-3"] } },
     "sourceIds": ["nscr-1"] }
   ===================================================================== */
const RAILWAY_DATA = ${JSON.stringify(data, null, 1)};`;

const html = fs.readFileSync(path.join(dir, 'src/app.html'), 'utf8').replace('/*__RAILWAY_DATA__*/', () => doc);
fs.writeFileSync(path.join(dir, 'index.html'), html);
const n = data.lines.reduce((a, l) => a + l.stations.length, 0);
console.log('Built index.html:', data.lines.length, 'lines,', n, 'stations,', Object.keys(data.references).length, 'references,', Math.round(html.length / 1024) + ' KB');
