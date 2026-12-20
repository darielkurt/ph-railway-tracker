# Philippine Railway Progress Tracker: handoff

Moved here on 2026-12-20 from a scratch folder in another repo. Nothing is committed yet.

## What it is

A public tracker of Philippine railway construction, modelled on bettergov.ph. The goal is a site any Filipino can use. It is one static page: vanilla JS, Leaflet 1.9.4 from cdnjs, OpenStreetMap tiles, Figtree font.

- Landing dashboard: no cards. Each line is a strip map with every station named (names hide on phones, where each section gets its own row of dots), then its sections and opening targets. Blue means only the 50 to 89% band; buttons and links are dark ink.
- Line view (`#nscr`, `#mmsp`, `#mrt7`, `#lrt1-cavite`): map, station list, station panel, sources drawer.
- 4 lines, 76 stations, 52 sources.

## Files

- `src/app.html`: the page template and all UI code. The data is injected at `/*__RAILWAY_DATA__*/`.
- `src/data/nscr.js`, `mmsp.js`, `mrt7.js`, `lrt1.js`: one file per line, each exporting `{ refs, line }`.
- `build.js`: run `node build.js`. It merges the data into `index.html` and fails if a figure cites a source id that does not exist.
- `index.html`: the built page. Do not edit by hand.
- `src/data/news.json`: links for the news page (`#news`), added by the `railway-news` skill. `src/data/news.js` holds the categories and the list of approved sites.
- `news-tools.js`: `node news-tools.js add <file.json>` checks and adds links; `urls` and `publishers` list what is known.
- `.claude/skills/railway-news/SKILL.md`: the news run. Type `/railway-news`.
- `.claude/launch.json`: local preview on port 5197.

## Rules the data must follow

- Never guess or estimate a number. A figure shows only if it has a value and a source that exists in `references`. Everything else reads "Unreported" (or "Exact % Unreported" for a component known to be under way).
- When sources disagree, keep both: use `range: [low, high]` and say who said what in `note`.
- `basis` says what a figure covers: `station`, `group`, `package` or `phase`. Group and package figures draw as rings, not solid dots.
- `asOfBasis: 'reported'` means the date is when it was reported, not an as-of date.
- Read the exact sentence on the source page before adding a figure. Research agents summarise, and their quotes have been wrong or partial before.
- Copy style: plain words, sentence case, no em or en dashes, no dot separators.

## Station photos

- Photos come from Wikimedia Commons only. Files sit in `photos/<line>/<station>.jpg` (960 px wide); their caption, date, author, licence and source are in `src/data/photos.json`. `src/data/photos.js` holds the rules and the station-to-Wikipedia list.
- A photo shows only with an author, a licence, a date and a source link. The build fails if one is missing or the file is not there. No stock or generated images. A station with none reads "No photo yet".
- `node photo-tools.js find [line]` lists reusable Commons photos per station into `photos/candidates.json` and `photos/review.html` (neither is committed). It takes about 30 minutes because Wikimedia limits requests; a stopped run resumes.
- `node photo-tools.js add <picks.json>` downloads the picked photos and writes `photos.json`. It reads licence, author and date from Commons itself.
- `add` also saves a small copy (`<station>-small.jpg`, 250 px) for the station list. `node photo-tools.js thumbs` makes any that are missing.
- Where photos show: the station panel (full photo and credit), the station list (small copy, credit is in the panel it opens) and the dashboard (one photo per line with its credit, chosen in `lead{}` in `photos.js`; the build rejects an old-station photo or a render there).
- `node photo-tools.js search [line]` looks across all of Commons by station name plus line name. Commons limits search hard ("too busy" errors), so it is slow; it saves after each station and resumes. On 2026-12-21 it was faster to read the category tree under `Category:North–South Commuter Railway` by hand, which gave Calumpit, Angeles and San Fernando.
- Picked on 2026-12-20 and 21: 52 of 76 stations. 20 NSCR photos show the old PNR station on the site and carry `"shows": "old-station"`, which the page labels. Replace them as photos of the new stations appear. As of 2026-12-21 Commons has no station construction photos for Valenzuela to Calamba, only viaduct shots that do not show a station.
- No photo: most subway stations (no Wikipedia article or Commons category yet), New Clark City, Clark International Airport, Senate-DepEd, Cabuyao, Banlic, San Jose del Monte, Las Piñas, Talaba, Niog.
- Dates are when the photo was taken, as Commons records it. Some give only a year.
- The Philippines has no freedom of panorama, and Commons sometimes deletes photos of recent buildings for that reason. Our copies stay, but check a photo's Commons page still exists before relying on its licence.
- Photos are separate files. A single-file copy of the page (the Claude artifact) cannot load them and falls back to "No photo yet".

