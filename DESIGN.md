---
name: Grand Line DSA
description: Structured Java DSA self-study, built as a bench instrument that reads an algorithm's state and a learner's work as signals.
colors:
  chassis: "#1b1a17"
  faceplate: "#23211d"
  faceplate-raised: "#2c2a25"
  ink: "#ece8df"
  ink-muted: "#aaa498"
  hairline: "rgba(236, 232, 223, 0.12)"
  hairline-strong: "rgba(236, 232, 223, 0.24)"
  amber-ink: "#e9c46a"
  run-key: "#f0c23a"
  run-key-hover: "#f7d35f"
  run-key-ink: "#17180f"
  signal-cyan: "#4cc8da"
  ok: "#86c873"
  error: "#f08b7f"
  display-glass: "#0a0f0e"
  display-ink: "#dcebe2"
  display-dim: "#8ea198"
  display-graticule: "rgba(220, 235, 226, 0.08)"
  ch1: "#b8932a"
  ch2: "#0e9fb8"
  ch3: "#5a9f48"
  ch4: "#8f7bd8"
  ch5: "#d9772f"
  ch6: "#d4528a"
  light-chassis: "#dcd8cd"
  light-faceplate: "#f4f1ea"
  light-faceplate-raised: "#e9e5db"
  light-ink: "#1c1f1d"
  light-ink-muted: "#4c534d"
  light-amber-ink: "#6a4d00"
  light-signal-cyan: "#0a6370"
  light-ok: "#2f6f22"
  light-error: "#a3261c"
  light-ch1: "#a8800e"
  light-ch2: "#0083a8"
  light-ch3: "#3f7f31"
  light-ch4: "#6f5cc0"
  light-ch5: "#c4701c"
  light-ch6: "#b8336f"
typography:
  display:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(38px, 5.4vw, 64px)"
    fontWeight: 760
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(28px, 3.2vw, 38px)"
    fontWeight: 720
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.72
  body-small:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  legend:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "0.09em"
  readout:
    fontFamily: "ui-monospace, SF Mono, Cascadia Mono, DejaVu Sans Mono, Menlo, Consolas, monospace"
    fontSize: "clamp(22px, 2.2vw, 28px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  mono-tag:
    fontFamily: "ui-monospace, SF Mono, Cascadia Mono, DejaVu Sans Mono, Menlo, Consolas, monospace"
    fontSize: "10px"
    fontWeight: 700
    lineHeight: 1.3
  code:
    fontFamily: "ui-monospace, SF Mono, Cascadia Mono, DejaVu Sans Mono, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  stamp: "3px"
  key: "4px"
  panel: "6px"
spacing:
  gutter: "clamp(16px, 2vw, 32px)"
  panel-gap: "clamp(14px, 1.5vw, 22px)"
  panel-pad: "clamp(14px, 1.6vw, 22px)"
  page-stack: "34px"
  page-max: "76rem"
  workspace-max: "108rem"
  lesson-measure: "35em"
components:
  button-primary:
    backgroundColor: "{colors.run-key}"
    textColor: "{colors.run-key-ink}"
    rounded: "{rounded.key}"
    padding: "0 15px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.run-key-hover}"
  button-secondary:
    backgroundColor: "{colors.faceplate-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "0 15px"
    height: "42px"
  step-key:
    backgroundColor: "{colors.faceplate-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "0 10px"
    height: "42px"
    width: "44px"
  step-key-run:
    backgroundColor: "{colors.run-key}"
    textColor: "{colors.run-key-ink}"
    rounded: "{rounded.key}"
    padding: "0 16px"
    height: "42px"
  panel:
    backgroundColor: "{colors.faceplate}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  display-window:
    backgroundColor: "{colors.display-glass}"
    textColor: "{colors.display-ink}"
    rounded: "{rounded.panel}"
  field:
    backgroundColor: "{colors.chassis}"
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    height: "42px"
  stamp:
    textColor: "{colors.ink-muted}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.stamp}"
    padding: "2px 7px"
  nav-link:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.key}"
    padding: "0 10px"
    height: "44px"
  nav-link-current:
    backgroundColor: "{colors.faceplate-raised}"
    textColor: "{colors.ink}"
---

# Design System: Grand Line DSA

## Overview

**Creative North Star: "The Bench Instrument"**

The workspace is a logic analyzer and oscilloscope front panel. A warm graphite chassis (warm putty in light) holds matte faceplate panels; live state appears in dark graticule display windows; one yellow RUN key starts the main action; every measured number is a tabular readout; finished and in-progress work carries a stamped mark. Each curriculum phase is a probe channel with a fixed colour.

