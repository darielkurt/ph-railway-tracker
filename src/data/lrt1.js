// LRT-1 Cavite Extension data fragment. Researched 2026-12-15.
const A = 'lrt1-p1', B = 'lrt1-p2', C = 'lrt1-p3';
const LRTA = ['lrt1-1'];
const done = { status: 'Completed', note: 'The LRTA reported Phase 1 100% complete', sourceIds: LRTA };
const p1 = { value: 100, basis: 'phase', asOf: '2026-08-31', sourceIds: LRTA };
const p2 = { value: 0, basis: 'phase', asOf: '2026-08-31', sourceIds: LRTA };

function st(id, name, city, segmentId, structure, packageId, contractor, interchanges, lat, lng, extra) {
  return Object.assign({
    id: 'lrt1-' + id, name, city, segmentId, structure, packageId, contractor, interchanges,
    amenities: [], lat, lng, coordApprox: true, sourceIds: ['lrt1-w5'],
  }, extra || {});
}
const open = (id, name, inter, lat, lng, more, lm) => st(id, name, 'Parañaque', A, 'Elevated', 'Package 1', 'Bouygues (civil works) / Alstom (signalling)', inter, lat, lng, {
  status: 'Operational', completion: p1, sourceIds: ['lrt1-w5', 'lrt1-w7', 'lrt1-4'].concat(more || []),
  components: { civil: done, roofing: done, elevators: done, platformDoors: done, trackwork: done },
  ...lm,
});

// Landmarks near a station, named as the station's own Wikipedia article names them.
const near = (refId, ...places) => ({ landmarks: { places, sourceIds: [refId] } });

