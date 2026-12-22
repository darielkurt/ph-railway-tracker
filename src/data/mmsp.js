// Metro Manila Subway data fragment. Researched 2026-12-15.
const W = ['mmsp-18'];
const A = 'mmsp-cp101', B = 'mmsp-main', C = 'mmsp-naia';
const SHIMIZU = 'Shimizu / Fujita / Takenaka / EEI', ND = 'Nishimatsu / DMCI', CP103 = 'Arsocia Construction (formerly Sumitomo Mitsui Construction)';
const { ftiStarted } = require('./shared.js');
const TTM = 'Tokyu / Tobishima / Megawide', LFB = 'Leighton Contractors (Asia) / First Balfour';

function st(id, name, city, segmentId, structure, packageId, contractor, interchanges, lat, lng, extra) {
  return Object.assign({
    id: 'mmsp-' + id, name, city, segmentId, structure, packageId, contractor, interchanges,
    amenities: [], lat, lng, coordApprox: true, sourceIds: W,
  }, extra || {});
}
const cp101 = { value: 52, approx: true, basis: 'package', asOf: '2026-03-26', asOfBasis: 'reported', sourceIds: ['mmsp-19'] };
// Started, no percent: a source says work at the station has begun, with no station figure.
const begun = (text, asOf, ids) => ({ text, basis: 'station', asOf, asOfBasis: 'reported', sourceIds: ids });
// JICA reports construction of the CP102 stations, without naming each one.
const cp102Started = { text: 'Construction of the stations under package CP102 is under way.', basis: 'section', asOf: '2026-09-23', asOfBasis: 'reported', sourceIds: ['mmsp-4', 'mmsp-8'] };
const going = (note, ids) => ({ civil: { ongoing: true, note, sourceIds: ids } });

// Landmarks near a station, named as the station's own Wikipedia article names them.
const near = (refId, ...places) => ({ landmarks: { places, sourceIds: [refId] } });

