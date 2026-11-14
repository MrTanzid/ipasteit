---
name: Monolithic Terminal
colors:
  surface: '#f9f9ff'
  surface-dim: '#d3daea'
  surface-bright: '#f9f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f3ff'
  surface-container: '#e7eefe'
  surface-container-high: '#e2e8f8'
  surface-container-highest: '#dce2f3'
  on-surface: '#151c27'
  on-surface-variant: '#434655'
  inverse-surface: '#2a313d'
  inverse-on-surface: '#ebf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#575e70'
  on-secondary: '#ffffff'
  secondary-container: '#d9dff5'
  on-secondary-container: '#5c6274'
  tertiary: '#006329'
  on-tertiary: '#ffffff'
  tertiary-container: '#007f36'
  on-tertiary-container: '#c7ffca'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#dce2f7'
  secondary-fixed-dim: '#c0c6db'
  on-secondary-fixed: '#141b2b'
  on-secondary-fixed-variant: '#404758'
  tertiary-fixed: '#7ffc97'
  tertiary-fixed-dim: '#62df7d'
  on-tertiary-fixed: '#002109'
  on-tertiary-fixed-variant: '#005320'
  background: '#f9f9ff'
  on-background: '#151c27'
  surface-variant: '#dce2f3'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0em
  code-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-sm: 0.75rem
  gutter-lg: 1.5rem
  margin: 1rem
  margin-md: 1.5rem
  margin-lg: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style

This design system is built explicitly for code sharing, text dumping, and developer workflow orchestration. The aesthetic rejects decorative fluff, artificial glow treatments, hyper-rounded containers, and marketing-driven visual noise. It adheres to an unyielding utilitarian ethos informed by tools like GitHub Gist, Linear, and early UNIX documentation interfaces.

The emotional signature is immediate, dependable, and lightweight:
- **Instantaneous Utility:** The primary interface acts as an open scratchpad ready for execution or transmission without introductory friction.
- **Syntactic Integrity:** High density and visual restraint ensure code and raw data maintain supreme clarity over surrounding framing elements.
- **Architectural Honesty:** Surfaces are flat, boundaries are delineated by hairline 1px rules, and interaction states are expressed through subtle chromatic shifts rather than soft ambient blur or depth trickery.

## Colors

The color palette is split cleanly between functional light and dark operational modes. Gradients, blurred backdrop tints, and chromatic blooms are forbidden.

### Light Mode (Default)
- **Primary Canvas:** `#FFFFFF`
- **Secondary Canvas / Chrome:** `#F9FAFB`
- **Primary Action (Brand):** `#2563EB` (Hover: `#1D4ED8`)
- **Primary Text:** `#111827`
- **Muted Text / Annotations:** `#6B7280`
- **Structural Borders & Hairlines:** `#E5E7EB`
- **Validation Signals:** Success `#16A34A`, Warning `#D97706`, Destructive/Error `#DC2626`

### Dark Mode
- **Canvas / Root Background:** `#0B1120`
- **Primary Surface / Containers:** `#111827`
- **Secondary Surface / Header Bars:** `#172033`
- **Code Workspace Canvas:** `#0F172A`
- **Primary Text:** `#F9FAFB`
- **Muted Text:** `#9CA3AF`
- **Structural Borders:** `#273449`
- **Accent Action:** `#3B82F6` (Hover: `#60A5FA`)

All color usage must fulfill WCAG AAA contrast for primary textual content and AA for secondary metadata tags and line numbering.

## Typography

Typography establishes an unambiguous demarcation between operational interface chrome and programmatic content:
- **Interface Layer (Inter):** Clean, neutral, high-legibility geometric grotesque. Applied strictly across navigational controls, button labels, modal alerts, and general documentation. Weights are restricted to `400` (Regular), `500` (Medium), and `600` (Semibold). Never use black or ultra-bold weights.
- **Data & Syntactic Layer (JetBrains Mono):** Monospaced type optimized for high-density reading, tabular alignment, line numbers, commit hashes, MIME types, and editor inputs. `font-feature-settings: "liga" 0` must be supported to disable arbitrary symbol ligatures that could obfuscate actual code syntax.

All line heights are tightly coupled to the base 4px baseline grid to guarantee vertical alignment parity between code lines and gutter markers.

## Layout & Spacing

The layout is built on a fluid, edge-to-edge structure calibrated to maximize editor viewports while preventing horizontal horizontal drift:

- **Grid Strategy:** A fluid 12-column framework for standard dashboard pages and account management, switching to a dedicated two-pane full-bleed split view (editor pane + metadata rail) on the paste interface.
- **Breakpoints:**
  - `Mobile (< 768px)`: Single column stacking. Side rails collapse below the editor or into drawer drawers. Outer margin fixed at `1rem`. Gutter `0.75rem`.
  - `Tablet (768px - 1023px)`: Fluid content area with unified `1.5rem` margins and `1rem` gutters.
  - `Desktop (>= 1024px)`: Maximum content constraint of `1440px` for discovery feeds and documentation. Editor creation views expand fluidly up to `100vw` with `2rem` outer padding to honor widescreen horizontal monitors.
