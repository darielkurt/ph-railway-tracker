# To-do

Tick items off as they ship. Added 2026-12-21.

## Up next (added 2026-12-22)

- [x] **First thing, morning of 2026-12-22:** add observability (see errors, traffic and page speed on the live site)
  - Done 2026-12-22 with Cloudflare Web Analytics, which covers traffic and page speed. It does not report errors
- [ ] Then: improve the icons and the naming so the site looks more professional
- [ ] Finalize what the difference is between "News" and "View all sources"

## 1. Speed

- [x] Shrink and convert station photos (WebP/AVIF, right sizes per screen)
  - Done 2026-12-22. The build makes WebP copies of every photo. The home page header photos are AVIF with a phone size
- [x] Lazy-load images below the fold
  - Done 2026-12-22. Only the first line's header photo on the home page loads at once
- [ ] Measure load time before and after, then grab other quick wins (fonts, unused CSS/JS, caching on Cloudflare)
  - Done 2026-12-22: the font and the map library come from our own site, built files are cached for a year (`public/_headers`), links are fetched ahead, and the News and Videos lists lay out only what is near the screen
  - Still to do: read the load times in Cloudflare Web Analytics, check the caching on the live site, trim unused CSS, and shrink the large photo view
  - Done 2026-12-26: the map tiles moved from the free OpenStreetMap server to CARTO Voyager

## 2. Videos

- [ ] Add video links per station
- [ ] Add a general videos section for topics not tied to one station (e.g. https://www.youtube.com/@asccomph)
- [ ] Verify every video before it goes up, using the same verdict tags as the fact check
- [ ] Decide the approved channel list (official DOTr, contractors, trusted news)

## 3. FAQ: about this site

- [ ] How we verify sources
- [ ] How often we update
- [ ] What we track, when, and how

## 4. FAQ: how a subway gets built

- [x] How a subway project starts (studies, funding, bidding)
- [x] What a tunnel boring machine is and where they come from
- [x] How a tunnel boring machine works
- [x] The steps from 0% to 100% complete
- [ ] Add illustrations or verified videos to each answer

## 5. Line and station pages (added 2026-12-21)

- [x] Make the station strip (the row of dots on the home page, e.g. New Clark City to Calamba) scrollable. It is too long at 36 stations
  - **Decided 2026-12-21: design E6.** Flat names under the dots, a square cap at each end of the track that says "To <last station>", a buffer stop at the real end of the line, and on a phone the caps become a row under the strip. Mockup: `mockups/strip-arrows-d2e.html` (last option)
  - **The real strip changed since the mockups were drawn** (branch `implement-labels-and-dots`): dots now use the green scale, a station can be "Started, no percent reported", and segment labels can say that too. The mockup's "Over 80%, group" text is a placeholder, not real data. Build from the live strip, not from the mockup's data
  - **Text under a station, decided 2026-12-22:** no word "group"; write over and under as `>` and `<` (e.g. `>80%`); write a range with a dash as the source gives it (`65–70%`, never a rounded number no source gives)
  - **Circle look, decided 2026-12-22: option A** in `mockups/strip-dots.html` (small grey dot, green outline, solid green, a pale band for shared figures). The line page, its map and its legend use the same looks, with a pale halo for shared figures
  - Built 2026-12-22. The hover caption and the tap-twice step on phones are gone, since names now always show
- [x] Brainstorm ways to make the station strip shorter (mockups in `mockups/`: `station-strip.html`, `strip-arrows.html`, `strip-arrows-cd.html`, `strip-arrows-d2.html`, `strip-arrows-d2e.html`)
- [ ] Change what clicking a station does: show the station's photo and a map zoomed in on where it is
  - Four options (A to D) mocked up 2026-12-22 in `mockups/station-click.html`, with real NSCR data. Not decided yet
- [ ] Redesign the line page and the station page (what to change is still to be decided)

## Where the content lives

| Thing | Where | Why |
|---|---|---|
| Videos | `src/data/videos.json` | Same pattern as `news.json` and `photos.json`, so the fact check can cover it |
| FAQs | `src/data/faq.json`, shown on a new `/faq` page | Answers carry claims and sources, so they get fact-checked too |
| Illustrations | `illustrations/` beside `photos/` | Keeps them in the same image pipeline |
