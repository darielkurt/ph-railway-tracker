# 03: "Started, no percent" stations

**What to build:** Some stations have no published percent, but a source says work on them has started. Today they look the same as stations nobody has reported on. Show them as started: the lightest green dot (the shade a station at about 10% gets), and the words "Started, no percent reported" wherever the percent would be.

This is a status, not a number. The site must never print a percent that no source gave, so "started" is stored as its own sourced fact and never as 1%.

A station counts as started only when a source says so for that station or its section. A whole line being "under construction" is not enough, because sections of one line start years apart.

**Blocked by:** 02: Green dot scale on the home page

**Status:** ready-for-agent

- [ ] The data can record that work has started on a station or section, with the sources that say so
- [ ] A started station with no percent shows the lightest green dot on the home page
- [ ] Its hover or tap name, and the label under its group of stations, read "Started, no percent reported" and not "Unreported"
- [ ] No page shows a percent for a station that has none
- [ ] A station with a real reported percent is unchanged, even a very low one
- [ ] Only stations whose own sources say work has started are marked. Each one is checked against its sources
- [ ] The new claims pass the fact check, and the commit hook passes
