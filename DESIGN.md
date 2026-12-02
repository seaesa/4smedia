---
name: 4S Media
description: Daylight tournament data and livestream portal for amateur football in Đà Nẵng, framed in floodlit turf green
colors:
  shell: "#f3f5f0"
  turf-a: "#ffffff"
  turf-b: "#eef3ec"
  turf-hover: "#e1e9e2"
  dock: "#e6ece5"
  ink: "#10261b"
  muted: "#4f6a5b"
  red: "#b81f27"
  red-deep: "#fde3e4"
  on-red-deep: "#8f1b20"
  gold: "#7d5f14"
  gold-ink: "#ffffff"
  gold-hover: "#664d0f"
  yellow-card: "#f2c230"
  pitch: "#0e3b29"
  line: "#d3ddd2"
  floodlit-shell: "#0a2e20"
  floodlit-turf-a: "#0e3b29"
  floodlit-turf-b: "#124530"
  floodlit-turf-hover: "#165136"
  floodlit-dock: "#071f16"
  floodlit-ink: "#f3f5ee"
  floodlit-muted: "#9fc3ae"
  floodlit-red: "#d7262e"
  floodlit-red-deep: "#4b1417"
  floodlit-on-red-deep: "#ffd9da"
  floodlit-gold: "#c9a24a"
  floodlit-gold-ink: "#1d1606"
  floodlit-gold-hover: "#d8b35d"
  floodlit-line: "#24573f"
typography:
  display:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(36px, 4.6vw, 56px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(34px, 4.6vw, 52px)"
    fontWeight: 800
    lineHeight: 1.04
  title:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "28px"
    fontWeight: 800
    lineHeight: 1
  band:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "17px"
    fontWeight: 700
    letterSpacing: "0.03em"
  numeral:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  team:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "21px"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "'Be Vietnam Pro', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  label:
    fontFamily: "'Be Vietnam Pro', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
  chip:
    fontFamily: "'Be Vietnam Pro', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  hairline: "2px"
  sm: "3px"
  r: "4px"
  sheet: "6px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "48px"
  section: "56px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.shell}"
    rounded: "{rounded.r}"
    padding: "14px 22px"
  button-commit:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.gold-ink}"
    rounded: "{rounded.r}"
    height: "52px"
  button-quiet:
    backgroundColor: "{colors.turf-a}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    size: "40px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    height: "46px"
    padding: "0 20px"
  framed-block:
    backgroundColor: "{colors.turf-a}"
    rounded: "{rounded.r}"
  input:
    backgroundColor: "{colors.turf-a}"
    textColor: "{colors.ink}"
    rounded: "{rounded.r}"
    height: "48px"
    padding: "0 14px"
  chip:
    backgroundColor: "{colors.turf-b}"
    textColor: "{colors.muted}"
    typography: "{typography.chip}"
    rounded: "{rounded.hairline}"
    padding: "3px 8px"
  chip-live:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.hairline}"
  chip-on:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.gold-ink}"
    rounded: "{rounded.hairline}"
  filter-pill:
    backgroundColor: "{colors.turf-a}"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    padding: "7px 12px"
  filter-pill-active:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.gold-ink}"
  row-band-odd:
    backgroundColor: "{colors.turf-a}"
    textColor: "{colors.ink}"
    padding: "14px 16px"
  row-band-even:
    backgroundColor: "{colors.turf-b}"
    textColor: "{colors.ink}"
    padding: "14px 16px"
  row-band-hover:
    backgroundColor: "{colors.turf-hover}"
  section-band:
    backgroundColor: "{colors.dock}"
    textColor: "{colors.ink}"
    typography: "{typography.band}"
    padding: "10px 16px"
  score-plate:
    backgroundColor: "{colors.dock}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
---

# Design System: 4S Media

## Overview

**Creative North Star: "Sân cỏ dưới đèn" (the floodlit S7 pitch at 18:30)**

Content reads in daylight; the floodlit pitch frames it. Data surfaces (schedules, tables, squads, forms) sit on a pale grass-tinted ground in dark green ink, while the header, tournament hero, home media band, footer, mobile docks and auth aside are floodlit zones that keep the original deep turf greens. Large blocks (fixture groups, tables, tiles, panels, the auth dialog) are framed by a 1px hairline in the `line` tone; inside a frame, rows either alternate as two-tone mown bands or, on the home fixture groups and featured list, sit on one fill split by hairlines. There are no shadows. Numbers, times, team names and headings are set in tall condensed uppercase like a stadium scoreboard.

