---
name: "LTA — Life Tracking Assistant"
description: "Minimalist, futuristic SaaS design system built on crisp white surfaces, soft lavender-violet accents, and calm geometric typography."
---

## Overview

LTA (Life Tracking Assistant) is a next-generation personal life operating system with the tagline **"Design Your Days. Build Your Future."** The visual language is **minimalist futuristic SaaS**: expansive white space, subtle `#F8F8FC` surface elevation, precise `#7655F5` violet accents, and calm, legible typography.

The interface avoids heavy chrome, neon dark-mode clichés, and noisy dashboards. Every screen prioritizes clarity, generous breathing room, and honest zero-start states where progress begins at `0%` and grows only from real user activity.

## Colors

The palette pairs LTA's signature electric-violet primary (`#7655F5`) with soft lavender containers (`#A78BFA`, `#C4B5FD`), crisp white backgrounds (`#FFFFFF`), and cool-tinted surfaces (`#F8F8FC`). Text uses deep ink (`#17172A`) and muted slate (`#77778A`) for secondary metadata.

- **Brand Primary (`#7655F5`):** Primary actions, active navigation states, progress rings, and brand mark gradient anchor.
- **Brand Secondary (`#A78BFA`) & Accent (`#C4B5FD`):** Subtle highlights, chart series, and soft lavender gradients.
- **Surfaces (`#FFFFFF`, `#F8F8FC`):** Clean white canvas with whisper-soft cool-lavender surface cards and `#E2E0F6` hairline borders.
- **Semantic Status:** Reserved strictly for task/goal/reminder states (overdue, completed, warning). Never used decoratively.

```yaml
colors:
  brand-primary: "#7655F5"
  brand-secondary: "#A78BFA"
  brand-accent: "#C4B5FD"
  brand-background: "#FFFFFF"
  brand-surface: "#F8F8FC"
  brand-text: "#17172A"
  brand-text-secondary: "#77778A"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#B91A24"
  on-error: "#FFFFFF"
  error-container: "#FFEDEB"
  on-error-container: "#410004"
  light:
    primary: "#7655F5"
    on-primary: "#FFFFFF"
    primary-container: "#F4EEFF"
    on-primary-container: "#4918C8"
    secondary: "#A78BFA"
    on-secondary: "#17172A"
    secondary-container: "#F5EEFF"
    on-secondary-container: "#381385"
    accent: "#C4B5FD"
    on-accent: "#17172A"
    surface: "#FFFFFF"
    surface-container-low: "#F8F8FC"
    surface-container: "#F1EFFF"
    surface-container-high: "#E6DEFF"
    on-surface: "#17172A"
    on-surface-variant: "#5D5D6F"
    outline: "#C5C4DA"
    outline-variant: "#E2E0F6"
```

## Typography

LTA pairs **Alata** (a clean geometric sans with subtle futuristic character) for display and section headlines with **Instrument Sans** (a crisp neo-grotesque workhorse) for UI controls, body copy, and navigation, and **Source Code Pro** with `tabular-nums` for metrics, timers, and numerical progress.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Alata"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-lg:
    fontFamily: "Source Code Pro"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop uses a persistent collapsible left sidebar (`260px` expanded, `72px` collapsed) paired with a fluid main workspace (`max-w-[1400px]`, `24px`–`32px` page padding) built on a 12-column CSS Grid with `16px`–`24px` gutters. Mobile uses a single-column fluid layout with `16px` horizontal padding, a sticky top header, a floating quick-add action button, and a sticky bottom navigation bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal surface layering** (`#FFFFFF` base canvas -> `#F8F8FC` subtle card containers -> `#F1EFFF` active/hover containers) and crisp `1px` `#E2E0F6` hairline borders. Elevated overlays, popovers, and primary CTA buttons use whisper-soft violet-tinted ambient shadows (`0 8px 24px -4px rgba(118, 85, 245, 0.12)`) rather than heavy dark drop shadows.

## Shapes

Cards, modals, and inputs use generous, friendly geometric rounding. Nested elements step down in radius (`outer - padding`) so corners remain concentric.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Micro-interactions are crisp and calm. Hover and active states respond in `120ms`, while drawers, modals, and step transitions decelerate smoothly over `240ms`. Only `transform`, `opacity`, and color properties animate.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, encouraging, intelligent, and concise. Speak like a thoughtful personal architect, never like a noisy gamified app.
- **Capitalisation:** Sentence case for body copy, empty states, and descriptions; Title Case for navigation items, page titles, and primary CTAs.
- **Zero-Start Honesty:** Never fabricate sample metrics, fake streaks, or unlocked achievements. When no data exists, display `0` / `0%` cleanly and guide the user with a single clear CTA (`Create Your First Tracker`).
- **Action Labels:** Use clear verb-object labels (`Create Your First Tracker`, `Add Task`, `Start Focus Session`), never generic `Submit` or `OK`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