- **Vertical Spacing:** Strictly conforms to multiples of `4px` (`0.25rem`). Component gaps rely on `space-xs` through `space-md` for maximum packing density without clutter.

## Elevation & Depth

This system intentionally eliminates blur radius dropshadows and soft ambient glows. Visual hierarchy is established entirely through planar layering and hard structural boundaries:

- **Hairline Framing:** Surface separation is achieved by applying strict `1px solid` border rules (`#E5E7EB` in light, `#273449` in dark).
- **Surface Tiering:**
  - *Tier 0 (Root Base):* Light `#FFFFFF` / Dark `#0B1120`.
  - *Tier 1 (Panels & Editor Surfaces):* Light `#F9FAFB` / Dark `#111827`.
  - *Tier 2 (Floating Popovers & Flyout Menus):* Light `#FFFFFF` with a crisp, low-displacement shadow (`0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)`) enclosed in a `1px` high-contrast outer rule. In dark mode, drop shadows are eliminated; popovers rely exclusively on the lighter `#172033` surface value and `#273449` perimeter stroke.
- **Active / Focused States:** Expressed via crisp, high-contrast, zero-blur outline rings: `2px solid #2563EB` with an offset of `1px`.

## Shapes

The design language uses restrained, engineering-grade corner geometry. Organic curves, squiggles, and oversized pill silhouettes are disallowed:

- **Standard Elements (Buttons, Inputs, Selectors, Tabs):** `0.25rem` (4px).
- **Structural Modules (Code Windows, Snippet Cards, Modals):** `rounded-lg` at `0.5rem` (6px to 8px max).
- **Badges, Language Tags, & Monospace Indicators:** `0.25rem` (4px) or sharp `0px` depending on contextual placement. Never use full pill radii (`9999px`).
- **Internal Nested Elements:** Internal header toolbars within cards must match their container's internal radius cleanly without edge clip artifacts.

## Components

### Buttons
- **Primary:** Solid `#2563EB` fill, white `#FFFFFF` text, `4px` corner radius, `1px` transparent border. Hover shifts instantly to `#1D4ED8`. Active state uses `scale(0.99)`.
- **Secondary / Default:** Background transparent or `#FFFFFF` (Light) / `#111827` (Dark), enclosed in a `1px` border (`#E5E7EB` / `#273449`). Text color `#111827` / `#F9FAFB`. Hover shifts background to `#F9FAFB` / `#172033`.
- **Destructive:** Outlined `#DC2626` text, transparent background. Hover fills `#DC2626` with pure `#FFFFFF` text.
- **Sizes:** Fixed compact padding (`space-xs` vertical, `space-md` horizontal). Font weight `500`.

### Editor & Code Area
- **Container:** Surrounded by a strict `1px` stroke. Header bar styled with secondary surface color containing file name, raw/copy triggers, and language indicator.
- **Gutter:** Monospace line numbers in `#6B7280` (Light) / `#9CA3AF` (Dark), right-aligned, separated from editable canvas by a vertical `1px` border. Active line number highlights in primary blue.
- **Active Line:** Subtle highlight background `#F3F4F6` (Light) / `#1E293B` (Dark) without horizontal borders.

### Tabs & File Navigation
- **Style:** Square-cornered or slightly rounded top edge (4px). 
- **Inactive Tab:** Flat surface matching canvas, text `#6B7280`, bottom border matching panel outline.
- **Active Tab:** Matches editor surface background. Marked by an active `2px` top border stroke in primary blue `#2563EB` or an enclosed folder-tab tab styling with clean `1px` bounding lines.

### Inputs & Select Fields
- **Base Style:** Background `#FFFFFF` (Light) / `#0F172A` (Dark), `1px` border. Font family `Inter` for metadata, `JetBrains Mono` for command lines or regex search.
- **Focus:** No diffuse blur glow. Solid `1px` or `2px` crisp border accent in primary blue with a 1px offset ring.
- **Placeholder:** Precise `#9CA3AF` tint.

### Badges & Language Tags
- **Base Style:** Rendered in `label-mono`, uppercase, compact padding (`2px 6px`).
- **Coloration:** Monochromatic muted grey base (`#E5E7EB` / `#273449`) with primary text. Specific language tinting should only use subdued textual coloration rather than saturated badge backgrounds.

### Checkboxes & Radios
- **Geometry:** Checkboxes use `3px` corner radius; radio buttons are circular.
- **Appearance:** `1px` perimeter rule. When checked, filled with `#2563EB` displaying a razor-sharp SVG checkmark or center point.