Density is high and orderly: hairline rules divide content, and depth comes from tone, keys that sit proud and fields that sit recessed. Shadows are not used to make things float. The system refuses the category default of equal stat cards, rounded white tiles and a teal accent. Both themes keep the same hierarchy, and display windows stay dark in both.

**Key Characteristics:**
- Graphite or putty chassis, faceplate panels, 6px corners, hairline borders.
- Dark graticule display windows for live state (next lesson, activity trace, quiz result, code), in both themes.
- One yellow RUN key per view; amber ink for every other interactive element.
- Monospace tabular readouts for measured numbers, dates and channel tags. Everything else is DM Sans.
- Six fixed phase channels (CH1 to CH6), always labelled, never identified by colour alone.
- One stepping grammar for every stepper: front-panel keys plus ← → Home End Space.

## Colors

A warm neutral instrument palette with one yellow key, amber ink, a cyan signal and six probe-channel colours. Every role has a dark and a light value. The dark value is the `:root` default; the light value comes from `[data-theme="light"]` or `prefers-color-scheme: light`.

### Primary
- **RUN Key Yellow** (run-key; `--key`, the same in both themes): fills only the primary key (`.button-primary`, `.step-key-run`), the selected quiz option's number key, the current-nav underline and text selection. It always carries dark run-key ink.
- **Amber Ink** (amber-ink, dark / light-amber-ink, light; variable `--accent-teal`): the colour for links, action links, chevrons, "studied" and "completed" stamps, answered quiz positions and focus-adjacent emphasis. The variable name is legacy and now holds amber. Use `var(--accent-teal)` for interactive ink, and never put teal back in it.
- **Focus Ring** (`--ring`): the key yellow in dark and light-amber-ink in light. The ring is 2px solid with a 3px offset everywhere, and 1px on fields.

### Secondary
- **Signal Cyan** (signal-cyan / light-signal-cyan; `--accent-cyan`): reserved for the activity-trace line, the lesson-position ruler fill, the Java Lab current-step highlight and its step count. It is not an interactive colour.

