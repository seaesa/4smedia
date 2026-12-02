---
name: 4S Media
description: Floodlit-turf tournament data and livestream portal for amateur football in Đà Nẵng
colors:
  turf-a: "#0e3b29"
  turf-b: "#124530"
  turf-hover: "#165136"
  shell: "#0a2e20"
  dock: "#071f16"
  ink: "#f3f5ee"
  muted: "#9fc3ae"
  red: "#d7262e"
  red-deep: "#4b1417"
  gold: "#c9a24a"
  gold-ink: "#1d1606"
  yellow-card: "#f2c230"
typography:
  display:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(44px, 7.2vw, 84px)"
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

The night pitch is the ground. Every page sits on dark turf green, and every list, table, schedule, squad and menu is a run of two-tone mown bands laid edge to edge. Structure comes from tone steps between greens, never from lines, cards or shadows. Type is floodlight off-white; numbers, times, team names and headings are set in tall condensed uppercase like a stadium scoreboard.

Density is operational: phone-first, one tap to today's match, score and standings. Colour beyond green is scarce and semantic. Logo red means something is live, a red card or an error; logo gold means leader, active or selected. The system refuses the white-card score app and the neon-on-black dashboard.

**Key Characteristics:**
- Flat turf fills in five close greens; depth by tone, not elevation.
- Alternating mown bands carry every list, with no gaps and no dividers.
- Barlow Condensed uppercase for anything a scoreboard would show; Be Vietnam Pro for UI prose.
- Tabular numerals site-wide.
- Red and gold are signals, not decoration.

## Colors

A narrow band of deep turf greens with floodlight ink, plus two logo accents held back for meaning.

### Primary
- **Floodlight Ink** (ink): all primary text, the solid primary button fill, and the badge backing behind team logos.

### Secondary
- **Trophy Gold** (gold): leader, active, selected and followed only: active tab label and underline, current nav item, pressed filter, first-place marker, leading scorer rank, "đang diễn ra" chip, commit button, focus ring, text selection. Gold-ink sits on it.

### Tertiary
- **Logo Red** (red): live status chips, livestream marker, red-card counts. Deep red (red-deep) is the tinted ground for error and warning messages.
- **Card Yellow** (yellow-card): yellow-card counts and event glyphs only.

### Neutral
- **Shell Turf** (shell): page ground, tab bar, modal sheet.
- **Mown Light / Mown Dark** (turf-a / turf-b): the alternating band pair; also inputs, quiet buttons, empty states, the home leagues and media section grounds.
- **Hover Turf** (turf-hover): row hover, scrollbar thumb, link underline colour.
- **Dock Turf** (dock): header, mobile dock, sticky date/round bands, table heads, score plates, segmented-control trough.
- **Pitch Mist** (muted): secondary text, metadata, idle nav and tab labels, placeholders.

### Named Rules
**The Signal Colour Rule.** Red appears only when something is live, a red card, or an error. Gold appears only for leader, active or selected state. Neither is used for decoration, headings or section grounds.

