# 01: Fact-check the eight target date claims

**What to build:** The home page header now shows each line's opening dates as a date, a note and a label. Those were added to the two target date claims of each of the four lines (first part and whole line), copied word for word from the existing text. The fact check treats any change to a claim as a new claim, so these eight have no verdict and the commit hook stops every commit. Run the fact check on them so each has a verdict again and the header work can be committed.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] Each of the eight claims (first part and whole line, for NSCR, Metro Manila Subway, MRT-7 and LRT-1 Cavite Extension) has a verdict
- [x] The date, note and label of each claim say nothing its cited sources do not say. In particular, "Demo run by" for the Metro Manila Subway and "First part opened" for LRT-1 match the sources
- [x] The fact-check status shows no claims "new or changed, no verdict"
- [x] A commit that includes the data files passes the commit hook

## Comments

Resolved in b0c3336. All eight claims verified; LRT-1 whole-line label changed to "Project timeline ends" to match the LRTA timeline.
