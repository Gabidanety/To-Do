---
name: "Tarefas — Design System"
description: "Minimalist, modern task management design system built around crisp cobalt editorial surfaces, pill actions, and generous breathing room."
---

## Overview

Tarefas is a calm, focused task management workspace designed to make creating, reviewing, editing, and removing daily tasks effortless. The visual style blends **Minimalism** with **Pill & Friendly** geometry: airy cool-paper surfaces, high-contrast ink typography, and crisp cobalt primary actions paired with emerald confirmation states.

## Colors

The palette pairs a deep **Cobalt** primary (`#00288E` / `#1E40AF`) for primary creation and save actions with an **Emerald** secondary (`#006C4E`) for success feedback, resting on cool alabaster surfaces (`#FBF8FF` / `#FFFFFF`). Semantic error tokens (`#BA1A1A`) are reserved strictly for validation errors and destructive delete confirmations.

```yaml
colors:
  light:
    primary: "#00288E"
    on-primary: "#FFFFFF"
    primary-container: "#1E40AF"
    on-primary-container: "#FFFFFF"
    secondary: "#006C4E"
    on-secondary: "#FFFFFF"
    secondary-container: "#97F5CC"
    on-secondary-container: "#00513A"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF8FF"
    on-background: "#1A1B22"
    surface: "#FBF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F2FC"
    surface-container: "#EEEDF7"
    surface-container-high: "#E8E7F1"
    on-surface: "#1A1B22"
    on-surface-variant: "#444653"
    outline: "#757684"
    outline-variant: "#C4C5D5"
    inverse-surface: "#2F3037"
    inverse-on-surface: "#F1F0FA"
  dark:
    primary: "#B8C4FF"
    on-primary: "#002584"
    primary-container: "#1E40AF"
    on-primary-container: "#A8B8FF"
    secondary: "#7BD8B1"
    on-secondary: "#003827"
    secondary-container: "#017756"
    on-secondary-container: "#9DFBD1"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#12131A"
    on-background: "#E3E1EB"
    surface: "#12131A"
    surface-container-lowest: "#0D0E14"
    surface-container-low: "#1A1B22"
    surface-container: "#1E1F26"
    surface-container-high: "#282A31"
    on-surface: "#E3E1EB"
    on-surface-variant: "#C4C5D5"
    outline: "#8E909F"
    outline-variant: "#444653"
    inverse-surface: "#E3E1EB"
    inverse-on-surface: "#2F3037"
```

## Typography

**Geist** anchors headlines and card titles with crisp neo-grotesque clarity, while **Outfit** brings friendly geometric legibility to task descriptions, form labels, and feedback messages. **Geist Mono** is available for task counters.

```yaml
typography:
  headline-lg:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Geist"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Geist"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Outfit"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Outfit"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Outfit"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

A centered **Fixed-Max-Width Grid** (`max-w-4xl`) on desktop with a responsive 1-column (mobile) to 2-column (desktop `md:grid-cols-2`) task card grid. A strict `4px` / `8px` spacing scale keeps card padding, form fields, and top-bar actions aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 20px
```

## Elevation & Depth

Cards sit on `surface-container-lowest` (`#FFFFFF`) against the `surface` (`#FBF8FF`) canvas, separated by subtle `1px` `outline-variant` borders and soft ambient elevation on hover. Modals and toast notifications sit above a `scrim` backdrop with clean surface contrast rather than heavy shadows.

## Shapes

**Pill & Friendly** geometry: primary action buttons and icon buttons use `full` (`9999px`) pill radii, form inputs use `md` (`12px`), task cards use `lg` (`16px`), and modal dialogs use `xl` (`20px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover and focus transitions on cards and buttons settle in `120ms`, while modal dialogs and feedback toasts enter with a decelerating `200ms` curve and exit in `150ms`. Only `transform`, `opacity`, and color properties animate.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Copy is written in clear, direct Brazilian Portuguese using sentence case.

- **Tone of voice:** Calm, helpful, and direct — no slang or marketing fluff.
- **Button labels:** Verb-led and specific (`Nova tarefa`, `Salvar tarefa`, `Cancelar`, `Excluir tarefa`).
- **Empty & error states:** Empty list explains what to do next (`Nenhuma tarefa cadastrada ainda. Clique em "Nova tarefa" para começar.`); validation errors name the missing field (`Informe o título da tarefa para continuar.`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Toast** → `@components/toast.html` — `toast-success`
