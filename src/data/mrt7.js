// MRT-7 data fragment. Researched 2026-12-15.
const W = ['mrt7-w1', 'mrt7-w4'];
const A = 'mrt7-first12', B = 'mrt7-last2';
// The only figure that covers stations is one the DOTr chief gave for the first 12 as a group.
// Work on Tala and San Jose del Monte is reported started, with no percent.
const last2 = { text: 'Construction of the Tala and San Jose stations is ongoing.', basis: 'station', asOf: '2026-07-23', asOfBasis: 'reported', sourceIds: ['mrt7-8'] };
const grp = { value: 87, approx: true, basis: 'group', asOf: '2026-05-31', asOfBasis: 'reported', sourceIds: ['mrt7-5'],
  note: 'The DOTr chief gave about 87% for the first 12 stations together.' };

function st(id, name, city, segmentId, structure, interchanges, lat, lng, extra) {
  return Object.assign({
    id: 'mrt7-' + id, name, city, segmentId, structure, packageId: null, contractor: null, interchanges,
    amenities: [], lat, lng, coordApprox: true, status: 'Under construction', sourceIds: W,
  }, extra || {});
}

// Landmarks near a station, named as the station's own Wikipedia article names them.
const near = (refId, ...places) => ({ landmarks: { places, sourceIds: [refId] } });