### Tertiary: Phase Channels
- **CH1 to CH6** (`--ch1`…`--ch6`; dark values validated on #23211d, light values on #f4f1ea, all categorical checks pass): one channel per curriculum phase, in fixed order (Foundations, Data Structures, Algorithms, Design Paradigms, Complexity, Techniques). Each is passed in as `--lane` and used for channel-tag borders, lane segments (20% tint for the track, full colour for the fill) and domain index tags.

### Neutral
- **Chassis** (chassis / light-chassis; `--background`): the page ground behind panels.
- **Faceplate** (faceplate / light-faceplate; `--surface`): panels, the header, list cards and the quiz stage.
- **Raised Faceplate** (`--surface-raised`): secondary keys, row hover, the current nav link and inline code.
- **Ink / Muted Ink** (`--foreground`, `--muted`): text, and secondary text plus legends.
- **Hairlines** (`--border`, `--border-strong`): every divider and panel edge. Use strong hairlines on keys, fields and stamps.
- **Display Glass** (display-glass, display-ink, display-dim, display-graticule): these exist only inside display windows and do not change with theme.
- **OK / Error** (`--ok`, `--error`): pass and mastered marks, and failures and validation errors.

### Named Rules
**The One Key Rule.** Each view has at most one yellow key. Every other action is a secondary key or an amber link.

**The Reserved Cyan Rule.** Cyan means signal, either the measured trace or the CH2 channel. It never marks a link, a button or a selection.

**The Fixed Channel Rule.** Phase n is always `--ch{n}`, in every surface. A channel colour always appears with its `CH n` tag and the phase name.

## Typography

**Body Font:** DM Sans (self-hosted `/fonts/dm-sans-latin.woff2`, variable 100–1000, with ui-sans-serif, system-ui).
**Mono Font:** the system stack `--font-mono` (ui-monospace, SF Mono, Cascadia Mono, DejaVu Sans Mono, Menlo, Consolas).

**Character:** One humanist grotesk carries every word, using heavy weights (650–760) and tight tracking for headings. The monospace stack is reserved for numbers and machine text, which makes readouts look like instrument output. Constraint: the user declined downloading any other fonts, so do not add a display or mono webfont.

### Hierarchy
- **Display** (760, clamp(38px, 5.4vw, 64px), 1.02, -0.04em): the home hero only.
- **Headline** (720, clamp(28px, 3.2vw, 38px), 1.1): page `h1`. The dashboard's main-display lesson title goes larger (clamp(28px, 3.6vw, 46px), max 24ch) because it is the one decision on that page.
- **Title** (650–700, 16–18px): panel and section `h2`.
- **Body** (400, 15px, 1.72): lesson prose. Each prose element is capped at the 35em lesson measure (about 68–70 characters). Page lede text is 15px/1.65 at max 68ch.
- **Body small** (13–14px, 1.55–1.6): rows, captions, list metadata.
- **Legend** (650, 11px, 0.09em, uppercase): an engraved label for a control or a readout (readout `dt`, filter labels, "On deck", speed select). It is never placed above a page heading.
- **Readout** (mono 600, 22–28px on the dashboard, 24px on list pages, 12–13px inline, tabular): every measured number. Denominators sit in a `<small>` in muted ink at the same size.
- **Mono tag** (mono 700, 10–11px, often uppercase): channel tags, stamps, dates, quiz position numbers, filter counts.

### Named Rules
**The Readout Rule.** Every measured number (counts, minutes, n/m, scores, dates) is set in `--font-mono` with tabular figures. Prose and labels never use mono.

**The Fixed Measure Rule.** Lesson prose never runs wider than `--lesson-measure` (35em). Code, tables and problem lists may use the full column width.

## Layout

The page sits in a `--workspace-max` (108rem) frame with a `--workspace-gutter` margin. Content pages center a `--page-max` (76rem) stack with a 34px gap (27px at 760px and below). Lesson and Java Lab pages widen the frame to 132rem.

The dashboard layout follows a reference dashboard chosen by the product owner (layout only; the palette stays Bench Instrument). It runs at most 84rem wide:

- **Greeting:** a two-tone h1, with "Welcome back," at weight 300 in muted ink and the name at 720.
- **Grid:** a main column beside a right rail, `minmax(0, 1fr) minmax(280px, 340px)`.
- **Main column:** two equal columns. A full-width phase segmented tab row switches the two cards under it, Your course and Mastery. Your course is a hero tile in the phase lane tint plus up to three follow-on rows. Mastery is a big light-weight figure plus a 2×2 grid of meter tiles and a dashed "next check" tile. Below them is a full-width Recently opened table.
- **Rail:** Activity (a big figure plus a 7-day strip of square day tiles, with active days on the yellow key colour), Today's plan (three task rows with round icons, count chips and a full-width primary key), then a Java Lab card.
- **Breakpoints:** at 1180px the rail drops below the main column, and at 760px the main column becomes one column.

The 12-week trace and the phase lanes live on the Activity page.

Every other content page uses the same layout through shared classes in `globals.css`:

- **`.page-wide` + `.page-grid`:** the 84rem page with a main column (`.page-main`) and a 340px right rail (`.page-rail`). The rail drops below at 1180px and becomes an auto-fit grid of cards.
- **Main column:** the page's real work: the phase cards on Curriculum, core lessons and challenges on a topic, the trace and mastery on Activity, filters and catalog cards on Practice and Quizzes, the quiz stepper, saved experiments, notifications, bookmarks, notes and account forms.
- **Rail:** a summary card led by a `.big-figure` (lessons done, challenges completed, checks passed, best score, unread count), then `.meter-grid` / `.meter-tile` readouts and one or two follow-up cards (Continue, Knowledge check, By difficulty, Templates, More).
- **Not changed:** the lesson reader and the Java Lab keep their own tool layouts; they only take the card radius and tile rows. The practice challenge page keeps its task-beside-editor workspace.

Lessons use three columns at ≥1040×520: an outline rail (clamp 171–248px), a reading column that scrolls inside its own panel, and a companion rail (clamp 224–308px). Below that, the heading becomes sticky and the rails collapse behind disclosure toggles. Below 768px it becomes a single column with no panel chrome.

The header is sticky at 64px. Above 960px it is a three-column grid: the brand on the left, the primary navigation centred as a pill tray whose active tab is a filled foreground pill (it slides to the new tab during page transitions), and round 42px icon buttons on the right. At 960px and below it is static and stacks into two rows. At 560px and below the primary nav becomes a tab bar of 54px keys with the icon above the label.

Spacing is set per component rather than from a fixed scale. Panel padding is clamp(14px, 1.6vw, 22px), the gap between panels is clamp(14px, 1.5vw, 22px), and rows are 48–64px tall, separated by hairlines. All touch targets are at least 44px.

## Elevation & Depth

Depth comes from physical metaphor rather than float. Panels are flat with a hairline border. Keys sit proud of the panel, fields sit recessed into it, and display windows are inset glass. No component uses a drop shadow to lift itself off the page.

### Shadow Vocabulary
- **Key depth** (`--key-depth`: `inset 0 -2px 0 rgba(0,0,0,.22), 0 1px 1px rgba(0,0,0,.18)`; lighter in the light theme): primary, secondary and step keys and quiz number keys. Pressing a key removes the shadow and shifts it down 1px.
- **Recess** (`--recess`: `inset 0 1px 2px rgba(0,0,0,.18)`): every text input, select and textarea.
- **Glass inset** (`inset 0 1px 3px rgba(0,0,0,.5)`, with a 1px black border): display windows.
- **Lamp glow** (`0 0 8px` of the lamp colour): status lamps inside a display window only.

### Named Rules
**The Proud and Recessed Rule.** Controls you press sit proud. Fields you type into sit recessed. Everything else is flat.

## Shapes

Corners are tight and machined, in three steps. Panels and display windows use 6px. Keys, fields, rows and inline chips use 4px. Stamps, channel tags and segments use 3px or less.

Exceptions come from the dashboard layout:
- Dashboard cards use 18px (14px on mobile), with 12px inner tiles.
- The nav tray and segmented tabs are pills.
- Card actions and task icons are circles.
- Status lamps and the notification dot are also round. Borders are 1px hairlines; stamps and channel tags use a 1.5px rule so they read as printed marks. The quiz result stamp is rotated -4deg like a rubber stamp.

## Components

**Segmented tabs** (`.segmented` / `.segmented-item`, in globals.css) are a pill tray of equal options. The selected option is a raised surface pill. They work as `role="tab"` buttons (the dashboard phase switcher, with arrow, Home and End keys), as anchor links (curriculum "Jump to phase") and as radio labels inside a live filter form (Quizzes phase, Practice difficulty), where they apply at once. Phase options carry a `--lane` dot and use `getPhaseShortTitle()` for the label, with the full title as the accessible name.


### Buttons (front-panel keys)
- **Shape:** 4px radius, min-height 42px (46px for the dashboard RUN key), 13px/700 label, 9px gap for an icon.
- **Primary (RUN):** key yellow fill, a border of the key mixed 70% with black, run-key ink, key depth. On hover it brightens to run-key-hover.
- **Secondary:** raised faceplate fill, strong hairline, ink text. On hover the border reaches 40% ink and the fill gets a 6% ink wash. Inside a display window, secondary keys turn dark glass (#1a2421, display-ink).
- **Press / Disabled:** press removes the shadow and shifts the key down 1px (with brightness .9 when motion is allowed). Disabled keys drop to 55% opacity with no shadow.

### Step Keys
These are the stepping cluster shared by the home hero trace, the visualizer and the quiz stage: `.step-keys` holding 44×42px `.step-key` icon keys (back, forward) around one `.step-key-run`. An optional speed select carries a legend label. Disabled keys drop to 40% opacity.

**Keyboard grammar** (every stepper must honour it, and ignore keys typed into fields via `isTypingTarget`): ← → step; Home/End jump to the first/last step; Space runs or pauses (visualizer); 1–n choose an option and Enter or → goes to the next question (quiz); arrows move the activity-trace cursor (PageUp/PageDown move a week).

### Display Window
Dark glass (display-glass) with a 24px graticule drawn in display-graticule, a 1px black border, a 6px radius and the glass inset. It stays dark in both themes. Text inside uses display-ink and display-dim. Use it for live state only: the next lesson, the activity trace, the hero trace, the quiz result, and code blocks.

### Readouts
A legend `dt` above a mono `dd.readout`, often with a muted denominator `<small>` and a 12px caption. On the dashboard the readouts stack in a faceplate column divided by hairlines. On list pages (practice, quizzes) they form a horizontal strip of cells with inline-start hairlines.

### Stamps
Mono 700, 10–11px, uppercase, 1.5px border, 3px radius, centred, min-width 4.5–6.5rem so a column of stamps aligns. Colour follows state: muted for not started, amber for attempted or in progress, amber ink for completed or studied, ok for passed or mastered, error for failed. Every stamp prints its state as a word.

### Phase Lanes / Channel Tags
Each lane row has three parts: a `CH n` tag (1.5px `--lane` border, mono 10px) followed by the phase name, a strip of 18px segments with one per topic, and a mono `done/total` readout. A segment shows a 20% lane tint for the track and a full-lane fill for progress. Mastered topics get a 2px ink inset ring. On hover or focus a segment scales up 1.25× vertically and shows an ink tooltip.

### Activity Trace
This is a 12-week logic signal in a display window. Study minutes are drawn as a cyan step line over a 14% cyan area, lesson completions as yellow diamonds and quiz submissions as magenta triangles. The cursor is a dashed yellow vertical line. Month ticks and the scale are mono 10–11px in display-dim. The cursor readout under the window uses a mono date and DM Sans text. A visible key explains each mark, and a disclosure offers the same data as a table.

### Inputs / Fields
- **Style:** strong hairline, 4px radius, a fill of 70% chassis and 30% faceplate, recess shadow, 42px min height on filter bars.
- **Hover / Focus:** on hover the border reaches 34% ink. On focus-visible a 2px ring appears at 1px offset. The caret takes the ring colour.
- **Error:** an error-coloured border, plus an alert tinted 8% error.
- **Live filters:** filter forms apply themselves after a short pause. The submit key is a no-script fallback and is hidden when `data-live` is set. A mono 12px status line and a mono count report the results.

### Quiz Stepper
One question at a time sits on a faceplate stage (6px, stage-in motion). Above it is a strip of 36px mono position keys: answered positions get an amber 22% wash and the current one is inverted ink. Options are 52px rows with a 28px number key that turns into the yellow key when selected. A review sheet lists every answer, and missing ones are flagged in error. The result is a display window containing a mono score, a rotated PASS/FAIL stamp and a tape of per-question cells (green or red at 20%).

### Navigation
The faceplate header carries a hairline bottom shadow. Links are 44px, 13px/550 and muted, with a 4px radius. On hover and on the current page a link gets the raised faceplate, a hairline and ink. The current link also shows a 2px yellow underline and an amber icon. Secondary destinations sit behind a "More" key. On phones the nav becomes a 5–6 column tab bar.

### Cards and Tiles
- **Card (`.card`):** the faceplate with a hairline and an 18px radius (14px at 760px and below). Its header (`.card-header`) has a 20px title on the left and, on the right, a 38px `.round-button`, a `.pill-button` or a `.count-pill`.
- **Tile (`.tile`, and the existing `.topic-row` / `.lesson-row`):** a filled 12px-radius row on the raised faceplate, 54–58px tall, with the title and a muted caption on the left and a round end icon on the right. There are no hairlines between tiles; an 8px gap separates them.
- **Big figure (`.big-figure`):** a weight-300 number, 40–56px, beside a two-line muted label. A denominator is set in `<small>`.
- **Meter tile (`.meter-tile`):** a filled tile holding a label, a readout and a 6px rounded bar in the phase lane colour. A `.dashed-tile` marks something upcoming or a comparison.
- **Soft tag (`.soft-tag`, `.topic-stamp`):** a pill status with a tinted fill (key tint for in progress, ok tint for done). It replaces the outlined stamps in lists.

## Do's and Don'ts

### Do:
- **Do** put live state in a display window and keep it dark in both themes.
- **Do** use one RUN key (`.button-primary` / `.step-key-run`) per view, and secondary keys for everything else.
- **Do** use `var(--accent-teal)` (amber ink) for links and interactive emphasis, and `var(--ring)` for focus.
- **Do** set every measured number in `--font-mono` with tabular figures, with a muted `<small>` denominator.
- **Do** colour phase n with `--ch{n}` and always print its `CH n` tag and phase name beside it.
- **Do** print state as a word on a stamp (IN PROGRESS, MASTERED, PASS), never as a colour alone.
- **Do** reuse `.step-keys` and the ← → Home End Space / 1–n Enter grammar for any new stepper, and skip shortcuts while focus is in a text field.
- **Do** keep lesson prose at the 35em measure and touch targets at 44px or more.
- **Do** use the motion tokens (`--motion-feedback` 120ms, `--motion-reveal` 180ms, `--motion-out`) and respect both `prefers-reduced-motion` and the in-app reduce-motion setting.

### Don't:
- **Don't** use cyan for links, buttons or selection. It belongs to the CH2 channel and the trace signal.
- **Don't** add a second yellow key, or yellow fills beyond the key, the selected number key and the current-nav underline.
- **Don't** use drop shadows to lift panels. Depth is key depth, recess or glass inset only.
- **Don't** place a legend or small caps label above a page or section heading as a kicker.
- **Don't** reassign or reorder channel colours per page.
- **Don't** add webfonts. DM Sans and the system mono stack are the whole type system.
- **Don't** build rows of equal stat cards or rounded white tiles. Measured values go in a readout column or strip.
- **Don't** hard-code hex values in new modules when a token exists. Display-window colours are the only literals allowed.
