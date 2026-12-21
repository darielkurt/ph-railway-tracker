---
name: railway-news
description: Collect new article links about the four tracked Philippine railway lines from the approved news sites, tag each one (progress, schedule, funding, planning, news) and add them to the tracker's news page. Use for "get the railway news", "update the news page", "run the news check", or a daily news run.
---

# Railway news run

Adds new links to `src/data/news.json`. The news page (`/news/`) is built from that file plus the articles the tracker already cites.

This run only collects and tags links. It never changes a figure in `src/data/nscr.js`, `mmsp.js`, `mrt7.js` or `lrt1.js`. New figures go in the report for the owner to review.

## Steps

1. **See what is already listed.** Run `node news-tools.js urls` (every known link with its date) and `node news-tools.js publishers` (the only sites a link may come from). The search window starts the day after the newest `added` date in `src/data/news.json`. If the file is empty, use the last 14 days. If the user names a window, use theirs.

2. **Search.** For each line, search the web for news inside the window. Send the searches together.
   - NSCR: "North-South Commuter Railway", "NSCR", "Malolos-Clark Railway", "PNR Clark"
   - MMSP: "Metro Manila Subway"
   - MRT-7: "MRT-7", "MRT 7"
   - LRT-1 Cavite: "LRT-1 Cavite Extension"
   - General: "DOTr railway", "JICA railway Philippines", "ADB railway Philippines"

   Also run `node news-tools.js feed <window start>` (add an end date as a second argument if the user gave one). It reads the government news feed, which carries every PCO release in full even though pco.gov.ph blocks automated reading, and prints the railway articles not yet listed. For each one worth keeping, read it with `node news-tools.js article <url>` instead of opening the page, and use its `url`, `title` and `date` exactly as printed. If it has `pcoSameDay`, check whether one of those pco.gov.ph links is the same release; if so, skip it. The feed also matches passing mentions (a fare discount, a budget speech), so drop those as in the rule below.

   Keep only results from the publishers list. Drop anything already in the `urls` output. Drop opinion columns, press-release reposts of an article already listed, and pieces that only mention a line in passing.

3. **Open and read every candidate.** Take the headline, the publication date and the content from the page itself, not from the search result. Some pages will not open. dotr.gov.ph and ppp.gov.ph block automated reading. Add such a page as unchecked:
   - Set `"unchecked": true`.
   - Put a short plain description in `title`. Do not use the headline, since you could not read it.
   - Give `date` only as far as you know it: `"2026-12-19"`, `"2026-12"`, `"2026"` or `""`.
   - Leave out `summary` and `quote`.
   - Tag it from what the search result shows.

   Also list it under "Could not open" in the report. Do not use the Internet Archive or any other route around a site's block.

4. **Tag it.** One category per link. Check them in this order and take the first that fits:
   - `progress`: the article gives a completion figure, or a construction milestone that happened (station topped off, tunnel breakthrough, track laid, trains delivered, test run, segment opened). You must copy the exact sentence into `quote`. If you cannot point to one sentence, it is not `progress`.
   - `schedule`: an opening target, a changed date or a delay, with no figure or milestone.
   - `funding`: loans, budgets, contract awards, right-of-way payments. JICA and ADB loan news goes here.
   - `planning`: feasibility studies, master plans, route or design decisions, NEDA or cabinet approvals, and other steps before a contract or construction.
   - `news`: anything else about the lines.

   A promise is not progress. "Will be 90% by June" is `schedule`. "Is now 90%" is `progress`.

5. **Write the entries** to a JSON file in the scratchpad, as a list:

   ```json
   [{
     "url": "https://...",
     "title": "Headline exactly as published",
     "date": "2026-12-19",
     "category": "progress",
     "lines": ["nscr"],
     "summary": "One sentence in plain words saying what the article reports.",
     "quote": "The exact sentence with the figure or milestone. Only for progress."
   }]
   ```

   - `date` is the day the article was published.
   - `lines` uses `nscr`, `mmsp`, `mrt7`, `lrt1-cavite`. Use `[]` when the article is about railways in general.
   - `summary` is your own sentence, not copied text. Plain words, no em or en dashes, no dot separators. Never put a number in it that is not in the article.
   - Leave out `source` and `added`; the tool fills them in.

6. **Add and build.** Run `node news-tools.js add <file>`, then `npm run build`. The tool opens every link again and refuses the batch unless each page opens, shows the headline, gives the same date and, for a progress link, contains the quote word for word. Run `node news-tools.js verify <file>` first to see problems without adding anything. If the tool reports a problem, fix the entry and run it again; do not edit `news.json` by hand to get around a check.

7. **Report** in a short table: date, line, category, headline. Then, if any:
   - **Figures to review**: each `progress` link whose figure is newer than, or different from, what the tracker shows for that line or station. Give the quote and the current tracker value. Do not apply it.
   - **Could not open**: links skipped in step 3.
   - **Not on the list**: useful articles from sites outside the publishers list, so the owner can decide whether to add the site to `src/data/news.js`.

Do not commit or publish unless the user asked for that in this run.