module.exports = {
  refs: {
    'mrt7-1': { claim: 'MRT-7 86.5% complete as of March 2026; 12 stations in Q2 2027; last two by 2028', source: 'Gulf News', date: '2026-08-04', type: 'News article', url: 'https://gulfnews.com/business/energy/manila-mrt-7-nears-finish-line-as-government-approves-changes-35-minute-commute-in-sight-instead-of-3-hrs-1.500630676' },
    'mrt7-5': { claim: 'About 87% for the first 12 stations and around 95% for seven of them, counting from Tandang Sora (DOTr chief); all 14 stations kept; Tala and San Jose del Monte in 2028', source: 'Daily Tribune', date: '2026-05-31', type: 'News article', url: 'https://tribune.net.ph/2026/05/31/dotr-debunks-sjdm-station-removal-from-mrt-7-says-full-route-to-be-finished-in-2028' },
    'mrt7-6': { claim: 'DOTr commits to 12 stations operating by Q2 2027; Tala and San Jose del Monte in 2028', source: 'GMA News', date: '2026-09-03', type: 'News article', url: 'https://www.gmanetwork.com/news/topstories/metro/1000982/dotr-commits-to-have-12-mrt-7-stations-operational-by-q2-2027/story/' },
    'mrt7-8': { claim: '12 of 14 stations by Q2 2027; Tala and San Jose completion targeted by 2028 due to right-of-way issues', source: 'DZRH', date: '2026-07-23', type: 'News article', url: 'https://www.dzrh.com.ph/post/12-mrt-7-stations-set-to-open-by-q2-in-2027-dotr' },
    'mrt7-12': { claim: 'Train test run on Commonwealth Avenue on Apr 27, 2026', source: 'Daily Tribune', date: '2026-04-28', type: 'News article', url: 'https://tribune.net.ph/amp/story/2026/04/28/mrt7-train-2' },
    'mrt7-13': { claim: 'Fleet of 36 trainsets (108 cars); 22 km; 14 stations', source: 'SMC Infrastructure', date: '', type: 'Official report', url: 'https://smcinfrastructure.com.ph/our-businesses/railways/mass-rail-transit-7-mrt7' },
    'mrt7-14': { claim: 'DOTr: MRT-7 is 89% complete', source: 'BusinessWorld', date: '2026-07-28', type: 'News article', url: 'https://bworldonline.com/economy/2026/07/28/766521/nscr-mrt-7-on-track-to-start-some-operations-by-2027-dotr/' },
    'mrt7-15': { claim: 'San Miguel: MRT-7 overall completion 84.42%, civil works and site development ongoing (Q2 2026 earnings call, Aug 17, 2026)', source: 'San Miguel Corporation earnings call transcript (StockAnalysis)', date: '2026-08-17', type: 'Official report', url: 'https://stockanalysis.com/quote/pse/SMC/transcripts/686853-q2-2026/' },
    'mrt7-16': { claim: 'Batasan station almost complete at a DOTr inspection; gates, ticket counters and platforms ready', source: 'Top Gear Philippines', date: '2025-06-13', type: 'News article', url: 'https://www.topgear.com.ph/news/motoring-news/mrt-7-to-open-by-2027-a6888-20250613' },
    'mrt7-17': { claim: 'Common Station 67.98% complete as of February 2026; MRT-7 85.44% as of February 2026', source: 'Philippine Daily Inquirer', date: '2026-04-11', type: 'News article', url: 'https://business.inquirer.net/584590/lrmc-set-to-take-over-common-station-project' },
    'mrt7-18': { claim: 'Common Station partial operations targeted for Q1 2028; full completion 2030', source: 'Manila Bulletin', date: '2026-07-30', type: 'News article', url: 'https://mb.com.ph/2026/07/30/after-years-of-delays-common-station-gets-new-partial-2028-opening-target' },
    'mrt7-19': { claim: 'Sacred Heart station still under construction on Jul 28, 2026 (photo report)', source: 'Daily Tribune', date: '2026-07-28', type: 'News article', url: 'https://tribune.net.ph/2026/07/28/mrt-7-sacred-heart-station' },
    'mrt7-20': { claim: 'DOTr: civil works for Tala and San Jose del Monte stations to start in 2026 and finish by Q4 2028', source: 'Daily Tribune', date: '2025-08-26', type: 'News article', url: 'https://tribune.net.ph/2025/08/25/final-mrt-7-stops-set' },
    'mrt7-21': { claim: 'San Miguel has completed 82.1% of MRT-7; rolling stock 89.91%, civil works 80.84%', source: 'The Philippine Star', date: '2026-03-06', type: 'News article', url: 'https://www.philstar.com/business/2026/03/06/2512268/mrt-7-pins-location-bus-terminal-link' },
    'mrt7-22': { claim: 'Sightings of MRT-7 trains on test runs; footage shared of trains running on Dec 21, 2026', source: 'Interaksyon', date: '2026-12-22', type: 'News article', url: 'https://interaksyon.philstar.com/politics-issues/2026/12/22/323858/mrt7-trains-test-run-long-delayed-opening/' },
    'mrt7-w1': { claim: 'MRT-7 station list, structure types, cities; 35 trainsets delivered as of Mar 4, 2025', source: 'Wikipedia: MRT Line 7 (Metro Manila)', date: '2026-12-11', type: 'Reference', url: 'https://en.wikipedia.org/wiki/MRT_Line_7_(Metro_Manila)' },
    'mrt7-w4': { claim: 'MRT-7 station map positions (individual station articles)', source: 'Wikipedia: station articles', date: '2026-12-15', type: 'Reference', url: 'https://en.wikipedia.org/wiki/List_of_Manila_LRT_and_MRT_stations' },
    'mrt7-w5': { claim: 'Batasan station: near the Sandiganbayan Centennial Building, the Commission on Audit Complex and the Batasan Pambansa Complex', source: 'Wikipedia: Batasan station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Batasan_station' },
    'mrt7-w6': { claim: 'Manggahan station: closest landmarks include the Commonwealth and Litex Public Markets and the Commonwealth Elementary and High School', source: 'Wikipedia: Manggahan station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Manggahan_station' },
    'mrt7-w7': { claim: 'Doña Carmen station: when completed, the station will be close to Doña Carmen Subdivision', source: 'Wikipedia: Doña Carmen station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Do%C3%B1a_Carmen_station' },
    'mrt7-w8': { claim: 'Regalado Avenue station: near the Fairview Center Mall, National College of Business and Arts and the Far Eastern University - Nicanor Reyes Medical Foundation', source: 'Wikipedia: Regalado Avenue station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Regalado_Avenue_station' },
    'mrt7-w9': { claim: 'Mindanao Avenue station: next to SM City Fairview, Fairview Terraces and Robinsons Novaliches', source: 'Wikipedia: Mindanao Avenue station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Mindanao_Avenue_station' },
    'mrt7-w10': { claim: 'Quirino station: adjacent landmarks include Trees Residences, School of Saint Anthony Quezon City and Our Lady of Fatima University Quezon City', source: 'Wikipedia: Quirino station (MRT)', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Quirino_station_(MRT)' },
    'mrt7-w11': { claim: 'Sacred Heart station: built adjacent to the MRT-7 Depot', source: 'Wikipedia: Sacred Heart station', date: '2026-12-22', type: 'Reference', url: 'https://en.wikipedia.org/wiki/Sacred_Heart_station' },
  },
  line: {
    id: 'mrt7', name: 'MRT Line 7', shortName: 'MRT-7',
    status: 'Under construction',
    summary: '22 km from North Avenue, Quezon City to San Jose del Monte, Bulacan. 14 stations. Not yet operating.',
    note: 'The Department of Transportation (DOTr) said the line was 89% complete in July 2026. In a radio interview reported on May 31, 2026, the DOTr chief said the first 12 stations were around 87% overall, and that seven of them, from Tandang Sora onward, were around 95%.',
    completion: { value: 89, asOf: '2026-07-28', asOfBasis: 'reported', sourceIds: ['mrt7-14'], note: 'DOTr: 89% (Jul 28, 2026).' },
    targetPartial: { text: 'Apr to Jun 2027, North Avenue to Sacred Heart (12 stations)', date: 'Apr to Jun 2027', note: 'North Avenue to Sacred Heart (12 stations)', sourceIds: ['mrt7-6', 'mrt7-8'] },
    targetFull: { text: '2028', date: '2028', sourceIds: ['mrt7-6', 'mrt7-8', 'mrt7-5'] },
    rollingStock: { status: '35 of 36 trainsets delivered', detail: 'As of Mar 4, 2025. A test run took place on Commonwealth Avenue on Apr 27, 2026. Interaksyon reported sightings of trains on test runs on Dec 22, 2026, with footage of trains running on Dec 21. The Philippine Star reported rolling stock progress at 89.91% in March 2026.', sourceIds: ['mrt7-w1', 'mrt7-13', 'mrt7-12', 'mrt7-22', 'mrt7-21'] },
    segments: [
      { id: A, name: 'North Avenue to Sacred Heart', note: '12 stations', status: 'Under construction', sourceIds: ['mrt7-5'],
        completion: { value: 87, approx: true, asOf: '2026-05-31', asOfBasis: 'reported', sourceIds: ['mrt7-5'] },
        targetOpening: { text: 'Apr to Jun 2027', sourceIds: ['mrt7-6', 'mrt7-8'] } },
      { id: B, name: 'Tala to San Jose del Monte', note: '2 stations. Delayed by right-of-way issues', status: 'Under construction', sourceIds: ['mrt7-8'],
        completion: { value: null, sourceIds: [] },
        targetOpening: { text: '2028', sourceIds: ['mrt7-8', 'mrt7-6'] } },
    ],
    stations: [
      st('north-avenue', 'North Avenue', 'Quezon City', A, 'Elevated', ['LRT-1', 'MRT-3', 'Metro Manila Subway (planned)'], 14.65583333, 121.02805556, { completion: grp, note: 'Connects to the Common Station, where the DOTr aims for partial operations by January to March 2028.', sourceIds: W.concat(['mrt7-18']) }),
      st('qmc', 'Quezon Memorial Circle', 'Quezon City', A, 'Below ground level (depressed)', [], 14.6523, 121.0475, { completion: grp }),
      st('university-avenue', 'University Avenue', 'Quezon City', A, 'Below ground level (depressed)', [], 14.65503, 121.05491, { completion: grp }),
      st('tandang-sora', 'Tandang Sora', 'Quezon City', A, 'Elevated', [], 14.66342, 121.06742, { completion: grp }),
      st('don-antonio', 'Don Antonio', 'Quezon City', A, 'Elevated', [], 14.67699, 121.08263, { completion: grp }),
      st('batasan', 'Batasan', 'Quezon City', A, 'Elevated', [], 14.68508, 121.08625, { completion: grp, status: 'Almost complete (Jun 2025)', note: 'At a DOTr inspection in June 2025 the gates, ticket counters and platforms were ready for use.', sourceIds: W.concat(['mrt7-16']), ...near('mrt7-w5', 'Sandiganbayan Centennial Building', 'Commission on Audit Complex', 'Batasan Pambansa Complex') }),
      st('manggahan', 'Manggahan', 'Quezon City', A, 'At grade', [], 14.6975, 121.08722222, { completion: grp, ...near('mrt7-w6', 'Commonwealth and Litex Public Markets', 'Commonwealth Elementary and High School') }),
      st('dona-carmen', 'Doña Carmen', 'Quezon City', A, 'Elevated', [], 14.7051, 121.07827, { completion: grp, ...near('mrt7-w7', 'Doña Carmen Subdivision') }),
      st('regalado', 'Regalado Avenue', 'Quezon City', A, 'Elevated', [], 14.70649, 121.06811, { completion: grp, ...near('mrt7-w8', 'Fairview Center Mall', 'National College of Business and Arts', 'Far Eastern University - Nicanor Reyes Medical Foundation') }),
      st('mindanao-avenue', 'Mindanao Avenue', 'Quezon City', A, 'Elevated', [], 14.73278, 121.06111, { completion: grp, ...near('mrt7-w9', 'SM City Fairview', 'Fairview Terraces', 'Robinsons Novaliches') }),
      st('quirino', 'Quirino', 'Quezon City', A, 'Elevated', [], 14.73546, 121.06692, { completion: grp, ...near('mrt7-w10', 'Trees Residences', 'School of Saint Anthony Quezon City', 'Our Lady of Fatima University Quezon City') }),
      st('sacred-heart', 'Sacred Heart', 'Caloocan', A, 'Elevated', [], 14.75388889, 121.08502778, { completion: grp, note: 'Temporary end of the line until Tala and San Jose del Monte open. Still under construction on Jul 28, 2026.', sourceIds: W.concat(['mrt7-19']), ...near('mrt7-w11', 'MRT-7 Depot') }),
      st('tala', 'Tala', 'Caloocan', B, 'Elevated', ['Tala Intermodal Transportation Terminal'], null, null, { started: last2, note: 'The DOTr said in August 2025 that civil works would start in 2026 and finish by October to December 2028.', sourceIds: ['mrt7-w1', 'mrt7-8', 'mrt7-20'] }),
      st('sjdm', 'San Jose del Monte', 'San Jose del Monte, Bulacan', B, 'Elevated', [], null, null, { started: last2, status: 'Under construction', note: 'The DOTr said in August 2025 that civil works would start in 2026 and finish by October to December 2028.', sourceIds: ['mrt7-w1', 'mrt7-8', 'mrt7-20'] }),
    ],
  },
};
