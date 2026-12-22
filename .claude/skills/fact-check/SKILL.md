---
name: fact-check
description: Check every claim the tracker shows against the source it cites, and tag each one verified, speculation or unverified source. Use before every commit that touches src/data, when the commit hook says a claim has no verdict, or for "fact check the site", "verify the content", "run the fact check".
---

# Fact check

A **claim** is one piece of content the site shows: a reference, a sourced statement in a line file, a news link, a photo credit, or a sentence of an FAQ answer. Every claim gets one verdict in the ledger, `src/data/factcheck.json`. The ledger is written only by `node factcheck-tools.js record`, which opens each source again and refuses a verdict it cannot confirm.

You are the checker, and the source page is the only witness. What you remember about a railway, what a search result says, and what the claim itself says all count for nothing. A fact is in the source when you can copy the sentence that states it.

## Steps

1. **List the work.** Run `node factcheck-tools.js status`, then `node factcheck-tools.js todo` for the new and changed claims. Add `--all` when the user asks for a full run, which includes the backlog marked "not checked yet". `--type ref|line|news|photo|faq` and `--limit n` cut the list into batches. Each item gives the claim's text and the only sources that may back it.

2. **Read each source.** Run `node factcheck-tools.js read <url>` once per source. It prints the page as the tool sees it, so a sentence copied from its output will pass the check later. If it does not open, or prints a page without the article text, the source is unread. Stay with this one route: the project does not use web archives, search snippets or other copies to get around a site's block.

3. **Split the claim into facts and find each one.** A fact is every number, date, name, place, status, quantity and event in the claim's text, and every link between them ("X said Y", "delayed by Z"). For each fact, copy the sentence from a source that states it. Done when every fact has either a copied sentence or a note that no source states it.

4. **Fix what the source contradicts.** When the source states a fact differently from the claim (another figure, date, name or headline), change the claim in the data file to match the source, then check the new text. Change a figure only when you can quote the sentence that gives the new one. When a fact has no sentence at all, first try cutting the claim back to what the source does say. Keep a list of every change: file, old text, new text, quote.

5. **Give the verdict** from the rules below and write them to a JSON file in the scratchpad:

   ```json
   [{ "id": "ref:mrt7-14", "verdict": "verified",
      "evidence": [{ "url": "https://...", "quote": "Sentence copied from the read output." }] },
    { "id": "line:lrt1-cavite", "verdict": "speculation",
      "reason": "\"The tracker found no report that construction has started\" is our own reading. No source says it.",
      "readerReason": "No report we found says construction has started. This is how we read the sources, not something one of them states." },
    { "id": "ref:nscr-9", "verdict": "unverified-source", "sourceState": "blocked",
      "reason": "inquirer.net answered HTTP 403.",
      "readerReason": "inquirer.net blocks automated reading, so we could not open the page to match the text. This does not mean it is wrong." }]
   ```

   `reason` is for the checker. `readerReason` is what the site shows in the label's pop-up, and every `speculation` and `unverified-source` verdict needs one: one or two plain sentences (under 320 characters) on what the fact is based on and why it isn't confirmed. Keep it true to `reason`, never suggest the fact was made up, and print no figure, date or name that no source gives. Facts with the same cause share wording, for example:
   - Component rows from a phase figure: "Based on the LRTA's report that Phase 1 is 100% complete. The report gives one figure for the whole phase, not one for each station."
   - Wikipedia: "This comes from Wikipedia. We show it, but we only confirm facts against the news outlets and official reports on our approved list."

   To change only the reason for readers of a current verdict, record `{ "id": "...", "readerReason": "..." }` with no `verdict`. Unchecked news links need neither: they all share one standard reason, set in `src/lib/factcheck.js`.

6. **Record.** Run `node factcheck-tools.js record <file>`. It rejects a `verified` verdict unless every quote is on its page word for word and the site is on the publishers list, rejects `blocked` when the page opens, and rejects a flagged verdict without a `readerReason`. Fix each rejected verdict and record again. A rejected `verified` that you cannot fix with a real quote becomes one of the other two verdicts. Done when `node factcheck-tools.js gate` exits 0 (it also fails while any Our reading or Unconfirmed claim lacks a `readerReason`) (for a full run: when `status` also shows 0 not checked yet).

7. **Build and stage.** If step 4 changed a data file, run `npm run build`. Stage `src/data/factcheck.json` with the content it covers.

8. **Report.** Run `node factcheck-tools.js report` to rewrite `FACTCHECK-REPORT.md` from the ledger (it keeps the "Text changed" section; add this run's changes there by hand). Then give counts per verdict from `status`, then, if any:
   - **Changed**: every edit from step 4, old to new, with the quote.
   - **Our reading** (`speculation`): each claim and the part no source states.
   - **Unconfirmed** (`unverified-source`): grouped by reason.
   - **Not on the list**: sites the tracker cites that are missing from the publishers list, for the owner to decide.

## Verdicts

Take the first that fits. A claim with several facts takes the verdict of its weakest fact, and `reason` names that fact.

The ledger keys stay as below. Readers and reports use the labels in `LABELS` in `factcheck-tools.js`: `verified` is **Confirmed**, `speculation` is **Our reading**, `unverified-source` is **Unconfirmed**. Unconfirmed means only that the check could not be done, never that the claim is wrong. Readers see each flagged claim's `readerReason`; `REASONS` names the groups in the report.

- `unverified-source`, with `sourceState`:
  - `blocked`: the page did not open.
  - `unreadable`: it opened, but the tool cannot read the article in it (a PDF made of scanned images with no text, or text drawn by scripts). A PDF with text is read with pdftotext, so `read` prints it like any page.
  - `not-approved`: the fact rests on a site missing from `node news-tools.js publishers` (for a general FAQ claim, also missing from `generalPublishers` in `src/data/faq.js`). Wikipedia is one. Say in `reason` whether the page's text matches the claim.
- `speculation`: a fact in the claim is stated by no source. This covers an estimate, a sum or average the tracker worked out, a conclusion drawn from two sources, a forecast worded as fact, and the tracker's own statements about what sources do or do not say.
- `verified`: every fact has a copied sentence from an approved source read in this run. A promise in the source ("will be 90% by June") verifies a claim worded as a promise, never one worded as done.

## What each claim type needs

- `ref`: the `claim` text is in the page, and `source` and `date` match the publisher and publication date the page gives.
- `line`: the statement about a line, segment or station. `about` says which one. Each station detail (name, city, status, structure, package, contractor, transfers, note) is a claim of its own, with an id ending in that field. A figure for a group or package verifies a station's claim only when the claim's `basis` says group or package. Map positions are outside the check.
- `news`: `summary` says only what the article says, with every number in it found in the article, and `category` fits the rules in `src/data/news.js`. Links marked `unchecked` are already tagged by the data and never appear in the list.
- `photo`: `author`, `licence` and `takenOn` match the Commons page, and `caption` describes only what that page says the photo shows.
- `faq`: one sentence of an answer in `src/data/faq.json`, shown word for word. `scope` is `general` (how things work anywhere) or `mmsp` (about the subway). Only a `general` claim may rest on `generalPublishers` in `src/data/faq.js`. Never change a scope to get a claim confirmed. A sentence about our own search ("We found no source") is `speculation`.

## Large runs

A full run is hundreds of pages. Work one batch at a time (`--type`, `--limit 40`) and record after each, so a stopped run keeps its verdicts. Batches may go to subagents in parallel: give each its `todo` output and this file, have it return the verdict JSON and its change list, and run `record` yourself.

Commit or publish only when the user asked for that in this run.
