# Philippine Railway Progress Tracker: handoff

Moved here on 2026-12-20 from a scratch folder in another repo.

## What it is

A public tracker of Philippine railway construction, modelled on bettergov.ph. The goal is a site any Filipino can use. It is a static site built with Astro (moved from a single page on 2026-12-21): every page is made ahead of time, with small browser scripts for the map, the station panel and the filters. Leaflet 1.9.4 from cdnjs, OpenStreetMap tiles, Figtree font.

- Landing dashboard: no cards. Each line is a strip map with every station named, then its segments and opening targets. On phones the names hide and each segment gets its own row of dots. Every station dot uses one green scale: the fuller the dot, the higher the percent a source gives; the lightest green with no percent means a source says work has started; a grey dashed dot means no source gives a number; an outer ring means the figure is shared by a group or package. Buttons and links are dark ink.
- Line pages (`/nscr/`, `/mmsp/`, `/mrt7/`, `/lrt1-cavite/`): map, station list, station panel.
- Station pages (`/nscr/balagtas/` and so on): one per station. The address is the station id without its line prefix. The station panel on a line page loads its content from the station page, so the two never differ. `/nscr/#balagtas` opens the line page with that panel open.
- `/news/` (`?line=nscr` picks a line) and `/sources/` (`?ids=a,b` shows only those).
- Old addresses such as `/#nscr` and `/#news/nscr` redirect to the new pages.
- 4 lines, 76 stations, 52 sources.

## Files

- `src/pages/`: `index.astro` (dashboard), `[line]/index.astro`, `[line]/[station].astro`, `news.astro`, `sources.astro`, `404.astro`.
- `src/layouts/Base.astro`: the page frame. `src/components/StationDetail.astro`: everything shown about one station. `src/scripts/drawer.js`: the slide-in panels. `src/styles/site.css`: all styles.
- `src/lib/format.js`: how figures are worded and coloured. `src/lib/photos.js`: finds photo files. `src/lib/data.js`: hands the data to the pages.
- `src/data/nscr.js`, `mmsp.js`, `mrt7.js`, `lrt1.js`: one file per line, each exporting `{ refs, line }`.
- `src/data/index.js`: puts the data together and checks it. It fails if a figure cites a source id that does not exist. `npm run check` runs it alone.
- `npm run build` writes the site to `dist`. `npm run dev` runs it with live reload; restart it after editing a data file.
- `src/data/news.json`: links for the news page (`/news/`), added by the `railway-news` skill. `src/data/news.js` holds the categories and the list of approved sites.
- `news-tools.js`: `node news-tools.js add <file.json>` checks and adds links; `urls` and `publishers` list what is known.
- `.claude/skills/railway-news/SKILL.md`: the news run. Type `/railway-news`.
- `.claude/skills/fact-check/SKILL.md`, `factcheck-tools.js`, `src/data/factcheck.json`, `.githooks/pre-commit`: the fact check (see below).
- `.claude/launch.json`: local preview of the built `dist` folder on port 5198. Run `npm run build` first.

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
- `add` also saves a small copy (`<station>-small.jpg`, 250 px). The old single page used it in the station list; the site build now makes its own. `node photo-tools.js thumbs` makes any that are missing.
- Where photos show: the station panel (full photo and credit), the station page, the station list (a small version, credit is in the panel it opens) and the dashboard (one photo per line with its credit, chosen in `lead{}` in `photos.js`; the build rejects an old-station photo or a render there).
- `node photo-tools.js search [line]` looks across all of Commons by station name plus line name. Commons often answers a search with a "too busy" error, so the run is slow. It saves after each station and resumes. On 2026-12-21 it was faster to read the category tree under `Category:North–South Commuter Railway` by hand, which gave Calumpit, Angeles and San Fernando.
- Picked on 2026-12-20 and 21: 52 of 76 stations. 20 NSCR photos show the old PNR station on the site and carry `"shows": "old-station"`, which the page labels. Replace them as photos of the new stations appear. As of 2026-12-21 Commons has no station construction photos for Valenzuela to Calamba, only viaduct shots that do not show a station.
- No photo: most subway stations (no Wikipedia article or Commons category yet), New Clark City, Clark International Airport, Senate-DepEd, Cabuyao, Banlic, San Jose del Monte, Las Piñas, Talaba, Niog.
- Dates are when the photo was taken, as Commons records it. Some give only a year.
- The Philippines has no freedom of panorama, and Commons sometimes deletes photos of recent buildings for that reason. Our copies stay, but check a photo's Commons page still exists before relying on its licence.
- The site build reads the 960 px files and makes the smaller and WebP copies itself, so the pages no longer use the `-small.jpg` copies. `photo-tools.js` still makes them and its check still expects them, so keep the files until that step is removed from the tool.

