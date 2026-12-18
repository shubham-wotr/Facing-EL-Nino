# Facing El Niño 2026–27: WOTR webpage, design draft

Handover package for building the page on wotr.org. Release date: 20 December 2026 (WOTR Foundation Day).
Draft as of 18 December 2026. Content may still change before release.

## What's in the folder

- `index.html`: the page markup, including the India map (inline SVG, all states plus Andaman & Nicobar and Lakshadweep).
- `css/style.css`: all styles. Colour tokens are at the top (`:root`).
- `js/main1.js`: the state climate panel: state data (`ST`, `MH`), map clicks, state tabs and the Work on the Ground story chips.
- `js/main2.js`: floating section menu (scroll-spy, mobile "On this page" pill), sticky header offset, reveal-on-scroll.
- `img/`: banner photo (`banner-adsare.jpg`, 1280×575: shramdaan at Adsare Bk. village, Nashik district, 5 June 2026, with the camera's GPS stamp cropped off; shown with `object-position:35% 50%` and a caption, `div.credit`, at the top right, hidden on phones) and logos. The banner ends with the logo group as one transparent image, `logos-light.png` (1520×380): the colour WOTR, W-CReS, Sanjeevani (SIED) and SAMPADA Trust logos. CSS gives the image a soft light ochre glow behind the logos that fades gradually into the yellow ochre banner on all sides (`.ls-combo::before`, a flat colour with two eased gradient masks). It sits in `div.logo-strip .ls-combo`, and four transparent links are placed over the logos (WOTR to https://wotr.org/, W-CReS to https://wotr.org/w-cres/, SIED to https://sied.org.in/, SAMPADA to http://www.sampada.org/), positioned in percentages so they scale with the image.

Open `index.html` in a browser to preview. Fonts (Outfit, Inter, Caveat) load from Google Fonts, so an internet connection is needed for the right type.

## Stand-ins to replace on the live site

1. **Site header:** `div.sitehdr` near the top is only a stand-in for wotr.org's fixed header. Remove it and point `navh()` in `js/main2.js` at the real header, so section links stop below it.
2. **Pulse section:** real posts, newest first, each linking to the original. Instagram is a row of 8 photo cards (`.ig-row`), two at a time, with previous and next arrows; each photo in `img/ig-*.jpg` is a small still taken from the post or reel itself, so you can swap it for the post's own cover image. LinkedIn posts are a list. The section shows only Instagram and LinkedIn (the Rejuvenate newsletter list was removed on 18 Dec). If you prefer, swap these for the platforms' official post embeds; the links in the HTML are the posts to embed.
3. **Acknowledgement and Stay updated:** a thank-you line to donors (`section.thanks`, white like the sections around it, with a short ochre rule and a light ochre marker highlight behind the text) sits between Pulse and Stay Updated (`#subscribe`). Stay Updated is a plain page section (not a footer), text only, with the #WOTRFightsDrought hashtag; there is no form. The old `.foot` styles are no longer used.
4. **Field photos:** the preamble's June to September card ends with three June 2026 SHRAMDAAN photos from WOTR's field team (`figure.pre-photos`, `img/shramdaan-*.jpg`, 800×600, cropped to remove the GPS stamps). The old empty photo slots in Work on the Ground were removed earlier.
5. **Pending figures:** none left. The `.pend` style is still in the CSS in case a figure needs flagging later.
6. **Voices from the Village (#stories):** one row of 11 blog cards (`.blogs`), three at a time, with previous and next arrows (keyboard arrows work too). The three featured posts come first, then the rest newest first. Each card has a thumbnail in `img/blog-*.jpg`, taken from the post's own pictures on wotr.org at small size. On the live site you can swap each one for the post's full-size WordPress featured image.

## Notes

- Layout breakpoints: 860px (floating menu becomes a bottom pill, panels stack) and 640/560px for small phones. Floating menu labels show on hover, and always at 1500px and up.
- Respects reduced-motion settings.
- Spacing: the last CSS block ("spacing pass") sets the page rhythm: 72px above and below each section (48px under 860px), with backgrounds alternating cream and white so sections never run together. Edit spacing there rather than in the earlier rules.
- Some CSS is no longer used and can be dropped: `.nav` (old top bar), `.hero-art` and the hero sun graphic.
- Rainfall figures in the state panel come from W-CReS's state reports. Each state's first number box shows the whole-season figure for the focus districts ("Surplus" or "Deficit for our focus districts"). Maharashtra shows a count instead (23 of 25 districts below average), because the reports give no combined figure for its 25 districts yet.
