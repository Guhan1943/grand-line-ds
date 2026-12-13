# UI audit against the reference dashboard (Dec 2026)

Reference: a language-learning dashboard shot on Dribbble, supplied as a screenshot. **Scope decided with the product owner: adopt the reference's layout, not its colours.** Grand Line keeps its own palette (warm graphite / putty chassis, amber ink, yellow primary key, six phase channels), its type and both themes. Its brand name, logo, people photos and illustrations are not used: the product stays Grand Line DSA.

The colour, depth and type rows in the table below are recorded for completeness only. What we take is the layout column: arrangement, hierarchy and component structure.

## What the reference does

| Trait | Reference | Grand Line today (Bench Instrument) |
|---|---|---|
| Canvas | Pale cool grey page, white cards, generous gutters | Warm graphite (dark) / putty (light) chassis, bordered panels |
| Shape | Large radii (about 24px cards, 16px tiles, pill controls) | 6px panels, 4px keys, square chips |
| Depth | Flat white on grey; no borders, no shadows | Raised keys, recessed fields, inset dark glass |
| Navigation | Centred pill group; active item is a black pill | Left-aligned text tabs with a yellow underline |
| Headline | "Welcome back," in light grey, the name in heavy black | "Dashboard" title plus a sentence |
| Numbers | Very large, light-weight figures (143, B1) beside a small two-line label | Mono readouts with denominators |
| Colour | One vivid violet hero card and streak tiles; yellow progress on violet; soft two-tone bars (strong fill plus pale tint) in green, orange and violet; pastel tag pills | Amber ink, yellow RUN key, cyan signal, six channel colours on dark glass |
| Primary action | Full-width black button | Yellow raised key |
| Progress | Labelled two-tone bars, "8/20" counters, % badges | Segmented progress tracks, mono n/m |
| Lists | Grey rounded rows with a round icon button at the end; locked or future items are muted | Bordered rows with chevrons and uppercase stamps |
| Streak | Week strip of square day tiles: filled violet with a bolt for active days, grey letters for the rest | A 12-week oscilloscope trace |
| Tasks | Icon circle, small count label above the task name, a value chip on the right | Not present |
| Empty or future | Dashed tile ("Coming soon") | Muted dash |
| Type | Geometric sans throughout; small sentence-case labels, no uppercase engraving | DM Sans + mono; uppercase engraved legends |

## Gaps by page

- **Dashboard.** It needs the reference's structure: greeting, phase switcher (the reference's language tabs), a "current course" card with a violet hero tile and muted follow-on rows, a level/mastery card with two-tone assessment bars, a progress table, and a right column with the activity streak, today's plan and a recommendation. The single dark display with its ruler and on-deck list is replaced by that grid. The 12-week trace moves to the Activity page.
- **Header and navigation (all pages).** It needs the centred pill group with a filled active pill and round icon buttons on the right.
- **Curriculum, topic and practice lists.** Rows should become filled tiles with round end buttons, and phase filters become segmented tabs.
- **Quizzes.** The list uses segmented phase tabs and the card anatomy. The stepper stays as it is.
- **Lessons.** The reading layout stays.
- **Activity.** It gets the same week strip and card anatomy as the dashboard rail.
- **Java lab and visualizer.** These stay as they are; they are already tool layouts.
- **Forms (login, register, account, filters).** These stay, apart from the phase segmented tabs.

## What changes (layout only)

1. **Header.** Brand on the left, the primary navigation as a centred pill group whose active item is a filled pill, and round icon buttons on the right.
2. **Dashboard grid.** The main area is two columns (content plus a 340px right rail):
   - a two-tone greeting;
   - a phase switcher (segmented tabs);
   - a current-topic card (a highlighted hero tile plus follow-on rows) beside a mastery card (a big figure plus a 2×2 grid of labelled assessment bars and a dashed "up next" tile);
   - a topics-in-progress table;
   - in the rail: an activity card (big figure plus a 7-day strip), today's plan (task rows with count chips plus a full-width primary button) and a recommendation card.
3. **Card anatomy everywhere.** A title on the left, a round icon button on the right, and rows as filled tiles with a round end button.
4. **Segmented phase tabs** replace phase selects and chip rows on the curriculum, practice and quizzes pages.

## Kept

- **Behaviour:** live filters, keyboard stepping, the quiz stepper, view transitions and reduced-motion handling all stay unchanged.
- **Type:** DM Sans stays, because the reference is a geometric sans and no font downloads are allowed.
- **Contrast:** at least 4.5:1 for text, and pastel pills use dark text.
- **Colours:** the Bench Instrument palette, tokens and both themes are unchanged, and the yellow key stays the single primary.
