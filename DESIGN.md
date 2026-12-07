---
name: Grand Line DSA
description: Structured Java DSA self-study with interactive visualizations.
colors:
  deep-sea: "#071119"
  elevated-sea: "#0b1b25"
  surface: "rgba(15,32,43,.66)"
  surface-raised: "rgba(17,39,51,.84)"
  sea-border: "rgba(190,226,238,.13)"
  text: "#edf7f8"
  muted: "#9db4bc"
  navigation-teal: "#77e0c2"
  compass-gold: "#e7c783"
  light-background: "#f3f6f7"
  light-text: "#17252e"
typography:
  display:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(26px, 3vw, 36px)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  body:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "DM Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "9px"
  md: "12px"
  lg: "14px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "22px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.navigation-teal}"
    textColor: "{colors.deep-sea}"
    rounded: "{rounded.sm}"
    padding: "10px 16px"
    typography: "{typography.label}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: "22px"
  chip:
    backgroundColor: "{colors.elevated-sea}"
    textColor: "{colors.muted}"
    rounded: "999px"
    padding: "5px 10px"
---

# Design System: Grand Line DSA

## Overview

**Creative North Star: "The Algorithm Navigator"**

Grand Line DSA is a calm, focused workspace for learners studying data structures and algorithms in Java. The interface should make the next useful action easy to find, keep lesson content readable, and make algorithm state visible through purposeful visualization. The voice is clear and encouraging, with concise technical language.

The visual language follows the current sea-slate theme: dark blue-green surfaces, quiet borders, teal for active learning and gold for wayfinding. A light theme remains available and must preserve the same hierarchy. Use the established theme variables instead of introducing page-specific colors.

**Key Characteristics:**
- Learning-first hierarchy with a clear next action.
- Teal and gold accents used sparingly for status and direction.
- Calm, layered surfaces with readable borders.

## Colors

The dark theme is the default and uses a deep sea background with restrained teal and gold accents; the light theme remains supported.

### Primary
- **Navigation Teal** (#77e0c2): Active controls, progress, and interactive focus in the dark theme.
- **Compass Gold** (#e7c783): Secondary wayfinding accent and current-focus emphasis.

### Secondary
- **Clearwater Cyan** (#79d9ee): Existing secondary accent for visualization and selected data.

### Neutral
- **Deep Sea** (#071119): Dark page background.
- **Elevated Sea** (#0b1b25): Raised dark surface.
- **Sea Glass Surface** (rgba(15,32,43,.66)): Standard dark panel surface.
- **Soft Sea Border** (rgba(190,226,238,.13)): Dividers and panel outlines.
- **Mist Text** (#edf7f8): Main dark-theme text.
- **Muted Mist** (#9db4bc): Secondary dark-theme text.
- **Pale Current** (#f3f6f7): Light page background.
- **Deep Slate Text** (#17252e): Main light-theme text.

## Typography

**Display Font:** DM Sans (system sans-serif fallback)
**Body Font:** DM Sans (system sans-serif fallback)
**Label/Mono Font:** DM Sans for interface labels; monospace is reserved for code and measured values.

**Character:** Friendly and direct. Use comfortable body text and a clear scale between page titles, section headings, controls, and helper text.

### Hierarchy
- **Display** (650, responsive 26–36px, 1.15): Dashboard and page introductions.
- **Section title** (650, 18px, 1.3): Panel and content section headings.
- **Body** (400, 15px, 1.55): Explanations and learning content.
- **Label** (600, 13px, 1.4): Controls and compact metadata.

## Layout

The workspace uses a persistent sidebar and a flexible content area. Dashboard content uses a 12-column desktop grid, two-column tablet composition, and a single-column mobile layout. Preserve comfortable reading widths and avoid horizontal overflow. Keep primary actions near the content they affect.

## Elevation & Depth

Use tonal surface changes and a complete border to distinguish panels. The current workspace shadow is reserved for overlays and persistent shell surfaces; ordinary cards should not stack broad shadows on top of borders. Glass blur belongs only to the established shell treatment.

## Shapes

Workspace panels use 12–14px corners; buttons and compact controls use approximately 9–11px corners. Status chips may be pill-shaped. Prefer full outlines and clear focus rings over one-sided accent borders.

## Components

- **Primary action:** Teal-backed, plainly labeled button. Keep its purpose specific and its target easy to reach.
- **Secondary action:** Quiet outlined surface; use when the action is useful but not primary.
- **Panel:** Full border, 12–14px radius, restrained surface contrast, and consistent internal spacing.
- **Status chip:** Concise status words plus a subtle color cue; never rely on color alone.
- **Progress track:** Use only with a clear denominator and accessible value text.
- **Navigation:** Preserve the existing sidebar, active route state, and keyboard focus treatment.

## Do's and Don'ts

- Do make the current lesson and next useful action immediately visible.
- Do derive counts, status, and activity from saved curriculum and learner data.
- Do preserve dark and light theme behavior and visible keyboard focus.
- Do keep Java code and algorithm data in monospace contexts only.
- Don't invent progress, timestamps, or curriculum coverage.
- Don't turn every section into a same-sized icon card.
- Don't add decorative gradients, glass, or shadows to ordinary content surfaces.
- Don't use color as the only way to communicate learning status.
