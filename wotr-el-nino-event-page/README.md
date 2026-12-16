# Facing El Niño 2026–27: event page

A standalone, ready-to-host version of the design draft in `../wotr-el-nino-2026-27-page/`.
Open `index.html` in a browser, or upload the whole folder to any static host.

## What is the same as the draft

All content, sections, the India map, state data, charts, colours and layout. `css/style.css`, `js/main1.js`, `js/main2.js` and everything in `img/` are byte-for-byte copies.

## What was added (polish only)

- `css/event.css`: a separate stylesheet loaded after `style.css`.
- **Event header:** the dashed wotr.org placeholder header is replaced with a real sticky header (WOTR logo, event title, section links, "wotr.org" and "Stay updated" buttons). It keeps the `.sitehdr` class, so the scripts' header-offset logic works unchanged.
- **Release date** next to "First release" in the banner: 20 December 2026 · WOTR Foundation Day.
- **Head tags:** page description, social sharing (Open Graph / Twitter) tags, theme colour and a favicon. The draft-only `claude:search` tag was removed.
- **Footer:** a copyright line with a "Back to top" link.
- Button hover feedback, text-selection colour and print styles.

## Design update (16 December 2026)

Brought in from the 16 Dec design draft (`../New design/wotr-el-nino-2026-27-page/`):
- New title, "Facing El Niño 2026–27 and Climate Variability", in the banner, page title and sharing tags.
- Recropped banner photo (`img/banner.jpg`, 1236×452) and an all-white W-CReS logo in the banner (`img/wcres-white.png`); the dark-backed W-CReS logo now sits in the footer only.
- New "Stories From The Ground" section (three blog cards and a "More from the season" list), added to the floating menu and the header.
- "Follow" is renamed "Pulse"; "State climate profiles" is now "Climate By State"; WOTR's action timeline drops the "Chapter n" labels and adds place pins.
- Floating menu labels are always shown on screens 1500px and wider.

The live Instagram and LinkedIn grids (`js/feeds.js`) are kept; the design draft still shows mock-ups there.

## Still open (unchanged from the draft)

- Stories From The Ground: each blog card's photo is a placeholder (use the post's featured image from wotr.org), and the first card's summary (marked yellow) still needs checking against the post.

- Pending figures shown in yellow (`span.pend`) in the Preamble.
- Instagram and LinkedIn cards show WOTR's six latest posts as a 3 × 2 photo grid, like an Instagram profile, built from the platforms' official embeds (`js/feeds.js`). Each tile opens its post. The post list is a snapshot from 15 Dec 2026: add new post IDs at the top of `WOTR_FEEDS` in `js/feeds.js`, or paste a live-feed widget's embed code (Behold, Elfsight, SociableKIT, Juicer...) into its `widget` field so the card updates by itself.
- The subscribe form is not connected to a mailing tool yet.
- Field photo slots in "WOTR's action" show captions only.
- When hosting, set `og:image` to the full URL of `img/banner.jpg` so link previews show the banner.
