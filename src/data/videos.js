// The videos the site links to, and the YouTube channels they may come from. The videos are in
// videos.json. The site only links to YouTube: it shows no player and no YouTube picture.
//
// videos.json   newest first: { id (the YouTube id), title (as published), channel (its @handle),
//               date (published, Philippine time), seconds, topic, lines[], stations[] (a station
//               is listed only when the video page names it), caption (ours, in English, and only
//               what the video page says) }
//
// Before adding a video: its title or description must name the stations and back the caption.
// The owner decided (22 December 2026) that nobody has to watch it first. Then give it a
// fact-check verdict, which opens the YouTube page.
const items = require('./videos.json');

const topics = {
  station: 'Stations',
  line: 'Whole lines',
  tunnelling: 'Tunnels and boring machines',
  built: 'How things are built',
  trains: 'Trains',
};

// Channels the owner has cleared. Any other channel stops the build.
//   approved      an outlet, agency or contractor we trust. Its videos can be Confirmed.
//   maker         a machine or foundation company, for how things work only. Never tied to a line.
//   independent   may be shown, never confirms anything. Its videos are always Unconfirmed.
const channels = {
  '@abscbnnews': { name: 'ABS-CBN News', kind: 'approved' },
  '@ANCAlerts': { name: 'ANC 24/7', kind: 'approved' },
  '@asccomph': { name: 'Arsocia Construction', kind: 'approved' },
  '@AsianDevelopmentBank': { name: 'Asian Development Bank', kind: 'approved' },
  '@dailytribuneph': { name: 'Daily Tribune', kind: 'approved' },
  '@DZRHTV': { name: 'DZRH News Television', kind: 'approved' },
  '@DMConsunji': { name: 'DMCI', kind: 'approved' },
  '@DOTrPH': { name: 'Department of Transportation', kind: 'approved' },
  '@gmanews': { name: 'GMA News', kind: 'approved' },
  '@hyundaienc': { name: 'Hyundai E&C', kind: 'approved' },
  '@inquirerdotnet': { name: 'INQUIRER.net', kind: 'approved' },
  '@JICAChannel02': { name: 'JICA', kind: 'approved' },
  '@ManilaBulletin1900': { name: 'Manila Bulletin', kind: 'approved' },
  '@officialLRT1': { name: 'Light Rail Manila Corporation (LRT-1)', kind: 'approved' },
  '@officialsanmiguelcorp': { name: 'San Miguel Corporation', kind: 'approved' },
  '@ptvph': { name: 'PTV', kind: 'approved' },
  '@RTVMalacanang': { name: 'Presidential Communications Office (RTVM)', kind: 'approved' },
  '@TheManilaTimes': { name: 'The Manila Times', kind: 'approved' },
  '@HerrenknechtAG': { name: 'Herrenknecht', kind: 'maker' },
  '@KellerGroup': { name: 'Keller Group', kind: 'maker' },
  '@UNTVNewsandRescue': { name: 'UNTV News and Rescue', kind: 'independent' },
  '@etreni': { name: 'etreni', kind: 'independent' },
  '@adt5287': { name: 'ADT 52', kind: 'independent' },
  '@TrainPlaneA35K': { name: 'Alpha Three Five Kilo.', kind: 'independent' },
  '@natetheadventurer': { name: 'Nate The Adventurer', kind: 'independent' },
  '@Skywalktv': { name: 'SkywalkTv', kind: 'independent' },
  '@rexdronietv': { name: 'rexDronieTV', kind: 'independent' },
  '@kasikapchannel': { name: 'Kasikap Channel', kind: 'independent' },
  '@froilandoes4198': { name: 'FROILAN DOES', kind: 'independent' },
  '@KuyaRonUpdates': { name: 'KuyaronTV Updates', kind: 'independent' },
  '@smrtc651productions': { name: '223_224 productions', kind: 'independent' },
  '@biocyber4544': { name: 'Bio Cyber', kind: 'independent' },
  '@alexberuelavlog20': { name: 'Alex B vlog', kind: 'independent' },
  '@camshotnieds': { name: 'Camshot ni Eds', kind: 'independent' },
  '@johnnykhooo1922': { name: 'Johnny Khooo', kind: 'independent' },
  '@gimbalshock': { name: 'HoverFrames', kind: 'independent' },
  '@newkenjikun07': { name: 'Brian Angelo Sim Young', kind: 'independent' },
  '@NebAndro': { name: 'Neb Andro', kind: 'independent' },
  '@mxtv746': { name: 'Mxtv', kind: 'independent' },
  '@thechubbyfeet1284': { name: 'TheChubbyFeet', kind: 'independent' },
  '@KuyasenVlog': { name: 'Kuyasen Vlog', kind: 'independent' },
  '@RenzTVTravelandEvents': { name: 'RenzTV', kind: 'independent' },
  '@Ejvlogs96': { name: 'EJVLOGS', kind: 'independent' },
  '@SoloFlight-2three': { name: 'Solo Flight', kind: 'independent' },
  '@Dronevisiontv1': { name: 'Drone vision Tv', kind: 'independent' },
  '@rommeljuanillo': { name: 'rommel juanillo', kind: 'independent' },
  '@lakadkalye': { name: 'Lakad Kalye', kind: 'independent' },
  '@lightsonyou101': { name: 'Lights On You', kind: 'independent' },
  '@stockfootagelol': { name: 'Oakley Oakleigh (Stock Footages)', kind: 'independent' },
  '@djvirtualwalktour': { name: 'DJ Virtual Walk Tour', kind: 'independent' },
  '@nanajaneandhayley': { name: 'Nana Jane & Hayley', kind: 'independent' },
  '@JayrDoriaTV': { name: 'Jayr Doria TV', kind: 'independent' },
  '@InformedPinasOfficial': { name: 'Informed Pinas', kind: 'independent' },
  '@InfinitriCreatives': { name: 'Infinitri Creatives', kind: 'independent' },
  '@theviewupthere3039': { name: 'The View Up There', kind: 'independent' },
  '@andyrafchannel': { name: 'ANDY RAF CHANNEL', kind: 'independent' },
  '@AllenC404': { name: 'Allen Curacho', kind: 'independent' },
  '@DepartmentofFinancePH': { name: 'Department of Finance', kind: 'independent' },
  '@AngLitratistaNgDaangBakal': { name: 'Ang Litratista ng Daang-Bakal', kind: 'independent' },
};

