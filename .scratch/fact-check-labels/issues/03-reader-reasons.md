# 03: A short reason for readers on every flagged fact

**What to build:** Each Our reading and Unconfirmed fact shows its own short reason in the pop-up, instead of the general one from ticket 01. The ledger's own reasons are written for the checker and are too long and technical to show.

- The fact-check record step accepts a short reason for readers with each Our reading and Unconfirmed verdict. The reason must be one or two plain sentences that say what the fact is based on and why it isn't confirmed.
- The commit hook (fact-check gate) rejects a flagged fact that has no reason for readers.
- Write reasons for the 139 flagged facts that are not news links. Facts with the same cause can share wording. Examples: the LRT-1 component rows come from the Phase 1 total; station details come from Wikipedia.
- The 116 unchecked news links share one standard reason: "We have not checked this link against the article yet. The title shown is our own short description, not the headline."
- Pop-ups show the reason for readers when there is one, and the general one otherwise.

Examples agreed in the mockup:
- Component rows: "Based on the LRTA's report that Phase 1 is 100% complete. The report gives one figure for the whole phase, not one for each station."
- Trains: "Based on the LRTA's report that the trains are 100% complete. The report gives the percentage; "Delivered" is how we put it into words."
- Wikipedia: "This comes from Wikipedia. We show it, but we only confirm facts against the news outlets and official reports on our approved list."

**Blocked by:** 01: Show the ? label on the station panel

**Status:** resolved

- [x] Recording an Our reading or Unconfirmed verdict without a reason for readers is rejected
- [x] The gate fails when any flagged fact lacks a reason for readers, and passes once all have one
- [x] All 139 non-news flagged facts have a reason that is true to the ledger's own reason and doesn't suggest the fact was invented (after ticket 07 split the station details, the real count is 390: 44 Our reading and 346 Unconfirmed; the 116 unchecked news links are unchanged)
- [x] The PITX panel pop-ups show the specific reasons above
- [x] The skill and README describe the new field

## Comments

Resolved in 1970f8b, merged in 5a1eb08.
After ticket 07 split the station details, 390 flagged facts got their own reason (not 139); the 116 unchecked news links keep the standard reason. Merge was clean; check, build and gate pass.
