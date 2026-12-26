// News feed settings. The links themselves are in news.json.
// Add links with `node news-tools.js add <file.json>` (see .claude/skills/railway-news).
module.exports = {
  // Order here is the order of the filter buttons on the page.
  categories: {
    progress: { label: 'Progress', rule: 'Reports a completion figure or a construction milestone, such as a station topped off, track laid, trains delivered or a test run.' },
    schedule: { label: 'Schedule', rule: 'Reports an opening target, a new date or a delay, with no completion figure or milestone.' },
    funding: { label: 'Funding and contracts', rule: 'Loans, budgets, contract awards, right-of-way payments. JICA and ADB loan news goes here.' },
    planning: { label: 'Plans and studies', rule: 'Feasibility studies, master plans, route and design decisions, NEDA or cabinet approvals, and other steps before a contract or construction.' },
    news: { label: 'Other news', rule: 'Anything else about the lines: statements, inspections with no figure, fares, operations, incidents.' },
  },
  // Only links from these sites are accepted. The key is the site address; subdomains count.
  publishers: {
    'inquirer.net': 'Philippine Daily Inquirer',
    'philstar.com': 'The Philippine Star',
    'gmanetwork.com': 'GMA News',
    'mb.com.ph': 'Manila Bulletin',
    'bworldonline.com': 'BusinessWorld',
    'businessmirror.com.ph': 'BusinessMirror',
    'tribune.net.ph': 'Daily Tribune',
    'rappler.com': 'Rappler',
    'abs-cbn.com': 'ABS-CBN News',
    'manilatimes.net': 'The Manila Times',
    'manilastandard.net': 'Manila Standard',
    'dzrh.com.ph': 'DZRH',
    'topgear.com.ph': 'Top Gear Philippines',
    'context.ph': 'Context.ph',
    'malaya.com.ph': 'Malaya Business Insight',
    // Official sources
    'pna.gov.ph': 'Philippine News Agency',
    'dotr.gov.ph': 'Department of Transportation',
    'pco.gov.ph': 'Presidential Communications Office',
    'rtvm.gov.ph': 'Presidential Communications Office (RTVM)',
    'ptvnews.ph': 'PTV',
    // PCO articles from the government news feed are linked as bettergov.ph/news/<id>.
    // news-tools.js accepts those links and checks them against the feed (see `feed`).
    'ppp.gov.ph': 'PPP Center',
    'jica.go.jp': 'JICA',
    'adb.org': 'Asian Development Bank',
    'lrmc.ph': 'Light Rail Manila Corporation',
    'smcinfrastructure.com.ph': 'SMC Infrastructure',
    'lrta.gov.ph': 'Light Rail Transit Authority',
    'pnr.gov.ph': 'Philippine National Railways',
    'officialgazette.gov.ph': 'Official Gazette',
    'neda.gov.ph': 'NEDA',
    'depdev.gov.ph': 'Department of Economy, Planning and Development',
    'emb-japan.go.jp': 'Embassy of Japan in the Philippines',
    // International and trade press
    'reuters.com': 'Reuters',
    'nikkei.com': 'Nikkei Asia',
    'railwaygazette.com': 'Railway Gazette International',
    'sunstar.com.ph': 'SunStar',
  },
  items: require('./news.json'),
};
