# Philippine Railway Progress Tracker

This repository holds the source code and data for the Philippine Railway Progress Tracker, a public site that shows how far along the country's big railway projects are. It covers 4 lines and 76 stations, and every figure links to where it came from.

## About this project

Railway updates in the Philippines are spread across agency reports, press releases and news articles, and the numbers often disagree. This tracker puts them in one place so any Filipino can see what is built, what is open and what is still planned.

Our goals:

- **Plain and easy to use**: plain words, works without an account, and every line and station has its own page to share
- **Sourced figures only**: a number shows only if a source backs it. Everything else reads "Unreported"
- **Honest about disagreement**: when sources differ, the page shows the range and says who said what
- **Easy to check**: every figure opens the article or report behind it
- **Open**: the code and the data are in this repository for anyone to read, correct or reuse

## Origins and attribution

The idea and the approach are modelled on [BetterGov.ph](https://bettergov.ph), the volunteer-run portal for Philippine government information. This project is not part of BetterGov.ph. Government press releases on the news page link to BetterGov.ph's copy of the government news feed.

The map uses [Leaflet](https://leafletjs.com) and [OpenStreetMap](https://www.openstreetmap.org/copyright) tiles. Station positions come from Wikipedia and are approximate.

## Lines covered

| Line | Page |
| --- | --- |
| North-South Commuter Railway (NSCR) | `/nscr/` |
| Metro Manila Subway (MMSP) | `/mmsp/` |
| MRT-7 | `/mrt7/` |
| LRT-1 Cavite Extension | `/lrt1-cavite/` |

Each station has its own page under its line, for example `/nscr/balagtas/`.

## Features

- **Dashboard**: one strip map per line with status, completion, every station, segments and opening targets
- **Line pages**: a map, a station list and a panel for each station
- **Station pages**: one page per station with its photo, figures and sources, so a station can be linked and shared
- **Sources page** (`/sources/`): every source the tracker cites
- **Credits page** (`/credits/`): who took each photo and its licence, built from `photos.json`, plus maps, software and how to ask for a correction
- **FAQ page** (`/faq/`): how a subway gets built, in four questions, each with its own address, such as `/faq/#how-a-tunnel-boring-machine-works`. Every sentence has its own source and verdict
- **Station photos**: one dated, credited photo per station where a freely licensed one exists. Photos of an older station on the same site are labelled. Stations without one read "No photo yet". The station list shows a small copy and the dashboard shows one photo per line
- **Videos** (`/videos/` and each station page): links to YouTube videos from cleared channels, sorted by topic, each with a short summary. Nothing is embedded
- **News page** (`/news/`): links to railway articles, sorted into progress, schedule, funding, planning and news
- **Checked links**: a news link is added only after the page opens and matches the headline, date and quote. Links that could not be checked are marked "Not checked"

## How to run

You need [Node.js](https://nodejs.org) 22.23.4 or newer (the version in `.node-version` is the one Cloudflare builds with). Install the packages once:

```bash
npm install
```

Work on the site with live reload:

```bash
npm run dev
```

Then open the address it prints. Restart it after editing a data file.

Build the site into `dist`:

```bash
npm run build
```

Check the data alone, without building:

```bash
npm run check
```

## How it is published

The site is hosted on Cloudflare (Workers, static files only). Every push to `master` rebuilds and publishes it.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Output folder | `dist`, set in `wrangler.jsonc` |

`npm run build` writes a `dist` folder holding only the pages and the station photos. Notes, tools and source files are not published.

Set `SITE_URL` to the site's address (for example `https://example.ph`) in the Cloudflare build settings. Link previews on Facebook and Messenger need it to show each page's address and photo.

Set `CF_ANALYTICS_TOKEN` in the same place to turn on Cloudflare Web Analytics (visits and page speed). The token is in the snippet Cloudflare shows under Web Analytics > Manage site. It ends up in every page, so it is not a secret. Without it the site builds with no analytics. In Manage site, leave automatic setup off, or a page could load the script twice.

## How it is put together

It is a static site built with [Astro](https://astro.build). Every page is made ahead of time, and the browser only runs small scripts for the map, the station panel and the filters.

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per kind of page: dashboard, line, station, news, videos, sources, credits, FAQ |
| `src/layouts/`, `src/components/` | The shared page frame and the parts pages reuse, such as the station details |
| `src/scripts/`, `src/styles/` | The panel script and the site's styles |
| `src/lib/` | How figures are worded, the green dot scale (fuller dot, higher percent; grey dashed when no source gives a number), the fact-check labels, and how photos are found |
| `src/data/nscr.js`, `mmsp.js`, `mrt7.js`, `lrt1.js` | One data file per line: stations, figures and sources |
| `src/data/news.json` | The links on the news page |
| `src/data/news.js` | News categories and the list of approved news sites |
| `src/data/faq.json` | The FAQ answers, one claim per sentence, with their sources |
| `src/data/faq.js` | Checks the FAQ, and lists the extra sites that can confirm only its general "how it works" claims |
| `src/data/videos.json` | The video links, with a summary, the lines and the stations each one names |
| `src/data/videos.js` | Checks the videos, and lists the YouTube channels they may come from |
| `src/data/index.js` | Puts the data together and checks it. The build fails if a figure cites a source that does not exist |
| `photos/` | Station photos. The build makes the sizes each page needs |
| `news-tools.js` | Checks and adds news links |
| `factcheck-tools.js`, `src/data/factcheck.json` | The fact-check tool and its verdicts |

## Rules for the data

These rules matter more than anything else in the project.

- Never guess or estimate a number. A figure needs a value and a source listed in the line's `refs`.
- Read the exact sentence on the source page before adding a figure.
- When sources disagree, keep both. Use `range: [low, high]` and say who said what in `note`.
- Say what a figure covers with `basis`: `station`, `group`, `package` or `phase`.
- Write in plain words and sentence case.

## News links

```bash
node news-tools.js add <file.json>
```

This opens each link and adds it only if the page opens, shows the headline, gives the same date and, for a progress link, contains the quoted sentence word for word.

Other commands:

| Command | What it does |
| --- | --- |
| `node news-tools.js verify <file.json>` | Checks links without adding them |
| `node news-tools.js recheck` | Checks every link already listed |
| `node news-tools.js urls` | Lists the links already known |
| `node news-tools.js publishers` | Lists the approved news sites |
| `node news-tools.js feed <since YYYY-MM-DD> [until]` | Lists railway articles from the government news feed |
| `node news-tools.js article <id or link>` | Prints one article from the feed |

Some sites block automated reading. We do not use web archives to get around a block. Those links are listed as "Not checked" instead.

## Fact check

Every claim the site shows (a reference, a sourced statement, a news link, a photo credit, a sentence of an FAQ answer, a video link) has a verdict in `src/data/factcheck.json`:

| Label | Ledger key | Meaning |
| --- | --- | --- |
| Confirmed | `verified` | Every fact in the claim is in the cited source. The tool found the quoted sentence on the page |
| Our reading | `speculation` | The tracker's own conclusion: the claim says more than its sources do |
| Unconfirmed | `unverified-source` | The check could not be done: the source blocks the tool, cannot be read, or its site is not on the approved list. Not a sign the claim is wrong |

FAQ claims have a `scope`. A `general` claim (how things work) can also be confirmed by the sites in `generalPublishers` in `src/data/faq.js`. An `mmsp` claim (about the subway) cannot.

A video can be Confirmed only when its channel is marked `approved` in `src/data/videos.js`. The tool also matches its title, channel, date and length with YouTube. YouTube limits how fast pages can be read, so record a few videos at a time.

Each Our reading and Unconfirmed verdict also carries `readerReason`: one or two plain sentences that the site shows when a reader taps the label's ?, saying what the fact is based on and why it isn't confirmed. The ledger's `reason` is the checker's note and is not shown. `node factcheck-tools.js record` refuses a flagged verdict without one. Unchecked news links share one standard reason instead.

Turn on the commit check once per copy of the repository:

```bash
npm run hooks
```

After that, a commit that adds or changes a claim is stopped until the claim has a verdict, and while any Our reading or Unconfirmed claim has no reason for readers. In Claude Code, `/fact-check` does the checking. `npm run factcheck` shows the counts.

## Known gaps

- Not yet tested on a phone.
- No MRT-7 station has its own figure. The first 12 share one group figure.
- Six stations have no map position, and route lines are drawn straight between stations.
- Some official sites block automated reading, so some official figures come through news reports.

## Contributing

Corrections are the most useful thing you can send. If a figure is wrong or out of date, open an issue with a link to the source and the exact sentence that gives the number.

For code or data changes:

1. Edit the files in `src/`.
2. Run `npm run build` and make sure it passes.
3. Open a pull request and say which source backs each new figure.

## License

- **Code**: [MIT License](LICENSE)
- **Data and text**: [Creative Commons Attribution 4.0 (CC BY 4.0)](LICENSE-DATA.md)

You are free to reuse both. Please credit the Philippine Railway Progress Tracker and link back to this repository.

Article headlines and the linked articles belong to their publishers. Map tiles and map data belong to OpenStreetMap contributors.
