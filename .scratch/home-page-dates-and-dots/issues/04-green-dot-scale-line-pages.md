# 04: Green dot scale on each line's page

**What to build:** Each line's own page (the map, the station list and the station panel) uses the same green scale as the home page, so a station looks the same wherever it appears. The line page keeps a short legend, because it has room for one and it is where "this figure is shared by a group of stations" is explained.

**Blocked by:** 02: Green dot scale on the home page

**Status:** resolved

- [x] Station markers on the map, dots and badges in the station list, and the progress bars use the green scale, in light and dark mode
- [x] 0% and unreported are told apart the same way as on the home page
- [x] The legend on the line page describes the green scale, grey for no number, and the mark for a shared figure, and no longer lists four colour bands
- [x] No page on the site still uses the old grey, orange and blue bands for progress
- [x] Status colours that are not about percent (such as the "Partially operational" label) are left as they are

## Comments

Resolved in d08868d, merged in c6ffe4d.
Badges use a lighter green tint for readable text; started-no-percent stations (dots-03) get the lightest green on line pages too.
