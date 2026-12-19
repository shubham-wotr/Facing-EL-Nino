# Facing El Niño 2026–27: WOTR webpage, design draft

Handover package for building the page on wotr.org. Release date: 20 December 2026 (WOTR Foundation Day).
Draft as of 19 December 2026. Content may still change before release.

## What's in the folder

- `index.html`: the page markup, including the India map (inline SVG, all states plus Andaman & Nicobar and Lakshadweep). A hidden district layer (`g.dist`) covers the nine WOTR states; clicking a state zooms the map to it and shows its intervention districts in green, with an "All of India" button to zoom back out. District boundaries are 2011 Census-based, so Salumbar is shown inside Udaipur.
- `css/style.css`: all styles. Colour tokens are at the top (`:root`).
- `js/main1.js`: the state climate panel: state data (`ST`, `MH`), map clicks, state tabs and the Work on the Ground story chips.
- `js/main2.js`: floating section menu (scroll-spy, mobile "On this page" pill), sticky header offset, reveal-on-scroll.
- `img/`: banner photo (`banner-adsare.jpg`, 1280×575: shramdaan at Adsare Bk. village, Nashik district, 5 June 2026, with the camera's GPS stamp cropped off; shown with `object-position:35% 50%` and a caption, `div.credit`, at the top right, hidden on phones) and logos. The banner ends with the logo group as one transparent image, `logos-light.png` (1520×380): the colour WOTR, W-CReS, Sanjeevani (SIED) and SAMPADA Trust logos. CSS gives the image a soft light ochre glow behind the logos that fades gradually into the yellow ochre banner on all sides (`.ls-combo::before`, a flat colour with two eased gradient masks). It sits in `div.logo-strip .ls-combo`, and four transparent links are placed over the logos (WOTR to https://wotr.org/, W-CReS to https://wotr.org/w-cres/, SIED to https://sied.org.in/, SAMPADA to http://www.sampada.org/), positioned in percentages so they scale with the image.

Open `index.html` in a browser to preview. Fonts (Outfit, Inter, Caveat) load from Google Fonts, so an internet connection is needed for the right type.

## Stand-ins to replace on the live site

1. **Site header:** `div.sitehdr` near the top is only a stand-in for wotr.org's fixed header. Remove it and point `navh()` in `js/main2.js` at the real header, so section links stop below it.
2. **Pulse section:** real posts, newest first, each linking to the original. Instagram is a row of 8 photo cards (`.ig-row`), two at a time, with previous and next arrows; each photo in `img/ig-*.jpg` is a small still taken from the post or reel itself, so you can swap it for the post's own cover image. LinkedIn is the same kind of row with 15 cards (`.ig.li`); each card is a coloured tile (`.li-tile`, `.li-t1` to `.li-t4`) showing the post title, because the post pictures were not available. To add a picture, replace the tile contents with an `<img>` and move the title into `.ig-cap` after the date. One script drives both rows. The section shows LinkedIn (left) and Instagram (right) (the Rejuvenate newsletter list was removed on 18 Dec). If you prefer, swap these for the platforms' official post embeds; the links in the HTML are the posts to embed.
3. **Acknowledgement and Stay updated:** a thank-you line to donors, partners, governments, staff and community members (`section.thanks`, white like the sections around it, no heading, with a light ochre marker highlight behind the text) sits between Pulse and Stay Updated (`#subscribe`). Stay Updated is a plain page section (not a footer), text only (no hashtag line, no form). The old `.foot` styles are no longer used.
4. **Field photos:** the preamble's June to September card ends with three June 2026 SHRAMDAAN photos from WOTR's field team (`figure.pre-photos`, `img/shramdaan-*.jpg`, 800×600, cropped to remove the GPS stamps). The old empty photo slots in Work on the Ground were removed earlier.
5. **Pending figures:** none left. The `.pend` style is still in the CSS in case a figure needs flagging later.
6. **Voices from the Village (#stories):** one row of 11 blog cards (`.blogs`), three at a time, with previous and next arrows (keyboard arrows work too). Cards are in order of publication date, oldest first, and each shows its date above the title. Each card has a thumbnail in `img/blog-*.jpg`, taken from the post's own pictures on wotr.org at small size. On the live site you can swap each one for the post's full-size WordPress featured image.

## Notes

- Layout breakpoints: 860px (floating menu becomes a bottom pill, panels stack) and 640/560px for small phones. Floating menu labels show on hover, and always at 1500px and up.
- Respects reduced-motion settings.
- Spacing: the last CSS block ("spacing pass") sets the page rhythm: 72px above and below each section (48px under 860px), with backgrounds alternating cream and white so sections never run together. Edit spacing there rather than in the earlier rules.
- Some CSS is no longer used and can be dropped: `.nav` (old top bar), `.hero-art` and the hero sun graphic.
- Rainfall figures in the state panel come from W-CReS's state reports. Each state's first number box shows the whole-season figure for the intervention districts ("Surplus" or "Deficit for our intervention districts"). Maharashtra's −21% is an estimate (area-weighted from the district chart in its report, which gives no combined figure), to be confirmed by W-CReS.

## Home page tab
The landing-card folder has a yellow "El Niño 2026–27" tab to replace the "Case Studies" tab on the wotr.org home page, with its own README.

## Village counts (implementation work, April to September 2026)
Source: WOTR implementation team sheet (Sept 2026). Shown in the banner under an "Outreach" heading (`.hs-when`: 1,310,655 people; 1,127 villages; 9 states), the preamble cards (land & water management 396 in April–May and again in June–September; climate resilient agriculture 594, sustainable livelihoods 403, women's empowerment & HSN 194, village trainings 597 in June–September), the Our Work on the Ground lead and end tally (1,310,655 people impacted, kept separate from 28,258 training participants; "Villages we worked on the ground" bars), and one `p.vline` line under the facts in each state profile. SIED and SAMPADA village figures are still to come; add them only once villages are de-duplicated. SAMPADA trainings (Arun Bhagat's final sheet, SAMPADA tab): only 5 El Niño-relevant April–September sessions are counted (April livelihood & resource mapping 616 and sunstroke training 30; May contaminated-water illness 30; June kitchen garden 750; September village water committee & goat rearing 15 in MP), 1,441 participants, shown as light-blue SAMPADA bars in the rail.
