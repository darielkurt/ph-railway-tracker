# 01: Show the ? label on the station panel

**What to build:** In the station panel, every fact the fact check marked **Our reading** or **Unconfirmed** gets a small round **?** icon after it. Confirmed facts get nothing. The icon's verdict comes from the ledger at build time, matched by the fact's claim id.

The look and behaviour were chosen in the mockup (`mockups/fact-label-icons.html`, option 1, with the attached pop-up):

- **Our reading:** amber filled circle. **Unconfirmed:** grey dashed circle.
- The pop-up opens next to the icon, grows out of it (about 150 ms, a little faster on close) and flips above when there is no room below. It does not dim the page.
- On a computer it opens on hover after a short pause. Once one is open, the next opens at once. Clicking pins it open.
- On a phone, tap opens it. Tapping again, tapping away or Escape closes it. Escape returns focus to the icon.
- With reduced motion, it only fades.
- Each icon has a tap area of about 44 px and reads to screen readers as "Our reading. Why?" or "Unconfirmed. Why?".
- The pop-up shows the label name, a reason and a "How we check" link.

Reasons are general ones based on the verdict and source state for now (ticket 03 replaces them):
- **Our reading:** "Based on what our sources report, but not stated in these exact terms."
- **Unconfirmed, not on the approved list:** "This comes from a source that is not on our approved list. We show it, but we only confirm facts against the news outlets and official reports on that list."
- **Unconfirmed, blocked:** "The publisher's site blocks automated reading, so we could not open the page to match the text. This does not mean it is wrong."

Wording rule: never phrase a reason as if the tracker invented something ("we worked this out", "no source says it outright"). Say what it is based on.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] On the PITX station panel, the five component rows and train delivery show the amber ?, and the package, contractor, structure and status show the dashed ?. The completion figure shows nothing
- [x] Every icon opens a pop-up attached to it, on hover (computer) and tap (phone), and closes on Escape, tapping away and tapping again
- [x] The panel works the same when it opens inside the line page as on the station's own page
- [x] A fact with no ledger entry shows no icon
- [x] Build passes, and the fact-check gate passes

## Comments

Resolved in 83c0f83, merged in 630bb1d.
The "How we check" link in the pop-up points to /how-we-check/, which stays a broken link until labels-02 builds that page.
