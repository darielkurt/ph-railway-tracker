---
name: railway-news
description: Collect new article links about the four tracked Philippine railway lines from the approved news sites, tag each one (progress, schedule, funding, planning, news) and add them to the tracker's news page. Use for "get the railway news", "update the news page", "run the news check", or a daily news run.
---

# Railway news run

The goal: every new article about the four lines, from an approved site and published inside the window, is on the news page with the right tag. The news page (`/news/`) is built from `src/data/news.json` plus the articles the tracker already cites.

The run is done when `node news-tools.js add` has added the links, `npm run build` passes and the report is written. The owner reads the report to decide which figures to update and which sites to approve, so it has to say what was found, what was left out and why.

This run only collects and tags links. The line data files (`src/data/nscr.js`, `mmsp.js`, `mrt7.js`, `lrt1.js`) stay as they are, because a figure change needs its source read on its own page and a `/fact-check` run, which this run does not do. New figures go in the report.

If nobody is there to answer, make the small calls yourself (a borderline category, whether a mention is passing) and list them in the report. If something blocks the run, such as the feed not answering, finish what you can and say what blocked you.

## Steps

1. **See what is already listed.** Run `node news-tools.js urls` (every known link with its date) and `node news-tools.js publishers` (the only sites a link may come from). The search window starts the day after the newest `added` date in `src/data/news.json`. If the file is empty, use the last 14 days. If the user names a window, use theirs.

2. **Search.** For each line, search the web for news inside the window. Send the searches together.
   - NSCR: "North-South Commuter Railway", "NSCR", "Malolos-Clark Railway", "PNR Clark"
   - MMSP: "Metro Manila Subway"
   - MRT-7: "MRT-7", "MRT 7"
   - LRT-1 Cavite: "LRT-1 Cavite Extension"
   - General: "DOTr railway", "JICA railway Philippines", "ADB railway Philippines"

   Also run `node news-tools.js feed <window start>` (add an end date as a second argument if the user gave one). It reads the government news feed, which carries every PCO release in full even though pco.gov.ph blocks automated reading, and prints the railway articles not yet listed. If an article has `pcoSameDay`, check whether one of those pco.gov.ph links is the same release; if so, skip it.

   Filter before you read anything. From the search results alone, keep a link only if its site is in the `publishers` output and the link is not in the `urls` output. The address is enough to decide both, so open pages only for what is left. Count what you drop and why, for the report.

3. **Read each candidate once.** Take the headline, the publication date and the content from the page itself, because the tool checks all three against the live page and a search result can shorten a headline or show a different date. For a feed article, read it with `node news-tools.js article <url>` and use its `url`, `title` and `date` exactly as printed, since the tool checks those links against the feed.

   The news page is for news about the lines, so after reading, drop opinion columns, press-release reposts of an article already listed, and pieces that mention a line only in passing. The feed matches many passing mentions (a fare discount, a budget speech).

   Some pages will not open. dotr.gov.ph and ppp.gov.ph block automated reading. A blocked page stays unread: the site chose to block automated reading and the tool can only check a link against its live page, so the Internet Archive and other copies are out. Add the link as unchecked:
   - Set `"unchecked": true`.
   - Put a short plain description in `title` in place of the headline, since you could not read it.
   - Give `date` only as far as you know it: `"2026-12-19"`, `"2026-12"`, `"2026"` or `""`.
   - Leave out `summary` and `quote`.
   - Tag it from what the search result shows.

   Use `unchecked` only for a page that would not open for you. The tool tries the page too and turns down an unchecked link whose page opens. An entry that fails a tool check gets fixed or left out.

4. **Tag it.** One category per link. Check them in this order and take the first that fits:
   - `progress`: the article gives a completion figure, or a construction milestone that happened (station topped off, tunnel breakthrough, track laid, trains delivered, test run, segment opened). Copy the exact sentence into `quote`. The quote is the proof that it happened, and the tool looks for it on the page word for word. If you cannot point to one sentence, it is not `progress`.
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

   - `lines` uses `nscr`, `mmsp`, `mrt7`, `lrt1-cavite`. Use `[]` when the article is about railways in general.
   - `summary` is your own sentence, in plain words and plain punctuation. Every number in it comes from the article, written the way the article writes it, since readers take it as what the article says. The tool looks for each number on the page.
   - The tool fills in `source` and `added`.

6. **Add and build.** Run `node news-tools.js add <file>`. It stops if a line data file has changes that are not committed; report that and leave the file alone. Otherwise it checks each new link against its live page, adds the links that pass and prints the reason for each one it left out. Fix those entries and run `add` on the same file again; links already added are skipped. If a link still fails on the second run, leave it out and list it in the report.

   Every change to `news.json` goes through the tool, so that each link in the file has passed its checks.

   Then run `npm run build` once. The tool has already checked each page, so there is no need to open them again. `node news-tools.js verify <file>` runs the same checks without adding anything; use it only when the user wants a dry run.

7. **Report.** Start with the window and the tool's "Added N, skipped M" line as printed. Then a short table: date, line, category, headline. Then, if any:
   - **Figures to review**: each `progress` link whose figure is newer than, or different from, what the tracker shows for that line or station. Give the quote and the current tracker value. The owner applies it.
   - **Could not open**: links added as unchecked in step 3.
   - **Not on the list**: useful articles from sites outside the publishers list, so the owner can decide whether to add the site to `src/data/news.js`.
   - **Left out**: a count for each reason (already listed, site not approved, opinion, repost, passing mention, failed a check).
   - **Calls made**: the small decisions you made without asking.

Leave the commit to the owner, who reviews the links first. Commit or publish only when the user asked for that in this run.