const videoUrl = id => 'https://www.youtube.com/watch?v=' + id;

// Returns a list of problems. An empty list means the videos are sound.
function check(lines) {
  const errs = [], seen = new Set(), byLine = Object.fromEntries(lines.map(l => [l.id, l.stations.map(s => s.id)]));
  items.forEach((v, i) => {
    const bad = m => errs.push('Video ' + (v.id || 'number ' + (i + 1)) + ': ' + m), c = channels[v.channel];
    if (!/^[\w-]{11}$/.test(v.id || '') || seen.has(v.id)) bad('YouTube id is missing, wrong or used twice');
    seen.add(v.id);
    if (!v.title || !v.caption) bad('needs a title and a caption');
    if (/[\u2013\u2014]/.test(v.caption)) bad('caption has an en or em dash');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v.date || '') || !(v.seconds > 0)) bad('needs a date and a length in seconds');
    if (!topics[v.topic]) bad('unknown topic ' + v.topic);
    if (!c) bad('channel is not on the list in videos.js: ' + v.channel);
    if (!Array.isArray(v.lines) || !Array.isArray(v.stations)) return bad('needs lines and stations (lists, may be empty)');
    v.lines.filter(l => !byLine[l]).forEach(l => bad('unknown line ' + l));
    v.stations.filter(s => !v.lines.some(l => (byLine[l] || []).includes(s))).forEach(s => bad('station is not on the lines it names: ' + s));
    if (v.topic === 'station' && !v.stations.length) bad('a station video needs a station');
    if (c && c.kind === 'maker' ? v.lines.length : !v.lines.length) bad('a maker video names no line, and every other video names at least one');
    if (i && items[i - 1].date < v.date) bad('videos must be newest first');
  });
  return errs;
}

module.exports = { items, topics, channels, videoUrl, check };
