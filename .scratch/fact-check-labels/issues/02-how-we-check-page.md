# 02: "How we check" page

**What to build:** A page that explains the fact check to readers. Every pop-up's "How we check" link goes to it.

It says we open the source behind every date, figure and name and look for the sentence that says it, then explains the three outcomes with the two icons:

- **No icon (Confirmed):** we found the sentence that says it, in a source on our approved list.
- **Our reading:** based on what our sources report, but not stated in these exact terms. For example, a station marked complete because the LRTA reports its whole phase 100% complete.
- **Unconfirmed:** not yet backed by a source on our approved list. The source may block automated reading, or be one we do not count, such as Wikipedia. It does not mean the fact is wrong.

Also list the approved publishers, so "our approved list" has something to point at.

**Blocked by:** 01: Show the ? label on the station panel

**Status:** resolved

- [x] The page exists, is linked from the site footer or header, and is linked from every pop-up
- [x] It shows both icons exactly as they appear on the site
- [x] It lists the approved publishers from the same list the fact check uses, so the two cannot drift apart
- [x] No sentence on the page suggests the tracker invents facts

## Comments

Resolved in d4d8ae7, merged in d471e91.
The publisher list is read at build time from the `publishers` list in src/data/news.js, the same list factcheck-tools.js uses. No claim data changed.
