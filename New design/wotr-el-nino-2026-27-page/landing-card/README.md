# El Niño tab for the wotr.org home page

This replaces the yellow "Case Studies" tab that sits on the right edge of the home page.

## Files
- el-nino-card.html: the tab's HTML and CSS, ready to paste.
- el-nino-icon.svg: the icon alone, for use in a page-builder icon widget.
- el-nino-card-preview.png: how the tab looks (shown here in Inter; on the site it takes the site's own font).

## How to swap it in
1. Easiest: keep the existing Case Studies tab and its styling, and change three things in it:
   - the icon: upload el-nino-icon.svg in place of the folder icon (colour #0E4F4B, same 30px size);
   - the text: "El Niño" on the first line, "2026–27" on a smaller second line;
   - the link: the El Niño page's final address on wotr.org.
2. Or remove the Case Studies tab and paste el-nino-card.html in a site-wide HTML block. It is fixed to the right edge at mid-height, like the old tab.

## Details
- Colours match the current tab: yellow #FFC331, teal #0E4F4B.
- Size: 112px wide on desktop, 84px on phones. Rounded on the left side only.
- The link in el-nino-card.html (https://wotr.org/el-nino-2026-27/) is a placeholder. Change it to the page's real address.
- The icon is the "cloud-sun" icon from Lucide (lucide.dev, ISC licence, free to use).
