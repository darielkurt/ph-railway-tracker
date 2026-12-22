# 01: Station panel address without the #

**What to build:** When a reader clicks a station on a line page, the station panel opens and the address reads `/nscr/?station=balagtas` instead of `/nscr/#balagtas`. Opening, reloading or sharing that address shows the line page with that station's panel open, the same as the `#` address does today. Every link that opens a station on the map uses the new address. That includes the home page's station dots and photos and the station page's "Show on the map" link. Nothing else about the panel or the map changes.

Decision: option B (`?station=`) was chosen over using the station page's own address (`/nscr/balagtas/`) and over a mix of the two. With the station page's address, a reload would swap the map view for the full station page, and the "Show on the map" link would lose its target. The mix (station-page address while the panel is open, `?station=` for links) can come later as a separate change on top of this one. It needs nothing from this ticket undone.

Out of scope: making the Back button close the panel. Today the address is swapped in place without adding a history step. Keep that.

**Blocked by:** None among these tickets. Start only after the `implement-labels-and-dots` build has merged. That build changes the same link helper, home page and panel code.

**Status:** resolved

- [x] Clicking a station row or a map marker on a line page shows `?station=<slug>` in the address, with no `#`
- [x] Opening `/<line>/?station=<slug>` directly opens the line page with that station's panel
- [x] Closing the panel removes `?station=` from the address
- [x] Old `/<line>/#<slug>` links still open that station's panel, and the address is rewritten to the `?station=` form
- [x] An unknown or broken `?station=` value opens the line page with no panel and no error
- [x] The home page's station links and the station page's "Show on the map" link use the `?station=` form
- [x] The page's preferred address for search engines (canonical) stays `/<line>/`, without the `?station=` part
- [x] Checked in the built site: a click, a reload, an old `#` link and a closed panel each behave as above

## Comments

Implemented 2026-12-22 on `implement-labels-and-dots`, after that build had merged to master. All checks were done in the built site.
