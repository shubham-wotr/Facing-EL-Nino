# Facing El Niño 2026–27: WOTR webpage, design draft

Handover package for building the page on wotr.org. Release date: 20 December 2026 (WOTR Foundation Day).
Draft as of 16 December 2026. Content may still change before release.

## What's in the folder

- `index.html`: the page markup, including the India map (inline SVG, all states plus Andaman & Nicobar and Lakshadweep).
- `css/style.css`: all styles. Colour tokens are at the top (`:root`).
- `js/main1.js`: the state climate panel: state data (`ST`, `MH`), map clicks, state tabs and the WOTR's action story chips.
- `js/main2.js`: floating section menu (scroll-spy, mobile "On this page" pill), sticky header offset, reveal-on-scroll.
- `img/`: banner photo (`banner.jpg`, 1236×452, the shramdan field photo cropped to remove the camera app's GPS stamp) and logos (`wotr-white.png`, the brand manual's white "inverted" version; `wcres-white.png`, an all-white W-CReS for the yellow banner; `wcres.png`, W-CReS's version for dark backgrounds, used in the dark footer; `sied.jpg`, `sampada.jpg` are temporary).

Open `index.html` in a browser to preview. Fonts (Outfit, Inter, Caveat) load from Google Fonts, so an internet connection is needed for the right type.

## Stand-ins to replace on the live site

1. **Site header:** `div.sitehdr` near the top is only a stand-in for wotr.org's fixed header. Remove it and point `navh()` in `js/main2.js` at the real header, so section links stop below it.
2. **Follow section:** the Instagram and LinkedIn cards are mock-ups linking to WOTR's profiles. Replace them with the platforms' official post embeds or a feed plugin.
3. **Subscribe form:** not connected (`onsubmit="return false"`). Hook it to WOTR's newsletter or mailing tool.
4. **Field photos:** three photo slots in WOTR's action (`figure.st-photo`) show caption text only. Photos to come from WOTR.
5. **Pending figures:** text highlighted with `span.pend` in the Preamble (article counts, radio broadcasts, participant feedback, other states) still needs final numbers. Remove the `.pend` styling once filled.
6. **Stories From The Ground:** three featured blog cards (`article.blog`) and a "More from the season" list of the other eight wotr.org posts are filled in and linked. Each card's photo is still a placeholder: use the featured image from that blog post on wotr.org. The first card's one-line summary is marked yellow because it still needs a check against the post.
7. **Logos still to come:** final SIED and SAMPADA logos (the current ones are JPEGs with white boxes).

## Notes

- Layout breakpoints: 860px (floating menu becomes a bottom pill, panels stack) and 640/560px for small phones. Floating menu labels show on hover, and always at 1500px and up.
- Respects reduced-motion settings.
- Some CSS is no longer used and can be dropped: `.nav` (old top bar), `.hero-art` and the hero sun graphic.
- Rainfall figures in the state panel come from W-CReS's state reports.
