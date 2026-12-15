---
name: 黃宇吃東西
description: 清大周邊的吃貨筆記，一家一家吃出來的星等和真心話。
colors:
  matcha: "#54712f"
  matcha-deep: "#46622a"
  matcha-night: "#2f4a17"
  matcha-wash: "#e6edd6"
  yam-orange: "#e2683a"
  yam-orange-deep: "#b94a20"
  rice-paper: "#f7f4ea"
  rice-paper-warm: "#fffdf6"
  card: "#ffffff"
  ink: "#243020"
  ink-mute: "#5f6b58"
  line: "#e3e0d2"
  slip-dash: "#c9b98a"
  area-0-bg: "#FAEEDA"
  area-0-fg: "#854F0B"
  area-1-bg: "#E6EDD6"
  area-1-fg: "#46622A"
  area-2-bg: "#E1F5EE"
  area-2-fg: "#0F6E56"
  area-3-bg: "#E6F1FB"
  area-3-fg: "#185FA5"
  area-4-bg: "#FAECE7"
  area-4-fg: "#993C1D"
  area-5-bg: "#EEEDFE"
  area-5-fg: "#534AB7"
  area-6-bg: "#FBEAF0"
  area-6-fg: "#993556"
  area-7-bg: "#F7EBC4"
  area-7-fg: "#7A5A05"
  area-8-bg: "#F4E8F6"
  area-8-fg: "#7A3784"
  area-9-bg: "#EEF2DC"
  area-9-fg: "#5a6b1e"
typography:
  display:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "clamp(40px, 9vw, 64px)"
    fontWeight: 700
    lineHeight: 1.15
  headline:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "clamp(34px, 7vw, 48px)"
    fontWeight: 700
    lineHeight: 1.15
  section:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: 1.15
  title:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.3
  quote:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Noto Sans TC, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  longform:
    fontFamily: "Noto Sans TC, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: "Noto Sans TC, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  monogram-gallery:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "clamp(70px, 18vw, 140px)"
    fontWeight: 700
    lineHeight: 1
  monogram:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "clamp(40px, 9vw, 56px)"
    fontWeight: 700
    lineHeight: 1
  slip-name:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "clamp(26px, 6vw, 36px)"
    fontWeight: 700
    lineHeight: 1.2
  area:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.15
  fab:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1
  draw:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.15
  draw-compact:
    fontFamily: "LXGW WenKai TC, Noto Sans TC, serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.15
  info:
    fontFamily: "Noto Sans TC, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  ui:
    fontFamily: "Noto Sans TC, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
  badge:
    fontFamily: "Noto Sans TC, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  swatch: "4px"
  xs: "6px"
  tag: "7px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  gallery: "18px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "28px"
components:
  button-draw:
    backgroundColor: "{colors.yam-orange}"
    textColor: "#ffffff"
    typography: "{typography.draw}"
    rounded: "{rounded.xl}"
    height: "54px"
    padding: "0 16px"
  button-expand:
    backgroundColor: "{colors.card}"
    textColor: "{colors.matcha-deep}"
    rounded: "{rounded.lg}"
    height: "46px"
    width: "100%"
  button-primary:
    backgroundColor: "{colors.matcha}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    height: "46px"
    padding: "0 18px"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: "46px"
    padding: "0 18px"
  search-input:
    backgroundColor: "{colors.rice-paper-warm}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    height: "54px"
    padding: "0 16px"
  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "36px"
    padding: "0 13px"
  chip-pressed:
    backgroundColor: "{colors.matcha-deep}"
    textColor: "{colors.rice-paper}"
  tab:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-mute}"
    rounded: "{rounded.pill}"
    height: "42px"
    padding: "0 16px"
  tab-current:
    backgroundColor: "{colors.matcha}"
    textColor: "#ffffff"
  shop-tile:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.xl}"
    padding: "10px 12px 12px"
  draw-slip:
    backgroundColor: "{colors.rice-paper-warm}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "16px 18px"
  review-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.quote}"
    rounded: "{rounded.xl}"
    padding: "14px 16px"
  tag:
    backgroundColor: "{colors.matcha-wash}"
    textColor: "{colors.matcha-deep}"
    rounded: "{rounded.tag}"
    padding: "3px 10px"