## News page

- The page shows the links in `news.json` plus every article the tracker cites (all but Wikipedia).
- Categories: `progress`, `schedule`, `funding`, `planning`, `news`. A `progress` link must carry the exact sentence in `quote`.
- A cited article gets its category from how the tracker uses it: behind a completion figure it is `progress`, behind only an opening target it is `schedule`, otherwise `news`. It shows the tracker's claim text, not a headline.
- `node news-tools.js add` opens every link and adds it only if the page opens, shows the headline, gives the same date and, for `progress`, contains the quote word for word. `recheck` does the same for every link already listed.
- Backfilled on 2026-12-20: 396 links from 2000 to 2026. Inquirer, PNA, DOTr, PCO, NEDA, DEPDev, PPP Center, Official Gazette, the Embassy of Japan and BusinessMirror block automated reading, so none of their articles are listed. PDF reports cannot be checked either.
- `"unchecked": true` marks a link the check could not confirm. The page shows it with a "Not checked" mark and a "Checked links only" filter hides it. Its `title` is our description, not the headline. Its date may be a year, a month or empty. It needs no summary or quote. 116 were added on 2026-12-20: 103 articles from blocking sites and 13 PDF reports. The 43 cited references also show as not checked.
- Do not use the Internet Archive or similar to get around a site's block.
- The news run never changes a figure. It reports new figures for review.
- PCO releases come in through the government news feed (`ws.e.gov.ph/pub/news`, the one bettergov.ph shows), which is open even though pco.gov.ph is not. `node news-tools.js feed <since>` lists railway articles, `article <id>` prints one. They are linked as `https://bettergov.ph/news/<id>` and checked against the feed. The feed has no search, so a long backfill is slow (about 5 minutes for 5 months).

## Fact check

- `.claude/skills/fact-check/SKILL.md` is the check. Type `/fact-check`. `factcheck-tools.js` lists the claims, reads source pages and writes verdicts to `src/data/factcheck.json`.
- Verdicts: `verified`, `speculation`, `unverified-source`, shown to people as **Confirmed**, **Our reading** and **Unconfirmed** (`LABELS` and `REASONS` in `factcheck-tools.js`). `record` opens each source again and refuses `verified` unless the quote is on the page and the site is on the publishers list in `src/data/news.js`. PDFs with a text layer are read with `pdftotext` (poppler).
- `.githooks/pre-commit` stops a commit that adds or changes a claim without a verdict. `npm run hooks` turns it on (done in this copy on 2026-12-21).
- First full run done on 2026-12-21: 557 Confirmed, 43 Our reading, 212 Unconfirmed (116 of them news links already marked unchecked). No headline figure on the site is Unconfirmed. `FACTCHECK-REPORT.md` lists every Our reading and Unconfirmed claim with its reason. The verdicts do not show on the site yet.
- Wikipedia, context.ph, tunnellingjournal.com, gulfnews.com, stockanalysis.com and newswav.com are cited but are not on the publishers list, so their claims can only be tagged Unconfirmed until the owner adds the site. Better: cite the original page Wikipedia cites.
- Map positions are not checked.

## Published copies

- The private Claude artifact copy of the tracker was deleted on 2026-12-21. The site is now many pages, so there is no single-file copy.
- Five-look picker from the design round (private, can be deleted): https://claude.ai/artifact/U8ir8JKNJGhGFmpuCnpeB8

## Known gaps

- Never tested on a real phone, only at phone width in a desktop browser. On touch screens the first tap on a strip stop names it and the second opens it.
- The subway view and the dark theme were not re-checked after the last styling changes.
- No MRT-7 station has its own figure. The first 12 share one group figure (about 87%).
- Station positions come from Wikipedia and are approximate. Six stations have none.
- Route lines are straight between stations.
- dotr.gov.ph and ppp.gov.ph block automated reading, so official figures come through news reports.
- Segment rows on the dashboard look tappable but are not.

## Publishing

Hosting is set up on Cloudflare Workers. The build command in the Cloudflare dashboard must be `npm run build` (it was `node build.js dist`). `wrangler.jsonc` and the README give the settings. These steps are still open:

1. Swap the OpenStreetMap tile URL (`TILE_URL` in `src/pages/[line]/index.astro`) for a provider with a free tier such as MapTiler, Stadia or Carto. OSM's own server is not for heavy public traffic.
2. Link-preview tags are in place. Set `SITE_URL` in the Cloudflare build settings so they carry full addresses and each station's photo.
3. Add a "Report a wrong figure" link.
4. Check the page on a phone.
5. Owner adds a custom domain.
