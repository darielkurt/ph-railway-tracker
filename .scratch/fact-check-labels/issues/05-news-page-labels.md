# 05: Labels on the news page

**What to build:** On the news page, the "Not checked" text on a link becomes the same dashed Unconfirmed ? icon used elsewhere, with its reason in the pop-up. The long note above the list that explains "Not checked" is removed, because the pop-up now explains it.

The "Checked links only" filter stays and keeps working. Its label may need new wording so it still makes sense without the phrase "Not checked".

**Blocked by:** 01: Show the ? label on the station panel

**Status:** resolved

- [x] Every unchecked link shows the Unconfirmed icon, and checked links show nothing
- [x] The pop-up gives the news reason ("We have not checked this link against the article yet…")
- [x] The explanatory note above the list is gone
- [x] The filter for checked links only still hides every unchecked link

## Comments

Resolved in 8292a3b, merged in 1a9b4ea.
Filter renamed "Hide unconfirmed links"; FactMark.astro now takes an optional `label` prop (used by newsLabel() in src/lib/factcheck.js).
