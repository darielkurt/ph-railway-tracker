# 07: Split station details into one claim per fact

**What to build:** Today the fact check treats a station's details (name, city, status, structure, package, contractor, transfers, note) as one claim, and that claim takes the verdict of its weakest fact. So on PITX, "Operational" shows as Unconfirmed together with the contractor, even though GMA confirms "Operational". Make each of these details its own claim, with its own verdict and its own icon.

This changes the claim ids, so every station's details need a fresh fact-check run. Use the existing source reads where they still apply. Facts that rest only on Wikipedia stay Unconfirmed.

**Blocked by:** 01: Show the ? label on the station panel

**Status:** resolved

- [x] Each station detail is its own claim in the fact check
- [x] Every new claim has a verdict, and the gate passes
- [x] On PITX, "Operational" shows no icon, while package, contractor and structure still show the Unconfirmed icon
- [x] The fact-check report is regenerated with the new counts

## Comments

Resolved in 9b76459, merged in 4159c86.
Station ids are now line:L/station/S/<key>; 393 new claims recorded (66 Confirmed, 1 Our reading, 326 Unconfirmed). Merge was clean; ledger needed no re-recording.
