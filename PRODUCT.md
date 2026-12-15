# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

清大 (NTHU) students deciding what to eat, mostly on their phones and often right before a meal or late at night. They want to know what's good nearby, what's open right now, or to let the site pick for them when they can't decide.

## Product Purpose

黃宇吃東西 is one person's food notes on places around 清大: 清大學餐, 交大學餐, 清夜, 清夜外圍, 水源街, 清大往東, 往南, 新竹市區, 竹北, plus drinks and desserts. Each shop has a star rating, price level, address, hours, tags, photos, and 黃宇希's honest take. The site turns that into quick answers: 現在有開 (open now), 5 星精選 (five-star picks), a random draw, search and filters, and saved favorites. It succeeds when a hungry student settles on a place quickly and trusts the call.

## Positioning

Every rating and review comes from one person who actually ate there, written bluntly, e.g. 「最頂學餐，不接受任何異議」 or 「一般的飲料普普」. It isn't aggregated or neutral, and it has no sponsors. Each shop records what was good (`g`), what was bad (`b`), and who it suits (`f`), which a generic review platform can't copy truthfully.

## Operating Context

- Used on phones around campus, in the moment of deciding where to eat. 「現在有開」 is estimated from the visitor's device clock against hours taken from Google Maps.
- 黃宇希 maintains the content in `admin.html` (後台編輯器), which loads `shops.json`, edits shops and areas, and downloads a new `shops.json` to replace the old one; photos are compressed there, downloaded as `p_k{shop}_{n}.jpg`, and moved into `img/` by hand. `shops.json` can also be edited directly.
- A Google My Maps version of the list (pins colored by stars) is linked from the site; `黃宇吃東西-google地圖匯入.csv` is its import file.

## Capabilities and Constraints

- **Static site:** `index.html` plus `shops.json` and `img/`, with no backend and no build step, hostable anywhere. Keep it that way.
- **Hand-edited data:** the `shops.json` format must stay easy for a person to edit. It is an object with `areas` (in display order; `n` name, `d` one-line description, `c` color 0–9) and `shops`. The site and `admin.html` both read the area list from here; no area list lives in code. Shop fields: `n` name, `a` area, `r` rating 1–5, `p` price, `ad` address, `h` hours text, `o` parsed weekly hours (minutes, per day) or `null`, `g` good, `b` bad, `f` suits whom, `t` tags, `imgs`, `cap` photo captions, `post` long review, plus `bo` (order within 5 星精選) and `nb` (5 stars but kept out of 5 星精選, e.g. chains).
- **Favorites and settings** live in `localStorage` (`hy-fav2`, `hy-set`).
- **Coverage grows:** expect more shops and new areas beyond 清大 and 新竹. Area lists, filters, and colors must not assume a fixed set; areas are added in `admin.html` (or `shops.json`).
- **Long reviews are coming:** `post` is empty or marked WIP for now; 黃宇希 writes reviews and long posts by hand and they are mostly still WIP, so don't treat their wording or placeholders as defects to fix (placeholder 「長文心得還沒寫，之後會補上」). Shop pages must eventually carry long-form reading.
- **Language:** Traditional Chinese (`zh-Hant`). Supports light and dark modes.

## Brand Commitments

- Name: **黃宇吃東西**.
- Name origin: the site name 「黃宇吃東西」 comes from the author’s name. The author’s full name is **黃宇希**; refer to the author as 黃宇希, never as 「黃宇」. The site name stays 「黃宇吃東西」 and must not be changed.
- Voice: only 黃宇希 writes reviews, in a casual, blunt, first-person, opinionated voice. Never neutralize it or add other voices.

## Evidence on Hand

- 150 shops in 10 areas: 清大學餐 24, 交大學餐 3, 清夜 51, 清夜外圍 10, 水源街 6, 清大往東 9, 往南 1, 市區 42, 竹北 3, 飲料甜點 1.
- 430 real food and shop photos in use (450 files in `img/`), with captions on 64 shops.
- There are no long-form reviews, testimonials, visitor counts, or press yet. Do not fabricate them.

## Product Principles

1. **Decide fast.** Answer "what should I eat now?" in seconds on a phone.
2. **One honest voice.** 黃宇希's opinion is the product; keep good, bad, and who-it-suits visible and unsoftened.
3. **Truth about hours.** Open-now is an estimate, so say so; never overstate certainty.
4. **Easy to grow by hand.** Every feature has to survive a person adding shops and areas to a JSON file.
