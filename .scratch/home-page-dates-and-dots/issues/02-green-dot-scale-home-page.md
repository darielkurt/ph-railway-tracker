# 02: Green dot scale on the home page

**What to build:** On the home page, a station dot shows how much is built with one green instead of four colours. Darker means more built, so the page needs no legend.

How each dot looks:

| Station | Dot |
|---|---|
| A source gives a percent | Green outline, filled lighter to darker by the exact percent |
| A source says 0% | Green outline, empty inside |
| 100% | Solid green |
| No source gives a number | Grey outline, empty inside |

Green means "we have a number". Grey means "we don't". The two must never look alike.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] Every station dot on the home page follows the table above, in light and dark mode
- [x] The fill is a mix of green and the page background, not see-through, so the track line never shows through a light dot
- [x] A dot at a low percent is still clearly visible as a dot against the page (the green outline carries it)
- [x] A 0% station and an unreported station are told apart at a glance
- [x] The legend above the first line is gone from the home page
- [x] A dot whose figure is shared by a group of stations still looks different from one with its own figure
- [x] The name shown when a station is hovered or tapped still gives the exact percent
- [x] Comments in the stylesheet that say blue means the 50 to 89% band are updated or removed

## Comments

Resolved in ae26055, merged in 394933f.
The line page band colours and the progress bars (Bar.astro, still blue) are left for ticket 04.