module.exports = {
  refs: {
    'mmsp-1': { claim: 'About 60% overall project progress, 32% construction progress; Valenzuela to Quirino Avenue and North Avenue to Tandang Sora tunnels complete; demo run targeted by 2028', source: 'The Manila Times', date: '2026-07-27', type: 'News article', url: 'https://www.manilatimes.net/2026/07/27/news/national/metro-subway-demo-run-set-for-2028-dotr/2391680' },
    'mmsp-2': { claim: '"Around 60 percent complete" (DOTr); Tandang Sora station under construction', source: 'The Philippine Star', date: '2026-07-27', type: 'News article', url: 'https://www.philstar.com/nation/2026/07/27/2544983/metro-manila-subway-construction-60-percent-complete-dotr' },
    'mmsp-3': { claim: 'NAIA Terminal 3 station groundbreaking; subway completion targeted Q3 2031; 30 eight-car trainsets', source: 'The Philippine Star', date: '2026-09-17', type: 'News article', url: 'https://www.philstar.com/nation/2026/09/17/2556754/marcos-breaks-ground-subways-naia-station' },
    'mmsp-4': { claim: 'Tunnel boring machine reached Quezon Avenue from North Avenue (package CP102)', source: 'JICA Philippines', date: '2026-09-23', type: 'Official report', url: 'https://www.jica.go.jp/english/overseas/philippine/information/press/2026/JICA_MMSP_TunnelBreakthroughCP102.html' },
    'mmsp-24': { claim: 'Sumitomo Mitsui Construction won package CP103: the Anonas and Katipunan (inside Camp Aguinaldo) stations and the tunnels between them', source: 'The Philippine Star', date: '2022-09-30', type: 'News article', url: 'https://philstar.com/business/2022/09/30/2213160/sumitomo-mitsui-bags-contract-build-2-metro-manila-subway-stations' },
    'mmsp-25': { claim: 'Arsocia Construction Co., Ltd., formerly Sumitomo Mitsui Construction Co., Ltd.', source: 'BusinessWorld', date: '2026-12-14', type: 'News article', url: 'https://bworldonline.com/corporate/2026/12/14/801046/megawide-consunji-firms-eye-another-nscr-contract/' },
    'mmsp-19': { claim: 'CP101 about 52% complete; covers the Ugong depot and the Valenzuela, Quirino Highway, Tandang Sora and North Avenue stations', source: 'BusinessWorld', date: '2026-03-26', type: 'News article', url: 'https://www.bworldonline.com/top-stories/2026/03/26/738855/jica-backed-rail-projects-on-track-with-targets-despite-rising-costs/' },
    'mmsp-6': { claim: 'Package CP101 62% overall: tunnelling 71%, station construction 62%, depot buildings 27%; final tunnel boring machine launched', source: 'The Tunnelling Journal', date: '2026-11-16', type: 'Contractor or drone update', url: 'https://tunnellingjournal.com/final-tbm-launched-for-metro-manila-cp101/' },
    'mmsp-8': { claim: 'NAIA spur contract (CP109) awarded to Taisei-DMCI; CP108 the only package not yet awarded', source: 'The Philippine Star', date: '2026-04-06', type: 'News article', url: 'https://www.philstar.com/business/2026/04/06/2518877/dmci-bags-p16-billion-contract-build-naia-subway-line' },
    'mmsp-9': { claim: 'Kalayaan and BGC groundbreaking; Shaw Boulevard excavation 40.77%; Ortigas demolition 88.15%', source: 'The Philippine Star', date: '2026-02-14', type: 'News article', url: 'https://www.philstar.com/headlines/2026/02/14/2507894/metro-manila-subway-project-moving-quickly-president-marcos' },
    'mmsp-10': { claim: 'Demo run targeted Q1 2028, East Valenzuela to Quirino Avenue; full operations 2032 or Q4 2031', source: 'GMA Integrated News', date: '2026-01-24', type: 'News article', url: 'https://www.gmanetwork.com/news/topstories/metro/974000/dotr-eyes-metro-manila-subway-demo-run-in-q1-2028/story/' },
    'mmsp-12': { claim: 'Demo run Q1 2028; full operations 2031; 30 trainsets', source: 'Philippine News Agency via SunStar', date: '2026-03-27', type: 'Official report', url: 'https://www.sunstar.com.ph/manila/metro-manila-subway-construction-on-track' },
    'mmsp-14': { claim: 'Package CP105 (Kalayaan Avenue and BGC stations) awarded to Nishimatsu-DMCI', source: 'The Philippine Star', date: '2025-11-21', type: 'News article', url: 'https://www.philstar.com/nation/2025/11/21/2488884/taguig-subway-deal-awarded-dmci-partner' },
    'mmsp-15': { claim: 'Diaphragm wall works started for the underground FTI station', source: 'The Philippine Star', date: '2025-10-24', type: 'News article', url: 'https://www.philstar.com/business/2025/10/24/2482005/first-balfour-leighton-asia-start-crucial-part-philippines-largest-railway-project' },
    'mmsp-18': { claim: 'Subway station list, cities, transfers, map positions, contract packages and contractors', source: 'Wikipedia: Metro Manila Subway', date: '2026-12-09', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Metro_Manila_Subway' },
    'mmsp-w1': { claim: 'Bonifacio Global City station: nearest landmarks are Serendra and Market! Market!; SM Aura and Bonifacio High Street are a few meters away', source: 'Wikipedia: Bonifacio Global City station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Bonifacio_Global_City_station' },
    'mmsp-w2': { claim: 'Kalayaan Avenue station: nearest landmarks are the Uptown Bonifacio developments, JPMorgan Chase Center and The Palace', source: 'Wikipedia: Kalayaan Avenue station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Kalayaan_Avenue_station' },
  },
  line: {
    id: 'mmsp', name: 'Metro Manila Subway', shortName: 'MMSP',
    status: 'Under construction',
    summary: '33 km underground from Valenzuela to Bicutan, with a spur to NAIA Terminal 3. 17 stations.',
    note: 'The Department of Transportation (DOTr) gave two figures in July 2026: about 60% overall project progress and 32% construction progress. The DOTr said it can have full operations by 2032 or the last quarter of 2031. Completion is also reported as scheduled for the third quarter of 2031.',
    completion: { value: 60, approx: true, asOf: '2026-07-27', asOfBasis: 'reported', sourceIds: ['mmsp-1', 'mmsp-2'],
      note: 'Overall project progress. Construction progress alone was 32%.' },
    targetPartial: { text: 'Demo run by Jan to Mar 2028, East Valenzuela to Quirino station', label: 'Demo run by', date: 'Jan to Mar 2028', note: 'East Valenzuela to Quirino station', sourceIds: ['mmsp-10', 'mmsp-12'] },
    targetFull: { text: 'Jul to Sep 2031, or 2032', date: 'Jul to Sep 2031, or 2032', sourceIds: ['mmsp-3', 'mmsp-10', 'mmsp-12'] },
    rollingStock: { status: 'Ordered', detail: '30 eight-car trainsets.', sourceIds: ['mmsp-3', 'mmsp-18'] },
    segments: [
      { id: A, name: 'Valenzuela to North Avenue', note: 'Package CP101, with the Ugong depot', status: 'Under construction', sourceIds: ['mmsp-19'],
        completion: cp101, targetLabel: 'Target', targetOpening: { text: 'Demo run to Quirino station by Jan to Mar 2028', sourceIds: ['mmsp-10', 'mmsp-12'] } },
      { id: B, name: 'Quezon Avenue to Bicutan', note: 'Packages CP102 to CP108. A tunnel boring machine reached Quezon Avenue (reported Sep 2026)', status: 'Under construction',
        completion: { value: null, sourceIds: [] }, targetOpening: { text: 'Jul to Sep 2031, or 2032', sourceIds: ['mmsp-3', 'mmsp-10'] } },
      { id: C, name: 'NAIA Terminal 3 spur', note: 'Package CP109. Groundbreaking Sep 2026', status: 'Early works',
        completion: { value: null, sourceIds: [] }, targetOpening: { text: null, sourceIds: [] } },
    ],
    stations: [
      st('east-valenzuela', 'East Valenzuela', 'Valenzuela', A, 'Underground', 'CP101', SHIMIZU, [], 14.7012, 121.01609, { completion: cp101, note: 'Inside the Valenzuela depot. Tunnels to Quirino Highway are fully excavated.', sourceIds: ['mmsp-18', 'mmsp-1', 'mmsp-19'] }),
      st('quirino-highway', 'Quirino Highway', 'Quezon City', A, 'Underground', 'CP101', SHIMIZU, [], 14.68951, 121.02834, { completion: cp101, sourceIds: ['mmsp-18', 'mmsp-1', 'mmsp-19'] }),
      st('tandang-sora', 'Tandang Sora', 'Quezon City', A, 'Underground', 'CP101', SHIMIZU, [], 14.6751, 121.0322, { completion: cp101, note: 'Tunnels to North Avenue are complete.', sourceIds: ['mmsp-18', 'mmsp-1', 'mmsp-2', 'mmsp-19'] }),
      st('north-avenue', 'North Avenue', 'Quezon City', A, 'Underground', 'CP101', SHIMIZU, ['LRT-1', 'MRT-3', 'MRT-7'], 14.657, 121.0362, { completion: cp101, sourceIds: ['mmsp-18', 'mmsp-1', 'mmsp-19'] }),
      st('quezon-avenue', 'Quezon Avenue', 'Quezon City', B, null, 'CP102', ND, ['MRT-3 Quezon Avenue'], 14.6454, 121.0377, { started: cp102Started, note: 'A tunnel boring machine from North Avenue reached this station (reported Sep 23, 2026).', sourceIds: ['mmsp-18', 'mmsp-4', 'mmsp-8'] }),
      st('east-avenue', 'East Avenue', 'Quezon City', B, null, 'CP102', ND, [], 14.6365, 121.0514, { started: cp102Started, sourceIds: ['mmsp-18', 'mmsp-14'] }),
      st('anonas', 'Anonas', 'Quezon City', B, null, 'CP103', CP103, ['LRT-2 Anonas'], 14.6274, 121.0639, { sourceIds: [...W, 'mmsp-24', 'mmsp-25'] }),
      st('camp-aguinaldo', 'Camp Aguinaldo', 'Quezon City', B, null, 'CP103', CP103, [], 14.612, 121.0698, { sourceIds: [...W, 'mmsp-24', 'mmsp-25'] }),
      st('ortigas', 'Ortigas', 'Pasig', B, 'Underground', 'CP104', TTM, ['MRT-4 (planned)'], 14.58742, 121.06426, { components: going('Site demolition 88.15% (reported Feb 14, 2026)', ['mmsp-9']) }),
      st('shaw', 'Shaw Boulevard', 'Pasig', B, 'Underground', 'CP104', TTM, [], 14.5765, 121.0621, { started: begun('Construction of the Shaw Boulevard station is ongoing.', '2026-02-14', ['mmsp-9']), components: going('Excavation 40.77% (reported Feb 14, 2026)', ['mmsp-9']) }),
      st('kalayaan', 'Kalayaan Avenue', 'Taguig', B, 'Underground', 'CP105', ND, [], 14.558436, 121.056018, { started: begun('Construction began with the groundbreaking of the Kalayaan Avenue and BGC stations.', '2026-02-14', ['mmsp-9']), components: going('Groundbreaking held (reported Feb 14, 2026)', ['mmsp-9', 'mmsp-14']), sourceIds: ['mmsp-18', 'mmsp-14'], ...near('mmsp-w2', 'Uptown Bonifacio', 'JPMorgan Chase Center', 'The Palace') }),
      st('bgc', 'Bonifacio Global City', 'Taguig', B, 'Underground', 'CP105', ND, [], 14.549355, 121.05483, { started: begun('Construction began with the groundbreaking of the Kalayaan Avenue and BGC stations.', '2026-02-14', ['mmsp-9']), components: going('Groundbreaking held (reported Feb 14, 2026)', ['mmsp-9', 'mmsp-14']), sourceIds: ['mmsp-18', 'mmsp-14'], ...near('mmsp-w1', 'Serendra', 'Market! Market!', 'SM Aura', 'Bonifacio High Street') }),
      st('lawton', 'Lawton', 'Taguig', B, null, 'CP108', 'Not yet awarded (as of Apr 2026)', [], 14.5354, 121.0393, { status: 'Contract not yet awarded (as of Apr 2026)', sourceIds: ['mmsp-18', 'mmsp-8'] }),
      st('senate-deped', 'Senate-DepEd', 'Taguig', B, null, 'CP108', 'Not yet awarded (as of Apr 2026)', ['NSCR'], 14.5235, 121.0263, { status: 'Contract not yet awarded (as of Apr 2026)', sourceIds: ['mmsp-18', 'mmsp-8'] }),
      st('fti', 'FTI', 'Taguig', B, 'Underground', 'S-03b (NSCR package)', LFB, ['NSCR'], 14.5064, 121.0355, { started: ftiStarted, components: going('Diaphragm wall works started (reported Oct 24, 2025)', ['mmsp-15']) }),
      st('bicutan', 'Bicutan', 'Parañaque', B, null, 'S-03c (NSCR package)', 'PT Adhi Karya / PT PP', ['NSCR'], 14.4879, 121.0454, { sourceIds: ['mmsp-18', 'nscr-29'] }),
      st('naia-t3', 'NAIA Terminal 3', 'Pasay', C, 'Underground', 'CP109', 'Taisei / DMCI', ['NAIA Terminal 3'], 14.5207, 121.0148, { started: begun('Construction began with a groundbreaking ceremony at NAIA Terminal 3.', '2026-09-17', ['mmsp-3']), components: going('Groundbreaking Sep 2026', ['mmsp-3']), sourceIds: ['mmsp-18', 'mmsp-8'] }),
    ],
    alignments: [
      ['east-valenzuela', 'quirino-highway', 'tandang-sora', 'north-avenue', 'quezon-avenue', 'east-avenue', 'anonas', 'camp-aguinaldo', 'ortigas', 'shaw', 'kalayaan', 'bgc', 'lawton', 'senate-deped', 'fti', 'bicutan'].map(x => 'mmsp-' + x),
      ['mmsp-senate-deped', 'mmsp-naia-t3'],
    ],
  },
};