Density is operational: phone-first, one tap to today's match, score and standings. Colour beyond green is scarce and semantic. Logo red means something is live, a red card or an error; logo gold means leader, active or selected. The system refuses the floating white-card score app and the neon-on-black dashboard; an all-green page was tried and found tiring to read.

**Key Characteristics:**
- Two zones: a light daylight ground for content, a floodlit deep-green frame for chrome and hero.
- Flat fills in close tone steps; depth by tone, not elevation.
- 1px `line` hairlines frame large blocks; rows inside are mown bands or hairline-split.
- Barlow Condensed uppercase for anything a scoreboard would show; Be Vietnam Pro for UI prose.
- Tabular numerals site-wide.
- Red and gold are signals, not decoration.

## Colors

Two token sets with the same names. `:root` is the daylight set (`color-scheme: light`). The "Floodlit zones" block (`.v2-header, .op-header, .op-hero, .hx-media, .v2-footer, .v2-mobile-nav, .op-mobile-dock, .auth-aside`) redeclares every surface, text and signal token with the dark turf set (`color-scheme: dark`), so components use the same variables in both zones. In the frontmatter the floodlit values carry a `floodlit-` prefix.

### Primary
- **Pitch Ink** (ink #10261b): all daylight text; the Google-auth button fill. Floodlit: **Floodlight Ink** (#f3f5ee), the header login and media CTA fill.
- **Pitch** (pitch #0e3b29): the brand green itself; Google-auth hover fill. Same value as the floodlit mown-light band.

### Secondary
- **Trophy Gold** (gold #7d5f14 daylight / #c9a24a floodlit): leader, active, selected and followed only: active tab label and bar, current nav and dock item, pressed filter, first-place marker, leading scorer rank, "đang diễn ra" chip, commit button, focus ring, text selection. Gold-ink (#ffffff / #1d1606) sits on it; gold-hover (#664d0f / #d8b35d) is the commit hover.

### Tertiary
- **Logo Red** (red #b81f27 daylight / #d7262e floodlit): live status chips, livestream marker, red-card counts, with white text. Red-deep (#fde3e4 / #4b1417) is the error and warning ground, with on-red-deep text (#8f1b20 / #ffd9da).
- **Card Yellow** (yellow-card #f2c230): yellow-card counts and event glyphs only; one value in both zones.

### Neutral
- **Daylight Shell** (shell #f3f5f0): page ground, tab bar, modal sheet, auth inputs. Floodlit shell #0a2e20 grounds the tournament hero.
- **Mown Light / Mown Dark** (turf-a #ffffff / turf-b #eef3ec): the alternating band pair; also inputs, quiet buttons and empty states. Floodlit pair #0e3b29 / #124530.
- **Hover Grass** (turf-hover #e1e9e2 / #165136): row hover, outline-button hover, scrollbar thumb, link underline colour.
- **Hairline** (line #d3ddd2 / #24573f): the only border colour: 1px frames on large blocks, row splits inside home fixture groups and the featured list, the hero stats dividers, outline-button stroke.
- **Dock Grass** (dock #e6ece5 / #071f16): sticky date and round bands, table heads, score plates, segmented trough in daylight; header bar, mobile docks and footer ground when floodlit.
- **Pitch Mist** (muted #4f6a5b / #9fc3ae): secondary text, metadata, idle nav and tab labels, placeholders. Clears 4.5:1 on every ground in its zone, hover included (4.78:1 / 4.81:1).

### Named Rules
**The Two-Zone Rule.** Content surfaces are daylight; the green frame is reserved for chrome (header, docks, footer), the tournament hero, the home media band and the auth aside. A new surface picks a zone and uses the shared token names; it never hard-codes a value from the other set.

**The Signal Colour Rule.** Red appears only when something is live, a red card, or an error. Gold appears only for leader, active or selected state. Neither is used for decoration, headings or section grounds.

**The Badge Tone Rule.** Team-colour initial badges take their fill from `badgeTone()` in `assets/js/render.js`: a light team colour gets dark ink (#06140d); otherwise the colour is darkened in 5% steps until white text clears 4.6:1. Never paint raw team colours behind text.

## Typography

**Display Font:** Barlow Condensed 600/700/800 (with Arial Narrow, sans-serif), self-hosted woff2 with Vietnamese subsets
**Body Font:** Be Vietnam Pro 400/500/600/700 (with system-ui, sans-serif), self-hosted

**Character:** A scoreboard face for facts and a clear Vietnamese-first sans for everything you read. Tabular numerals are set on `body`, so every score and table column aligns.

### Hierarchy
- **Display** (800, fluid 36 to 56px, 1.04, uppercase): the home "Hôm nay có N trận" h2, count in gold; phones clamp(34px, 10vw, 48px). The home hero h1 is 800 at clamp(32px, 3.6vw, 50px), max 26ch, balanced (clamp(30px, 8.6vw, 38px) on phones), followed by the gold Barlow 700 slogan at clamp(20px, 2vw, 26px) and a 16px muted lead (58ch). Hero stats numerals are 800 40px.
- **Headline** (800, fluid 34 to 52px, 1.04, uppercase): home section heads; tournament hero h1 uses 800 at clamp(30px, 3.4vw, 46px), max 32ch, balanced.
- **Title** (800, 28px, uppercase): tournament panel heads (24px under 640px); modal and auth heads 26 to 40px.
- **Band** (700, 17px, +0.03em, uppercase): sticky date and round bands; tabs are 700 at 18px uppercase.
- **Numeral / Team** (700, 19 to 28px, uppercase): kickoff times, scores, points, team names in fixtures.
- **Body** (400, 15px, 1.55): UI prose; lead paragraphs 16px, capped at 44 to 48ch.
- **Label** (600, 12 to 13px, muted): field labels, table heads, metadata, chips. Sentence case, no tracking.

### Named Rules
**The Scoreboard Rule.** If a stadium board would show it (time, score, rank, points, team name, heading), it is Barlow Condensed uppercase. Sentences, labels and controls stay in Be Vietnam Pro, never uppercase.

## Layout

Single shell `min(100% - 32px, 1240px)` on the daylight ground; 24px gutters below 640px, where bands and tables bleed to the screen edge (negative 12px margins) so stripes run full width. Header is a 60px sticky floodlit bar (56px under 900px). Home: floodlit hero (copy beside a three-cell stats frame, stacking at 1080px; stats hidden at 640px and below), then the today column of per-tournament fixture groups beside a 360px sticky "Giải đấu nổi bật" rail (48px gap), stacking at 1080px; sections pad 56px vertically (44px on phones); league grid 4 to 3 to 1 columns. Tournament pages: floodlit hero, daylight sticky tab bar under the header, then panels; sticky round/date bands sit under the tabs. Sponsor rails occupy 200px side columns up to a 1520px shell and drop below content at 1200px.

Breakpoints: 1200 (sponsor rails stack), 1080 (single column, icon-only search), 900 (bottom dock nav of five items, 64px plus safe area; header links collapse to a menu; fixtures reflow to time/group/result over teams over pitch), 640 (edge-bleed lists, type step-down, modal becomes a bottom sheet), 600 (discipline table drops a column).

Spacing rhythm: 8 / 12 / 16 inside rows, 24 to 28 between blocks, 48 to 56 between sections.

## Elevation & Depth

Flat. There are no box-shadows, glows or gradients anywhere in the build. Depth is tonal and zonal, with hairline frames: the floodlit green frame against the daylight ground is the largest step; inside each zone dock carries sticky bands and table heads, shell is ground, turf-a / turf-b carry content, turf-hover marks interaction. The only overlay is the modal backdrop `rgb(3 14 9 / .82)`.

### Named Rules
**The Hairline Rule.** Borders are 1px `var(--line)` and nothing else, used to frame large blocks (fixture groups, featured list, league tiles, row lists, club lists, services, tournament fixture lists, table wraps, info lists, discipline grids and summaries, brackets and bracket matches, result events, sponsor cards, the auth dialog, hero stats) and to split rows inside the home fixture groups and featured list. Frames take the 4px radius with overflow hidden. Inputs stay borderless tonal fills; focus is a 2px gold outline; never a shadow.

## Shapes

Tiny radii only: 2px for chips and card glyphs, 3px for score plates, filters and rank markers, 4px (`--r`) for buttons, inputs, images and panels, 6px for the modal (8px top corners as a phone sheet). Band rows are square so stripes tile seamlessly. Circles are reserved for player photos and the live dot.

## Components

### Buttons
- **Primary:** ink fill, shell text, 4px; it inverts by zone. Floodlit (header "Đăng nhập", media-band CTA in Barlow 20px uppercase): off-white fill, hover pure white. Daylight (Google auth, 48px): dark ink fill, hover pitch green with white text.
- **Commit:** gold fill, gold-ink text, 52px tall, Barlow 20px uppercase; the auth submit. Hover gold-hover.
- **Quiet / icon:** turf-a square 40px, 4px; hover steps to turf-b.
- **Hero pair (`.hx-btn`):** 46px tall, Barlow 18px uppercase, 4px. Primary is gold fill and stroke with gold-ink text, hover gold-hover; outline is a 1px line stroke with ink text, hover turf-hover. On phones they share the row at 42px / 15px. The featured rail's "Xem toàn bộ N giải" is a full-width outline button.
- **Text link action:** ink, 600, underline offset 3px in turf-hover.

### Chips
- **Style:** 12px 600 Be Vietnam Pro, 3px 8px padding, 2px radius, turf-b ground, muted text.
- **State:** `live` red with a 6px white dot; `on` gold; `done` dock; `stream` bare ink text.

### Filters and segmented controls
- Filter pills turf-a / muted, 3px radius; hover turf-b / ink; pressed gold / gold-ink.
- Segmented toggles sit in a dock trough with 3px inset; active segment turf-b / ink.

### Inputs / Fields
- **Style:** borderless turf-a fill, 48px, 4px radius, 16px text, muted placeholder, label above in 13px 600 muted.
- **Focus:** 2px gold outline.
- **Error:** red-deep message block with on-red-deep text.

### Navigation
- **Header:** floodlit dock bar; brand "4S" ink + "MEDIA" gold in Barlow 800; links muted 15px, hover ink on turf-a, current gold.
- **Tabs:** sticky on the daylight shell, Barlow 18px uppercase muted; active gold with a 3px gold underline bar.
- **Mobile dock (<900px):** fixed five-up floodlit dock, 22px icons over 12px 600 labels, current gold.

### Home Hero
Floodlit band (it redeclares the floodlit tokens on `.hx-hero`): SEO h1, gold slogan "Trọn vẹn từng khoảnh khắc.", muted lead, the hero button pair, and a `dl` of three stats (tournaments, teams, matches updated) in a hairline frame split by vertical hairlines.

### Fixture Groups and Featured Rail
Today's fixtures are grouped per tournament: each `.hx-group` is a white hairline frame whose head is a dock row (32px logo, 15px 600 name clamped to two lines, muted count, chevron) over a hairline, with fixture rows on one white fill split by hairlines and hovering to turf-hover. The sticky "Giải đấu nổi bật" rail is the same frame: 40px logo, name, muted dates, then a foot of state chip, 4px progress bar on dock with a gold fill, and a Barlow "N/M trận" count, closed by the outline "see all" button.

### Mown Band List (signature)
Inside their hairline frames, tournament lists (fixtures, standings, scorers, cards, squads, info rows) and search results, menus and home row lists alternate turf-a / turf-b with zero gap, hovers to turf-hover, and is headed by a sticky dock band. Table heads are dock with 12px muted labels. Fixture rows: Barlow time over muted date, team badges + uppercase names, scores in a dock score plate, status chip. Leader is marked in gold (rank tile or rank numeral), not by colouring the whole row.

### Motion
One moment: home fixture rows "mow" in with `clip-path: inset(0 100% 0 0)` to full over 0.5s `cubic-bezier(.2,.7,.2,1)`, staggered 50ms up to 200ms, only under `prefers-reduced-motion: no-preference`. Everything else is 0.15s colour/background transitions, a 3px arrow nudge on "xem thêm", a 1.04 image zoom on league covers, and modal fade/rise (0.18s / 0.24s). Reduced motion collapses all durations.

## Do's and Don'ts

### Do:
- **Do** put data on the daylight ground and keep the deep green for the frame (header, hero, media band, footer, docks, auth aside).
- **Do** frame large blocks with a 1px `line` hairline at 4px radius.
- **Do** inside a frame, either alternate turf-a / turf-b with no gap or split one fill with hairlines; never both.
- **Do** head grouped lists with a sticky dock band in Barlow 17px uppercase.
- **Do** set times, scores, ranks, points, team names and headings in Barlow Condensed uppercase with tabular numerals.
- **Do** keep red for live, livestream, red cards and errors; gold for leader, active and selected.
- **Do** run team colours through `badgeTone()` before placing text on them.
- **Do** bleed bands to the screen edge on phones.

### Don't:
- **Don't** use any border other than 1px `var(--line)`, or any box-shadow.
- **Don't** add glows, neon accents or decorative gradients.
- **Don't** add hairlines to small controls, inputs or chips; only blocks and the outline button carry one.
- **Don't** turn content surfaces green again or hard-code one zone's hex inside the other.
- **Don't** use radii above 4px on controls or 6px on sheets.
- **Don't** add a second entrance animation; the mow reveal is the only one.
- **Don't** set labels or body copy in uppercase or with tracking.
