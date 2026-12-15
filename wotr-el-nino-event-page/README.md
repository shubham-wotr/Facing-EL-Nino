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

## Still open (unchanged from the draft)

- Pending figures shown in yellow (`span.pend`) in the Preamble.
- Instagram and LinkedIn cards are placeholders for live feeds.
- The subscribe form is not connected to a mailing tool yet.
- Field photo slots in "WOTR's action" show captions only.
- When hosting, set `og:image` to the full URL of `img/banner.jpg` so link previews show the banner.
