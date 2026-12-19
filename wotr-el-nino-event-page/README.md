# Facing El Niño 2026–27: event page

A standalone, ready-to-host version of the design draft in `../New design/wotr-el-nino-2026-27-page/` (draft of 19 December 2026, latest revision: final outreach figures, 1,519,305 people and 1,462 villages).
Open `index.html` in a browser, or upload the whole folder to any static host.

## What is the same as the draft

All content, sections, the India map, state data, charts, the Pulse section, colours and layout. `js/main1.js` and `js/main2.js` are byte-for-byte copies, and `css/style.css` matches apart from two unused `.family` logo sizes. `img/` holds every image the draft uses, plus `wotr-white.png` for the event header.

## What was added (polish only)

- `css/event.css`: a separate stylesheet loaded after `style.css`.
- **Event header:** the dashed wotr.org placeholder header is replaced with a real sticky header (WOTR logo, event title, section links, "wotr.org" and "Stay updated" buttons). It keeps the `.sitehdr` class, so the scripts' header-offset logic works unchanged. Its links use short forms of the section names: Preparedness, Monsoon Data, On the Ground, Voices, Pulse.
- **Head tags:** page description, social sharing (Open Graph / Twitter) tags, theme colour and a favicon. The draft-only `claude:search` tag was removed.
- Button hover feedback, text-selection colour and print styles.

## Design update (18 December 2026)

Brought in from the 18 Dec draft: the Adsare Bk. shramdaan banner with its caption, the banner numbers that count up, the colour logo strip with links to each organisation, the rewritten preamble with the Jalna quote and three shramdaan photos, the updated state rainfall figures, "Work on the Ground" with W-CReS sessions in the chart, "Voices from the Village" as a scrolling row of 11 blog cards with thumbnails, the donor acknowledgement, and "Stay Updated" as a plain section.

- **Pulse:** now follows the draft: a scrolling row of 8 Instagram photo cards and a list of 15 LinkedIn posts, each linking to the post. This replaces the embedded grid, so `js/feeds.js` was removed. To change a post, edit its link (and its `img/ig-*.jpg` photo) in the Pulse section of `index.html`.
- The "First release" tag and the release date beside it, the subscribe form and the dark footer with its copyright line are gone, as in the draft.

## Design update (19 December 2026)

Brought in from the 19 Dec draft: clicking a state now zooms the map to it and shows its intervention districts in green, with an "All of India" button to zoom back out; LinkedIn in Pulse is now a scrolling row of photo cards (`img/li-*.jpg`) like Instagram; the banner's "Outreach" figures and the preamble's village counts; "focus districts" renamed "intervention districts" and clearer district wording in the rainfall panel; a fourth series in the Work on the Ground chart; blog cards in date order with dates shown; and a longer acknowledgement thanking donors, partners, governments, staff and community members.

The draft's `landing-card/` folder (a home-page tab for wotr.org) is a separate piece and is not part of this page.

## Still open

- When hosting, set `og:image` to the full URL of `img/banner-adsare.jpg` so link previews show the banner.
- Blog and Instagram thumbnails are small images; on the live site they can be swapped for the posts' own full-size images.

## Figures update (19 December 2026, final outreach)

Brought in from the latest design revision: final outreach figures (1,519,305 people; 1,462 villages; SIED and SAMPADA's climate resilient agriculture work in 189 villages, sustainable livelihoods in 478 and women's empowerment, health, sanitation and nutrition in 269, with the villages-by-work bars updated to match). Text changes in the preamble, Work on the Ground and the chart note follow the design.