module.exports = {
  refs: {
    'lrt1-1': { claim: 'LRT-1 Cavite Extension overall 74.74%; Phase 1 100%; Phase 2 0.00%; rolling stock 100%; depot 100%; right-of-way 96.68%; no contractor yet for Packages 2 and 3', source: 'LRTA: Status Report of Key Projects as of Aug 31, 2026', date: '2026-08-31', type: 'Official report', url: 'https://www.lrta.gov.ph/wp-content/uploads/2026/09/Status-of-LRT-Projects-as-of-August-2026.pdf' },
    'lrt1-2': { claim: 'Land donation agreement signed for the Las Piñas station site', source: 'LRTA', date: '2026-09-14', type: 'Official report', url: 'https://www.lrta.gov.ph/lrta-villar-group-sign-moa-for-right-of-way-donation-for-lrt-1-las-pinas-station/' },
    'lrt1-4': { claim: 'LRTA committed to finish the whole extension before the Marcos administration ends its term in 2028; five Phase 1 stations operating; Las Piñas, Zapote and Niog pending', source: 'GMA News', date: '2026-09-10', type: 'News article', url: 'https://www.gmanetwork.com/news/money/companies/1001958/lrta-villars-sign-moa-on-right-of-way-to-build-lrt-1-las-pi-as-station/story/' },
    'lrt1-7': { claim: 'DOTr to Congress: Phase 2 construction to start before the end of 2026', source: 'Manila Bulletin', date: '2026-09-03', type: 'News article', url: 'https://mb.com.ph/2026/09/03/cavite-leg-of-lrt-1-extension-to-break-ground-before-years-end-lopez-assures-solons' },
    'lrt1-8': { claim: 'Right-of-way: Package 3 (Niog) 100% acquired; Package 2 (Las Piñas, Zapote) under 70%', source: 'The Manila Times', date: '2026-02-26', type: 'News article', url: 'https://www.manilatimes.net/2026/02/26/business/top-business/lrtline-1-cavite-extension-right-of-way-almost-complete/2285094' },
    'lrt1-10': { claim: 'Right-of-way fully secured for Package 3, Zapote to Niog; probably less than 70 percent for Package 2, held up in the Las Piñas Station area; construction expected to begin in 2027', source: 'Malaya Business Insight', date: '2026-02-26', type: 'News article', url: 'https://malaya.com.ph/business/corporate/work-on-remaining-segments-of-lrt-1-cavite-extension-expected-to-start-in-2027/' },
    'lrt1-9': { claim: 'LRMC reopened the ground-floor gates at LRT-1 PITX Station (Northbound), giving direct access for commuters transferring from the PITX bus terminal', source: 'Light Rail Manila Corporation', date: '2026-11-12', type: 'Official report', url: 'https://lrmc.ph/2026/11/12/lrmc-reopens-ground-floor-access-gates-of-lrt-1-pitx-station-for-added-passenger-convenience/' },
    'lrt1-w5': { claim: 'Extension station order; Talaba station announced Jun 16, 2025; contractors; 2031 listed for Phases 2 and 3', source: 'Wikipedia: LRT Line 1 (Metro Manila)', date: '2026-12-12', type: 'Reference', url: 'https://en.wikipedia.org/wiki/LRT_Line_1_(Metro_Manila)' },
    'lrt1-w7': { claim: 'Phase 1 stations: elevated, opened Nov 16, 2024, map positions', source: 'Wikipedia: station articles', date: '2026-11-10', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Dr._Santos_station' },
    'lrt1-w9': { claim: 'Zapote station: at-grade, in Bacoor, at the satellite depot; map position', source: 'Wikipedia: Zapote station', date: '2026-08-23', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Zapote_station' },
    'lrt1-w10': { claim: 'Niog station: elevated, Aguinaldo Highway at Niog Road; LRT-6 transfer proposed', source: 'Wikipedia: Niog station', date: '2026-08-23', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Niog_station' },
    'lrt1-w11': { claim: 'Redemptorist-Aseana station: close to Baclaran Church by a pedestrian footbridge; Seaside Market Baclaran and S&R Membership Shopping - Aseana are near', source: 'Wikipedia: Redemptorist–Aseana station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Redemptorist%E2%80%93Aseana_station' },
    'lrt1-w12': { claim: 'PITX station: named after the adjacent Parañaque Integrated Terminal Exchange', source: 'Wikipedia: PITX station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/PITX_station' },
    'lrt1-w13': { claim: 'Ninoy Aquino Avenue station: near Terminal 1 of Ninoy Aquino International Airport, Parañaque Cathedral and the S&R Membership Shopping Parañaque branch', source: 'Wikipedia: Ninoy Aquino Avenue station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Ninoy_Aquino_Avenue_station' },
    'lrt1-w14': { claim: 'Dr. Santos station: adjacent to SM City Sucat; near San Dionisio Barangay Hall and Olivarez College', source: 'Wikipedia: Dr. Santos station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Dr._Santos_station' },
    'lrt1-w15': { claim: 'Niog station: the closest immediate landmarks are Hotel Sogo and St. Dominic College of Asia', source: 'Wikipedia: Niog station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Niog_station' },
  },
  line: {
    id: 'lrt1-cavite', name: 'LRT-1 Cavite Extension', shortName: 'LRT-1 Cavite',
    status: 'Partially operational',
    summary: '11.7 km from Parañaque to Bacoor, Cavite. Package 1 began operation on Nov 16, 2024, and five Phase 1 stations are in commercial operation. The other three stations have yet to be built.',
    note: 'As of Aug 31, 2026 the Light Rail Transit Authority (LRTA) reported Phase 2 at 0%, with the concessionaire (LRMC) still to acquire a construction contractor for Packages 2 and 3. The LRTA report gives a project timeline of 4th quarter 2017 to 4th quarter 2027; the LRTA has also committed to finish the whole extension before the Marcos administration\'s term ends in 2028.',
    completion: { value: 74.74, asOf: '2026-08-31', sourceIds: LRTA },
    targetPartial: { text: 'Package 1 opened Nov 16, 2024', label: 'First part opened', date: 'Nov 16, 2024', note: 'Package 1', sourceIds: ['lrt1-1', 'lrt1-4'] },
    targetFull: { text: 'LRTA project timeline ends Oct to Dec 2027; LRTA committed to finish before the Marcos term ends in 2028', label: 'Project timeline ends', date: 'Oct to Dec 2027', note: 'LRTA committed to finish before the Marcos term ends in 2028', sourceIds: ['lrt1-1', 'lrt1-4'] },
    rollingStock: { status: 'Delivered', detail: '30 four-car trainsets (120 cars); the LRTA reported rolling stock at 100%', sourceIds: LRTA },
    segments: [
      { id: A, name: 'Phase 1: Redemptorist-Aseana to Dr. Santos', note: '5 stations', status: 'Operational', sourceIds: ['lrt1-4'],
        completion: p1, targetLabel: 'Opened', targetOpening: { text: 'Nov 16, 2024', sourceIds: ['lrt1-1', 'lrt1-4'] } },
      { id: B, name: 'Phase 2: Las Piñas and Zapote', note: 'No contractor appointed. Right-of-way under 70% (Feb 2026)', status: 'Pre-construction', sourceIds: ['lrt1-1', 'lrt1-8', 'lrt1-10'],
        completion: p2, targetOpening: { text: null, sourceIds: [] } },
      { id: C, name: 'Phase 3: to Niog', note: 'Includes Talaba, added in 2025. Niog right-of-way 100% acquired', status: 'Pre-construction', sourceIds: ['lrt1-8', 'lrt1-10', 'lrt1-w5'],
        completion: { value: null, sourceIds: [] }, targetOpening: { text: null, sourceIds: [] } },
    ],
    stations: [
      open('redemptorist', 'Redemptorist-Aseana', [], 14.53028, 120.99294, null, near('lrt1-w11', 'Baclaran Church', 'Seaside Market Baclaran', 'S&R Membership Shopping - Aseana')),
      open('mia-road', 'MIA Road', [], 14.51843, 120.99299),
      open('pitx', 'PITX', ['PITX bus terminal'], 14.50848, 120.99128, ['lrt1-9'], near('lrt1-w12', 'Parañaque Integrated Terminal Exchange')),
      open('ninoy-aquino', 'Ninoy Aquino Avenue', [], 14.49864, 120.99436, null, near('lrt1-w13', 'Ninoy Aquino International Airport Terminal 1', 'Parañaque Cathedral', 'S&R Membership Shopping Parañaque')),
      open('dr-santos', 'Dr. Santos', [], 14.4853, 120.98956, null, near('lrt1-w14', 'SM City Sucat', 'San Dionisio Barangay Hall', 'Olivarez College')),
      st('las-pinas', 'Las Piñas', 'Las Piñas', B, null, 'Package 2', 'None appointed (as of Aug 2026)', [], null, null, { status: 'Pre-construction', completion: p2, note: 'Land donation agreement for the station site signed Sep 2026.', sourceIds: ['lrt1-w5', 'lrt1-2', 'lrt1-1', 'lrt1-8'] }),
      st('zapote', 'Zapote', 'Bacoor, Cavite', B, 'At grade', 'Package 2', 'None appointed (as of Aug 2026)', [], 14.472026, 120.96748, { status: 'Pre-construction', completion: p2, sourceIds: ['lrt1-w5', 'lrt1-w9', 'lrt1-1', 'lrt1-8'] }),
      st('talaba', 'Talaba', 'Bacoor, Cavite', C, null, null, null, [], null, null, { status: 'Planned', note: 'A ninth station announced Jun 16, 2025.' }),
      st('niog', 'Niog', 'Bacoor, Cavite', C, 'Elevated', 'Package 3', 'None appointed (as of Aug 2026)', ['LRT-6 (proposed)'], null, null, { status: 'Pre-construction', note: 'The Manila Times reported the right-of-way 100% acquired (Feb 2026).', sourceIds: ['lrt1-w5', 'lrt1-w10', 'lrt1-8', 'lrt1-10', 'lrt1-1'], ...near('lrt1-w15', 'Hotel Sogo', 'St. Dominic College of Asia') }),
    ],
  },
};
