# Facing El Niño 2026–27: WOTR webpage, design draft

Handover package for building the page on wotr.org. Release date: 20 December 2026 (WOTR Foundation Day).
Draft as of 15 December 2026. Content may still change before release.

## What's in the folder

- `index.html`: the page markup, including the India map (inline SVG, all states plus Andaman & Nicobar and Lakshadweep).
- `css/style.css`: all styles. Colour tokens are at the top (`:root`).
- `js/main1.js`: the state climate panel: state data (`ST`, `MH`), map clicks, state tabs and the WOTR's action story chips.
- `js/main2.js`: floating section menu (scroll-spy, mobile "On this page" pill), sticky header offset, reveal-on-scroll.
- `img/`: banner photo (`banner.jpg`, 1672×941) and logos (`wotr-white.png`, `wcres.png` are transparent PNGs; `sied.jpg`, `sampada.jpg` are temporary).

Open `index.html` in a browser to preview. Fonts (Outfit, Inter, Caveat) load from Google Fonts, so an internet connection is needed for the right type.

## Stand-ins to replace on the live site

1. **Site header:** `div.sitehdr` near the top is only a stand-in for wotr.org's fixed header. Remove it and point `navh()` in `js/main2.js` at the real header, so section links stop below it.
2. **Follow section:** Instagram and LinkedIn cards show WOTR's six latest posts as a 3 × 2 photo grid, like an Instagram profile, built from the platforms' official embeds (`js/feeds.js`). Each tile opens its post. The post list is a snapshot from 15 Dec 2026: add new post IDs at the top of `WOTR_FEEDS` in `js/feeds.js`, or paste a live-feed widget's embed code (Behold, Elfsight, SociableKIT, Juicer...) into its `widget` field so the card updates by itself.
3. **Subscribe form:** not connected (`onsubmit="return false"`). Hook it to WOTR's newsletter or mailing tool.
4. **Field photos:** three photo slots in WOTR's action (`figure.st-photo`) show caption text only. Photos to come from WOTR.
5. **Pending figures:** text highlighted with `span.pend` in the Preamble (article counts, radio broadcasts, participant feedback, other states) still needs final numbers. Remove the `.pend` styling once filled.
6. **Logos still to come:** final SIED and SAMPADA logos, and a W-CReS logo for light backgrounds. Until then W-CReS sits on a small dark backing in the banner.

## Notes

- Layout breakpoints: 860px (floating menu becomes a bottom pill, panels stack) and 640/560px for small phones. Floating menu labels show on hover, and always at 1500px and up.
- Respects reduced-motion settings.
- Some CSS is no longer used and can be dropped: `.nav` (old top bar), `.hero-art` and the hero sun graphic.
- Rainfall figures in the state panel come from W-CReS's state reports.