## News page

- The page shows the links in `news.json` plus every article the tracker cites (all but Wikipedia).
- Categories: `progress`, `schedule`, `funding`, `planning`, `news`. A `progress` link must carry the exact sentence in `quote`.
- A cited article gets its category from how the tracker uses it: behind a completion figure it is `progress`, behind only an opening target it is `schedule`, otherwise `news`. It shows the tracker's claim text, not a headline.
- `node news-tools.js add` opens every link and adds it only if the page opens, shows the headline, gives the same date and, for `progress`, contains the quote word for word. `recheck` does the same for every link already listed.
- Backfilled on 2026-12-20: 396 links from 2000 to 2026. Inquirer, PNA, DOTr, PCO, NEDA, DEPDev, PPP Center, Official Gazette, the Embassy of Japan and BusinessMirror block automated reading, so none of their articles are listed. PDF reports cannot be checked either.
- `"unchecked": true` marks a link the check could not confirm. The page shows it with a "Not checked" mark and a "Checked links only" filter hides it. Its `title` is our description, not the headline; its date may be a year, a month or empty; it needs no summary or quote. 116 were added on 2026-12-20 (103 articles from blocking sites, 13 PDF reports). The 43 cited references also show as not checked.
- Do not use the Internet Archive or similar to get around a site's block.
- The news run never changes a figure. It reports new figures for review.
- PCO releases come in through the government news feed (`ws.e.gov.ph/pub/news`, the one bettergov.ph shows), which is open even though pco.gov.ph is not. `node news-tools.js feed <since>` lists railway articles, `article <id>` prints one. They are linked as `https://bettergov.ph/news/<id>` and checked against the feed. The feed has no search, so a long backfill is slow (about 5 minutes for 5 months).

## Published copies

- Tracker (private Claude artifact): https://claude.ai/artifact/UrqgMvQCLUdrcFBGCWKQdu , slug `e19c3015-2bd6-450d-98b2-7df4af92ecd8`, last version `1797777893-0c91`. Street-map tiles do not load inside an artifact; the route still draws.
- Five-look picker from the design round (private, can be deleted): https://claude.ai/artifact/U8ir8JKNJGhGFmpuCnpeB8

## Known gaps

- Never tested on a real phone, only at phone width in a desktop browser. On touch screens the first tap on a strip stop names it and the second opens it.
- The subway view and the dark theme were not re-checked after the last styling changes.
- No MRT-7 station has its own figure. The first 12 share one group figure (about 87%).
- Station positions come from Wikipedia and are approximate. Six stations have none.
- Route lines are straight between stations.
- dotr.gov.ph and ppp.gov.ph block automated reading, so official figures come through news reports.
- Segment rows on the dashboard look tappable but are not.

## To publish (plan agreed, nothing done yet)

Host on Cloudflare Pages from its own GitHub repo, with a custom domain.

1. Swap the OpenStreetMap tile URL (`TILE_URL` in `src/app.html`) for a provider with a free tier such as MapTiler, Stadia or Carto. OSM's own server is not for heavy public traffic.
2. Add link-preview tags (title, description, image) for Facebook and Messenger.
3. Add a "Report a wrong figure" link.
4. Check the page on a phone.
5. Owner creates the GitHub repo, the Cloudflare Pages project (no build command, output folder `/`) and the domain.
