# 04: Labels on the home page and line pages

**What to build:** The ? icon and pop-up from ticket 01 on the home page line cards and the top of each line page.

- **Home page card:** the phase notes and phase target dates. For example, LRT-1's Phase 1 "Opened Nov 16, 2024" (Our reading) and the Phase 2 and Phase 3 notes (Our reading). Headline figures are all Confirmed today, so the top of the card stays unchanged.
- **Line page top:** the four headline figures, where flagged. Today that is only Trains "Delivered" on LRT-1.
- No summary box or count of verdicts. That was tried in a mockup and rejected.

The other open effort, `home-page-dates-and-dots`, is rewriting the home page header and these same target date claims. Wait for its ticket 01 (fact-check the eight target date claims) so the verdicts shown are the new ones and the two efforts don't edit the same markup at once.

**Blocked by:** 01: Show the ? label on the station panel; home-page-dates-and-dots 01: Fact-check the eight target date claims

**Status:** resolved

- [x] Every flagged phase note, phase date and headline figure on the home page and line pages shows the right icon, and nothing Confirmed does
- [x] The pop-ups behave as in ticket 01, including near the right edge of the card and on a phone
- [x] The home page header changes from the other effort are kept as they are

## Comments

Resolved in 25c71e4, merged in a4436ca.
Icons follow the ledger, so MMSP and MRT-7 Trains also show Unconfirmed, not just LRT-1; one merge conflict in src/lib/factcheck.js (claimId.ref from labels-06 kept next to the new claimId helpers).