**The Badge Tone Rule.** Team-colour initial badges take their fill from `badgeTone()` in `assets/js/render.js`: a light team colour gets dark ink (#06140d); otherwise the colour is darkened in 5% steps until white text clears 4.6:1. Never paint raw team colours behind text.

## Typography

**Display Font:** Barlow Condensed 600/700/800 (with Arial Narrow, sans-serif), self-hosted woff2 with Vietnamese subsets
**Body Font:** Be Vietnam Pro 400/500/600/700 (with system-ui, sans-serif), self-hosted

**Character:** A scoreboard face for facts and a clear Vietnamese-first sans for everything you read. Tabular numerals are set on `body`, so every score and table column aligns.

### Hierarchy
- **Display** (800, fluid 44 to 84px, 1.04, uppercase): the home "today" headline only; on phones clamp(44px, 14vw, 64px).
- **Headline** (800, fluid 34 to 52px, 1.04, uppercase): home section heads; tournament hero h1 uses 800 at clamp(30px, 3.4vw, 46px), max 32ch, balanced.
- **Title** (800, 28px, uppercase): tournament panel heads (24px under 640px); modal and auth heads 26 to 40px.
- **Band** (700, 17px, +0.03em, uppercase): sticky date and round bands; tabs are 700 at 18px uppercase.
- **Numeral / Team** (700, 19 to 28px, uppercase): kickoff times, scores, points, team names in fixtures.
- **Body** (400, 15px, 1.55): UI prose; lead paragraphs 16px, capped at 44 to 48ch.
- **Label** (600, 12 to 13px, muted): field labels, table heads, metadata, chips. Sentence case, no tracking.

### Named Rules
**The Scoreboard Rule.** If a stadium board would show it (time, score, rank, points, team name, heading), it is Barlow Condensed uppercase. Sentences, labels and controls stay in Be Vietnam Pro, never uppercase.

## Layout

Single shell `min(100% - 32px, 1240px)`; 24px gutters below 640px, where bands and tables bleed to the screen edge (negative 12px margins) so stripes run full width. Header is a 60px sticky dock bar (56px under 900px). Home: today column beside a 360px "đang diễn ra" rail (48px gap), stacking at 1080px; sections pad 56px vertically (44px on phones); league grid 4 to 3 to 1 columns. Tournament pages: hero, sticky tab bar under the header, then panels; sticky round/date bands sit under the tabs. Sponsor rails occupy 200px side columns up to a 1520px shell and drop below content at 1200px.

Breakpoints: 1200 (sponsor rails stack), 1080 (single column, icon-only search), 900 (bottom dock nav of five items, 64px plus safe area; header links collapse to a menu; fixtures reflow to time/group/result over teams over pitch), 640 (edge-bleed lists, type step-down, modal becomes a bottom sheet), 600 (discipline table drops a column).

Spacing rhythm: 8 / 12 / 16 inside rows, 24 to 28 between blocks, 48 to 56 between sections.

## Elevation & Depth

Flat. There are no box-shadows, glows or gradients anywhere in the build. Depth is tonal: dock (darkest) for chrome and sticky bands, shell for ground, turf-a / turf-b for content, turf-hover for interaction. The only overlay is the modal backdrop `rgb(3 14 9 / .82)`.

### Named Rules
**The No-Line Rule.** Separation is a change of green, never a border, divider, card outline or shadow. Inputs are borderless turf fills; focus is a 2px gold outline.

## Shapes

Tiny radii only: 2px for chips and card glyphs, 3px for score plates, filters and rank markers, 4px (`--r`) for buttons, inputs, images and panels, 6px for the modal (8px top corners as a phone sheet). Band rows are square so stripes tile seamlessly. Circles are reserved for player photos and the live dot.

## Components

### Buttons
- **Primary:** ink fill, shell text, 4px; hover lifts to pure white. Used for "Đăng nhập", Google auth, home CTA (Barlow 20px uppercase).
- **Commit:** gold fill, gold-ink text, 52px tall, Barlow 20px uppercase; the auth submit. Hover #d8b35d.
- **Quiet / icon:** turf-a square 40px, 4px; hover steps to turf-b.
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
- **Error:** red-deep message block with #ffd9da text.

### Navigation
- **Header:** dock bar; brand "4S" ink + "MEDIA" gold in Barlow 800; links muted 15px, hover ink on turf-a, current gold.
- **Tabs:** sticky on shell, Barlow 18px uppercase muted; active gold with a 3px gold underline bar.
- **Mobile dock (<900px):** fixed five-up dock, 22px icons over 12px 600 labels, current gold.

### Mown Band List (signature)
Every list (fixtures, standings, scorers, cards, squads, search results, menus, info rows) alternates turf-a / turf-b with zero gap, hovers to turf-hover, and is headed by a sticky dock band. Table heads are dock with 12px muted labels. Fixture rows: Barlow time over muted date, team badges + uppercase names, scores in a dock score plate, status chip. Leader is marked in gold (rank tile or rank numeral), not by colouring the whole row.

### Motion
One moment: home fixture rows "mow" in with `clip-path: inset(0 100% 0 0)` to full over 0.5s `cubic-bezier(.2,.7,.2,1)`, staggered 50ms up to 200ms, only under `prefers-reduced-motion: no-preference`. Everything else is 0.15s colour/background transitions, a 3px arrow nudge on "xem thêm", a 1.04 image zoom on league covers, and modal fade/rise (0.18s / 0.24s). Reduced motion collapses all durations.

## Do's and Don'ts

### Do:
- **Do** separate every list row by alternating turf-a and turf-b with no gap.
- **Do** head grouped lists with a sticky dock band in Barlow 17px uppercase.
- **Do** set times, scores, ranks, points, team names and headings in Barlow Condensed uppercase with tabular numerals.
- **Do** keep red for live, livestream, red cards and errors; gold for leader, active and selected.
- **Do** run team colours through `badgeTone()` before placing text on them.
- **Do** bleed bands to the screen edge on phones.

### Don't:
- **Don't** use borders, dividers, outlined cards or box-shadows to separate content.
- **Don't** add glows, neon accents or decorative gradients.
- **Don't** put white cards on the turf ground.
- **Don't** use radii above 4px on controls or 6px on sheets.
- **Don't** add a second entrance animation; the mow reveal is the only one.
- **Don't** set labels or body copy in uppercase or with tracking.