---

# Design System: 黃宇吃東西

## Overview

**Creative North Star: "吃貨筆記本" (The Eater's Notebook)**

The site reads like one person's food notebook bound inside a fast, app-like grid. The handwriting carries the voice: LXGW WenKai sets every heading, every shop name, and every line of 黃宇希's verdicts, so the opinion always sounds like a person and never like a platform. Everything around the handwriting is plain and quick to scan: photo-first tiles in a dense grid, pill filters, an open-now badge, and stars as the verdict. A hungry student on a phone should be able to scan it in seconds.

Color does practical work. Matcha green is the house color: it fills the header band, hero, and footer, and marks the active state. Roasted-sweet-potato orange is used sparingly for the draw button, star ratings, and alerts. Each area gets its own soft color pair, so 學餐, 清夜, and 市區 can be told apart before any label is read. Surfaces sit on warm rice paper, not clinical white. The look avoids neutral review-platform chrome, glossy food-ad heroes, and delivery-app promo clutter, because each of those would bury one person's honest take. *(Inferred from the code and PRODUCT.md, not yet confirmed.)*

**Key Characteristics:**
- Handwritten display type over a sans-serif UI, for voice and speed respectively
- One matcha band at the top and bottom of the page, with warm paper between
- A color pair per area used throughout: tile header, legend, jump chips, area banner
- Photo-first 4:3 tiles in a 2/3/4-column grid
- Flat surfaces with hairline borders; shadows only on things that float
- The random draw is a dashed "fortune slip" (籤), the site's one playful object
- Full light and dark modes through `light-dark()`

## Colors

A warm, restrained palette: one green house color, one orange spark, and seven soft area pairs on rice paper. All core tokens are defined with `light-dark()`. The frontmatter lists the light values, and the dark values are recorded in `.impeccable/design.json`.

### Primary
- **抹茶 Matcha** (#54712f, `--g`): header bar, hero, footer, the primary action button, the current tab, the "open now" badge, and the back-to-top button. The same in both modes.
- **抹茶深 Matcha Deep** (#46622a, dark #b9d68f, `--gd`): section headings, pressed chips, tag text, today's row in the hours table, and the "open" status.
- **抹茶夜 Matcha Night** (#2f4a17): the search button and the expanded 抽籤條件 button inside the green hero.
- **抹茶淡 Matcha Wash** (#e6edd6, dark #26321e, `--gl`): tag backgrounds and the thumbnail placeholder.

### Secondary
- **烤地瓜 Yam Orange** (#e2683a, `--ac`): the 抽籤 draw button, star ratings, the filter count badge, the focus ring, and the active gallery thumbnail.
- **烤地瓜深 Yam Orange Deep** (#b94a20, dark #ff9a6e, `--act`): orange as text, used for clear-filter links, "closed" status, and the favorite heart.

### Area pairs
Ten tinted-background and strong-text pairs (`.ar0`–`.ar9`, setting `--abg` and `--afg`): 0 amber, 1 matcha, 2 jade, 3 blue, 4 brick, 5 violet, 6 rose, 7 mustard, 8 plum, 9 olive. Each pair has its own dark-mode values. Which area gets which pair is set per area in `shops.json` (`c`), currently 清大學餐 amber, 交大學餐 mustard, 清夜 matcha, 清夜外圍 olive, 水源街 jade, 清大往東 blue, 往南 plum, 市區 brick, 竹北 violet, 飲料甜點 rose. Related areas share a hue family on purpose (the two campus canteens; 清夜 and its outskirts). No area may use a gray pair: gray means 休息中.

### Neutral
- **米紙 Rice Paper** (#f7f4ea, dark #12170f, `--bg`): the page background.
- **米紙暖 Warm Rice Paper** (#fffdf6): inputs and badges inside the green hero, the draw slip, and photo-overlay badges.
- **Card** (#ffffff, dark #1b2217, `--card`): tiles, review cards, chips, and secondary buttons.
- **墨 Ink** (#243020, dark #e9eedf, `--ink`): body text.
- **墨淡 Ink Mute** (#5f6b58, dark #a5b199, `--mute`): metadata, labels, and counts.
- **Line** (#e3e0d2, dark #2c3726, `--line`): every hairline border.

### Named Rules
**The One Orange Rule.** Orange is reserved for the decision: the draw, the stars, and the focus ring. Never use it as a section or background color.

**The Area Pair Rule.** Area color always comes as a pair, `--abg` with `--afg`. Never set area text on a neutral surface without its tint, and never invent a pair without both light and dark values. The area list, its order, descriptions and color numbers live in `shops.json` (`areas`) and are edited in `admin.html`; the site never hard-codes them. An area without a color number reuses a pair by position (mod 10).

## Typography

**Display font:** LXGW WenKai TC (700, with 400 for quotes), falling back to Noto Sans TC, then serif. A warm, handwritten-feeling Kai typeface; it is the author's voice.
**Body and UI font:** Noto Sans TC (400/500/700), falling back to system-ui. Neutral and legible at small sizes, for everything functional.

### Hierarchy
- **Display** (700, clamp(40px, 9vw, 64px), line-height 1.15): only the site title in the hero.
- **Headline** (700, clamp(34px, 7vw, 48px)): the shop name on a shop page.
- **Section** (700, 30px): homepage section headings (現在有開, 5 星精選…). Area banners use 28px, the "more in this area" heading 26px, and review-card headings 22px.
- **Title** (700, 18px, line-height 1.3, clamped to 2 lines): shop names on tiles.
- **Quote** (400, 19px, line-height 1.6, handwritten): 黃宇希's good, bad, and who-it-suits lines on the shop page.
- **Body** (400, 16px, line-height 1.55): default text.
- **Longform** (17px, line-height 1.85): long reviews (`.post`).
- **Label** (13–14px, Ink Mute): tile metadata, legends, counts, and filter-row labels. Badges drop to 12px bold. Supporting roles, all in the frontmatter scale: **Badge** (12px bold; overlay badges and the branch name under a tile name), **UI** (14px; chips, nav links, meta rows), **Info** (15px; shop-page facts and hours), **Draw** (22px handwritten bold; the draw button, the logo, review-card headings) with **Draw compact** (20px, below 380px wide), **FAB** (24px; the floating 抽), **Area** (28px; area banners), **Slip name** (clamp(26px, 6vw, 36px)), and the no-photo **Monogram** (clamp(40px, 9vw, 56px) on tiles, clamp(70px, 18vw, 140px) in the gallery). Use these; don't add new sizes.

**The Handwriting Is Voice Rule.** Use LXGW WenKai only for names, headings, and 黃宇希's own words. Controls, metadata, and data tables stay in Noto Sans TC.

## Layout

- Container: `.wrap`, max width 1240px, with 16px side padding.
- Shop grid: 2 columns by default, 3 at ≥760px, 4 at ≥1100px, with a 12px gap.
- Home sections (現在有開, 5 星精選, 我的收藏) and the shop page's 「…還有」 use the same grid as 全部店家 (`.grid`). Collapsed, a section shows its first two rows (4 tiles on phones, 6 at ≥760px, 8 at ≥1100px; `.clip`), with a 「看全部 N 家」 button that expands it in place and becomes 「收起」. Hidden tiles stay in the DOM, so prev/next on a shop page walks the full list in on-screen order.
- Shop page: one column, switching at ≥900px to a 1.15fr gallery beside a 1fr info column, with the gallery sticky.
- Breakpoints: 600px (hero stacks, logo hidden, bar 48px tall), 760px, 900px, and 1100px.
- Spacing rhythm: gaps of 6, 8, and 12px; card padding of 10–16px; 28px above each section; 30–34px before the footer and the "more" block.
- Mobile first: 44–54px touch targets, a sticky shop-page bar, and a back-to-top button that respects the safe-area inset.

## Elevation & Depth

Mostly flat. Depth comes from tonal layering (paper → white card → tinted area band) and 1px `--line` borders. Shadows appear only on elements that float above scrolling content.

**Shadow Vocabulary:**
- `0 2px 10px #0002`: floating controls on the shop page (the back pill and prev/next circles).
- `0 6px 24px #0003`: the filter panel dropping down over the hero.
- `0 3px 12px #0004`: the back-to-top button.

**The Float-Only Shadow Rule.** Shadows only on things that float: sticky, fixed, or dropdown elements. Tiles and cards stay flat and show hover as a change in border color (to `--afg`).

## Shapes

Soft and friendly, never sharp. Large surfaces use 14px (tiles, review cards, slip, inputs, filter panel). The gallery uses 18px. Buttons use 10–12px. Overlay badges use 6–8px and tags 7px. Pill shapes (999px) are reserved for chips, tabs, jump links, the back button, and counters. Photos are clipped to 4:3 with `object-fit: cover`. The one decorative form is the slip's 2px dashed #c9b98a border.

## Components

### Draw button (抽籤)
The page's single loud action. Yam Orange fill with white handwritten text (22px; 20px below 380px), 54px tall. It is a split button: the orange draw on the left (14px outer radius) joined by a 2px seam to the Warm Rice Paper 「抽籤條件」 button on the right, which opens the draw conditions. On hover it brightens slightly (`filter: brightness(1.06)`).

### Buttons
- **Primary** (shop-page "open map" link, the "go" button in filters and slips): Matcha fill, white bold text, 46px tall (42–44px in panels), 12px radius.
- **Secondary**: white card fill, 1px line border, bold ink text, same shape as primary.
- **Icon circles** (prev/next, gallery arrows, back-to-top): 44–48px circles.
- **Focus**: 3px Yam Orange outline with a 2px offset. On the matcha header and hero controls (nav, search, draw, 抽籤條件) the ring is Warm Rice Paper (#fffdf6) so it shows on green and on the orange draw button. Focused controls are lifted above their neighbours (`position:relative; z-index:3`) so joined controls never cover the ring. Inside anything that clips or scrolls (tile photo area, chip rows, nav, jump links, thumbnails, gallery) the ring is drawn inset (`outline-offset:-3px`) so it is never cut off. A shop tile shows its ring around the whole card.
- **Floating draw** (#fdraw): a 56px Yam Orange circle with a handwritten 「抽」, bottom-right, appearing with back-to-top after 600px of scroll on the home page (back-to-top moves left beside it). It scrolls to the top and draws.
- **Share**: secondary button on the shop page; uses the system share sheet, otherwise copies the link and says 「已複製連結」.

### Search and filter
In the hero, a 54px Warm Rice Paper input joins a 66px Matcha Night search button with flat inner corners. The 抽籤條件 button is Warm Rice Paper, turns Matcha Night when expanded, and carries an orange count badge. The draw panel and the list filters use the same rows, words and chips (快選: 現在有開 / 我的收藏, 價位, 情境, 類型, 區域, 星等: 3 星以上 / 4 星以上 / 5 星) and the same 「清除條件」. The draw's default 「3 星以上」 is a visible pressed chip, not a hidden rule. In 全部店家 only 快選 shows by default, with a 「更多條件」 chip (orange count badge) that reveals the other rows, which wrap instead of scrolling; while collapsed, active conditions show as removable chips with an × icon. A search shows a 「「關鍵字」符合 N 家 ×」 pill above the results.

### Chips and tabs
- **Chips**: 36px pills, white with a line border. When pressed (`aria-pressed=true`) they fill Matcha Deep with rice-paper text. Filter rows carry a muted 13px label in front; in the draw panel and the expanded list filters they wrap.
- **Tabs**: 42px bold pills, muted when idle; the current tab (`aria-current=page`) fills Matcha.

### Shop tile (signature)
A white card with a 14px radius and a 1px line border, showing a 4:3 photo carousel tinted with the area color. Overlays: a top-left star badge with orange stars, a top-right 44px favorite heart, a bottom-left status badge, and a bottom-right dark photo count. The badge says when the shop closes, not just whether it is open: 「營業到 23:00」 (Matcha), 「24 小時」 (Matcha), 「快打烊 23:00」 when 30 minutes or less remain (Yam Orange Deep #b94a20 fill, white text), or, when closed, when it opens next: 「17:00 開」 / 「明天 11:30 開」 / 「週四 11:30 開」 (warm paper; 「休息中」 only if unknown). The tile's accessible name reads the whole decision: name, stars, area, status, today's hours. Under the photo sits a 4px area-tint rule, the handwritten 18px shop name (a real link to `#s-k` whose hit area stretches over the text block; the photo area opens the shop by script so its carousel still swipes; the heart sits outside the link), and a muted single-line metadata row whose area word uses `--afg`. Shops without photos show their first character, large and handwritten, in the area color. Closed shops turn grayscale at 50% opacity. On pointer devices, hovering a tile cycles its photos every 1.5s.

### Loading, error and empty states
While `shops.json` loads, 現在有開 and 5 星精選 show four flat placeholder tiles (Matcha Wash fill, line border, 3:4) and the draw and 抽籤條件 buttons are disabled with 「載入中…」. If loading fails, a card in the hero says 「店家資料沒載到，可能是網路不穩。」 with a Matcha 「再試一次」 button, and the empty sections are hidden. An empty 我的收藏 shows only its heading and hint, with no empty box.

### Expand button
A quiet secondary button centered under a collapsed section grid: full width up to 420px, 46px tall, 12px radius, card fill, 1px line border, bold Matcha Deep text 「看全部 N 家」 with a chevron that flips when expanded and the label becomes 「收起」. Hover changes the border to Matcha. It only appears when the section has more tiles than fit in two rows at the current width. Collapsing keeps the button under the visitor's thumb (the page scrolls by the height removed).

### Draw slip (signature)
The draw result: a Warm Rice Paper card with a 2px dashed tan border and the shop name handwritten at clamp(26px, 6vw, 36px), with a secondary button and a primary "go" button beside it. It stacks to one column below 600px.

### Review card
A white card with a line border. Its 22px handwritten heading is Matcha Deep, and each verdict line is a 19px handwritten quote under a 13px sans label (推薦 / 雷點 / 適合).

### Area banner and jump links
A 12px-radius band in the area tint, with a 28px handwritten area name in `--afg`, a description, and the shop count with average stars. Jump links are pills in the same tint.

### Tags
7px-radius labels in Matcha Wash with Matcha Deep text. The area tag uses the area pair in bold.

## Do's and Don'ts

### Do:
- **Do** set every shop name, heading, and verdict in LXGW WenKai TC, and everything else in Noto Sans TC.
- **Do** keep Matcha (#54712f) as the only band color: the header, hero, and footer.
- **Do** carry area identity through the `--abg`/`--afg` pair on tiles, banners, legends, and jump links.
- **Do** keep touch targets at least 36px (chips) and 44px for primary controls.
- **Do** define every new color with `light-dark()`, giving values for both modes.
- **Do** show hover on cards by changing the border color, not by adding a shadow.
- **Do** lay out every list of shops as the `.grid`, collapsed to two rows with a 「看全部 N 家」 button when it is longer.
- **Do** state open status with the closing time; leave shops closing within 20 minutes out of the default draw.

### Don't:
- **Don't** use Yam Orange (#e2683a) for anything other than the draw, the stars, badges that count, and focus.
- **Don't** add shadows to static cards; shadows belong only to floating elements.
- **Don't** set controls, metadata, or tables in the handwritten font.
- **Don't** use full-bleed hero photography, a dark-luxury food-ad style, or promo banners.
- **Don't** use horizontal scrolling rows for lists of shops.
- **Don't** hard-code area names, order or colors in code; they come from `shops.json`.
- **Don't** give an area a gray pair; gray is reserved for closed shops.
