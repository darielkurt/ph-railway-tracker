# 05: Choose the header photos per line

**What to build:** Each line's header on the home page shows one large photo and up to three small ones. Which stations appear is automatic today: the line's lead station, then the next three stations along the route that have a usable photo. That tends to pick stations bunched at one end. Let each line name the stations whose photos appear, in order, so the set can show the line from end to end and lead with the most recent photo.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] A line can list the stations for its header photos, in order. The first is the large photo
- [x] A line that lists none keeps today's automatic choice
- [x] A listed station with no usable photo (missing author, licence, date or source) is skipped, never shown without its credit
- [x] The four lines each have a chosen set that spreads along the route
- [x] A line with one photo shows no small photos, and a line with none shows no photo area

## Comments

Resolved in c242ed2, merged in 117e4d4.
Merged cleanly; no claims changed, so the ledger was untouched.

The MMSP set has two photos, not up to four: only two MMSP stations have a photo that can be shown with its full credit.
