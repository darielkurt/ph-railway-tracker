// Station photos. Researched 2026-12-20.
//
// RULE: a photo is shown only if it has a file, an author, a licence, a date and a link to
// where it came from. A station with none shows no photo. Never use a stock image,
// a generated image or a photo whose licence does not allow reuse.
//
// photos{}  kept in photos.json and written by `node photo-tools.js add`.
//           station id -> list, best photo first:
//   { file       path under photos/, e.g. "lrt1/pitx/platform.jpg"
//     caption    what the photo shows, in plain words
//     takenOn    "YYYY-MM-DD" | "YYYY-MM" | "YYYY", the day it was taken, not uploaded
//     author     who took it, as the source credits them
//     licence    short name, e.g. "CC BY-SA 4.0"
//     licenceUrl link to the licence text (leave out for public domain)
//     sourceUrl  the page the photo came from
//     kind       "photo" | "render" (an artist's impression, labelled as such on the page)
//     shows      "old-station" when the photo is of an earlier station on the same site,
//                such as the old PNR stop an NSCR station replaces (optional)
//     thumb      a small copy for the station list, written by the tool (optional)
//     notStation true when the photo is of something near the station, such as a flyover or a
//                depot. The caption says so. The line page leaves it out of its photos (optional) }
//
// lead{}    line id -> the station whose photo stands for the line on the home page.
//           Picked by hand: a recent photo that shows the new works, never an old station.
//
// header{}  line id -> the stations whose photos show in the line's header on the home page,
//           in order (optional). The first is the large photo; up to three more show small.
//           Pick a set that spreads along the route and lead with the most recent photo.
//           A listed station with no photo that can be shown with its credit is skipped.
//           A line with no list shows its lead station, then the next stations with a photo.
//
// wiki{}    station id -> its English Wikipedia article. `node photo-tools.js find` starts
//           from here. Some articles cover an older station on the same site; the finder
//           gives each photo's date so the two are not mixed up.
module.exports = {
  photos: require('./photos.json'),
  lead: { 'nscr': 'nscr-malolos', 'mmsp': 'mmsp-anonas', 'mrt7': 'mrt7-tandang-sora', 'lrt1-cavite': 'lrt1-pitx' },
  header: {
    'nscr': ['nscr-malolos', 'nscr-apalit', 'nscr-bocaue', 'nscr-meycauayan'],
    'mmsp': ['mmsp-anonas', 'mmsp-north-avenue', 'mmsp-quezon-avenue', 'mmsp-shaw'],
    'mrt7': ['mrt7-tandang-sora', 'mrt7-north-avenue', 'mrt7-batasan', 'mrt7-tala'],
    'lrt1-cavite': ['lrt1-pitx', 'lrt1-redemptorist', 'lrt1-dr-santos', 'lrt1-zapote'],
  },
  wiki: {
    'nscr-new-clark-city': 'New Clark City station',
    'nscr-clark-airport': 'Clark International Airport station',
    'nscr-clark': 'Clark station',
    'nscr-angeles': 'Angeles station',
    'nscr-san-fernando': 'San Fernando station (Pampanga)',
    'nscr-apalit': 'Apalit station',
    'nscr-calumpit': 'Calumpit station',
    'nscr-malolos': 'Malolos station',
    'nscr-guiguinto': 'Guiguinto station',
    'nscr-balagtas': 'Balagtas station',
    'nscr-bocaue': 'Bocaue station',
    'nscr-marilao': 'Marilao station',
    'nscr-meycauayan': 'Meycauayan station',
    'nscr-valenzuela': 'Valenzuela station',
    'nscr-caloocan': 'Caloocan station',
    'nscr-solis': 'Solis station',
    'nscr-tutuban': 'Tutuban station',
    'nscr-blumentritt': 'Blumentritt station (PNR)',
    'nscr-espana': 'España station',
    'nscr-santa-mesa': 'Santa Mesa station',
    'nscr-paco': 'Paco station',
    'nscr-buendia': 'Buendia station (PNR)',
    'nscr-edsa': 'EDSA station (PNR)',
    'nscr-senate-deped': 'Senate–DepEd station',
    'nscr-fti': 'FTI station',
    'nscr-bicutan': 'Bicutan station',
    'nscr-sucat': 'Sucat station',
    'nscr-alabang': 'Alabang station',
    'nscr-muntinlupa': 'Muntinlupa station',
    'nscr-san-pedro': 'San Pedro station',
    'nscr-pacita': 'Pacita Main Gate station',
    'nscr-binan': 'Biñan station',
    'nscr-santa-rosa': 'Santa Rosa station (PNR)',
    'nscr-cabuyao': 'Cabuyao station',
    'nscr-banlic': 'Banlic station',
    'nscr-calamba': 'Calamba station',

    'mmsp-east-valenzuela': 'East Valenzuela station',
    'mmsp-quirino-highway': 'Quirino Highway station',
    'mmsp-tandang-sora': 'Tandang Sora station (Metro Manila Subway)',
    'mmsp-north-avenue': 'North Avenue station (Metro Manila Subway)',
    'mmsp-quezon-avenue': 'Quezon Avenue station (Metro Manila Subway)',
    'mmsp-east-avenue': 'East Avenue station (Metro Manila Subway)',
    'mmsp-anonas': 'Anonas station (Metro Manila Subway)',
    'mmsp-camp-aguinaldo': 'Camp Aguinaldo station',
    'mmsp-ortigas': 'Ortigas station (Metro Manila Subway)',
    'mmsp-shaw': 'Shaw Boulevard station (Metro Manila Subway)',
    'mmsp-kalayaan': 'Kalayaan Avenue station',
    'mmsp-bgc': 'Bonifacio Global City station',
    'mmsp-lawton': 'Lawton station',
    'mmsp-senate-deped': 'Senate–DepEd station',
    'mmsp-fti': 'FTI station',
    'mmsp-bicutan': 'Bicutan station',
    'mmsp-naia-t3': 'NAIA Terminal 3 station',

    'mrt7-north-avenue': 'North Triangle Common Station',
    'mrt7-qmc': 'Quezon Memorial Circle station',
    'mrt7-university-avenue': 'University Avenue station',
    'mrt7-tandang-sora': 'Tandang Sora station',
    'mrt7-don-antonio': 'Don Antonio station',
    'mrt7-batasan': 'Batasan station',
    'mrt7-manggahan': 'Manggahan station',
    'mrt7-dona-carmen': 'Doña Carmen station',
    'mrt7-regalado': 'Regalado Avenue station',
    'mrt7-mindanao-avenue': 'Mindanao Avenue station',
    'mrt7-quirino': 'Quirino station (MRT)',
    'mrt7-sacred-heart': 'Sacred Heart station',
    'mrt7-tala': 'Tala station',
    'mrt7-sjdm': 'San Jose del Monte station',

    'lrt1-redemptorist': 'Redemptorist–Aseana station',
    'lrt1-mia-road': 'MIA Road station',
    'lrt1-pitx': 'PITX station',
    'lrt1-ninoy-aquino': 'Ninoy Aquino Avenue station',
    'lrt1-dr-santos': 'Dr. Santos station',
    'lrt1-las-pinas': 'Las Piñas station',
    'lrt1-zapote': 'Zapote station',
    'lrt1-talaba': 'Talaba station',
    'lrt1-niog': 'Niog station',
  },
};
