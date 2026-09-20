# SkinBoost & Insany Foundations — Design System Specification (`design.md`)

A serene, tactile, and precise design system formulated for modern dermo-cosmetics and digital product interfaces.

---

## 1. Brand Essence & Philosophy

- **Identity**: SkinBoost — *Cuidado com forma* (Care with shape).
- **Tone & Mood**: Serene, tactile, clinical clarity, organic warmth, unhurried precision.
- **Visual Tenets**:
  - **Quiet Dominance**: Deep forest and sage greens create an editorial, grounded foundation.
  - **Vibrant Accent**: The lime *Boost* accent is an energetic pulse—never a dominant backdrop.
  - **Generous Breathing Room**: Large whitespace, rounded pill motifs, and soft tactile elevation.

---

## 2. Color System & Tokens

### Primary Brand Palette (Forest)
- **Ink / Primary 950**: `#183E31` — Deepest editorial evergreen
- **Forest / Primary Base (600)**: `#315E48` — Primary brand tone
- **Primary 400**: `#668A6C` — Medium forest mid-tone
- **Sage / Primary 200**: `#99B69D` / `#89C583` — Soft restorative green
- **Primary 100**: `#C7D8C9` — Pale sage tint
- **Primary 50**: `#E3ECE4` — Very soft wash / subtle container fill

### Secondary Brand Palette (Boost Accent)
- **Boost / Secondary Base (500)**: `#C8E76F` — Energetic citron lime pulse
- **Secondary 600**: `#9CB63A` — Deep lime for high-contrast borders/states
- **Secondary 100 / Soft**: `#F2F9D8` — Soft highlighter container
- **Secondary 50 / Very Soft**: `#FAFCED` — Ultra-light tint

### Surfaces & Neutrals
- **Ivory / Surface Tint**: `#F8F5ED` — Warm editorial canvas base
- **Surface**: `#FCF9F1` / `#FFFFFF`
- **Surface Dim**: `#DCDAD2`
- **Surface Container Low**: `#F6F3EB`
- **Surface Container Medium**: `#F0EDE5`
- **Surface Container High**: `#EAE7DF`

### Grayscale Scale
- **Black**: `#000000`
- **Gray 900**: `#111111`
- **Gray 800**: `#333333`
- **Gray 700**: `#555555`
- **Gray 600**: `#777777`
- **Gray 500**: `#999999`
- **Gray 400**: `#AAAAAA`
- **Gray 300**: `#CCCCCC`
- **Gray 200**: `#DDDDDD`
- **Gray 100**: `#EEEEEE`
- **White**: `#FFFFFF`

*Opacity steps*: `100%`, `80%`, `60%`, `40%`, `20%`, `10%`.

### Semantic / Feedback States
- **Success**: Base `#317A55` | Light `#E4F2EB` | Dark `#0E3320`
- **Warning**: Base `#B58228` | Light `#FAF1DF` | Dark `#402C08`
- **Error**: Base `#B8463D` | Light `#FAE9E8` | Dark `#471512`
- **Info**: Base `#2B7C8C` | Light `#E3F3F7` | Dark `#0E3038`

---

## 3. Typography Hierarchy

- **Primary Font Family**: `Manrope`, sans-serif (Interface & Systems)
- **Editorial Brand Family**: `Avenir Next` (Editorial / Display / Packaging)

| Role | Token | Size | Line Height | Weight | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display** | `Display/D1` | 72px | 80px | 600 (SemiBold) | -0.5px |
| **Display** | `Display/D2` | 64px | 72px | 600 (SemiBold) | -0.5px |
| **Display** | `Display/D3` | 56px | 64px | 600 (SemiBold) | -0.5px |
| **Heading** | `Heading/H1` | 48px | 56px | 600 (SemiBold) | -0.5px |
| **Heading** | `Heading/H2` | 40px | 48px | 600 (SemiBold) | -0.5px |
| **Heading** | `Heading/H3` | 32px | 40px | 600 (SemiBold) | -0.5px |
| **Heading** | `Heading/H4` | 28px | 36px | 600 (SemiBold) | 0px |
| **Heading** | `Heading/H5` | 24px | 32px | 600 (SemiBold) | 0px |
| **Heading** | `Heading/H6` | 20px | 28px | 600 (SemiBold) | 0px |
| **Body / Text** | `Text/XL` | 18px | 28px | 400 (Regular) | 0px |
| **Body / Text** | `Text/LG` | 16px | 24px | 400 (Regular) | 0px |
| **Body / Text** | `Text/MD` | 14px | 20px | 400 (Regular) | 0px |
| **Body / Text** | `Text/SM` | 12px | 16px | 400 (Regular) | 0px |
| **Body / Text** | `Text/XS` | 10px | 14px | 400 (Regular) | 0px |

---

## 4. Grid, Breakpoints & Layout

### Desktop (1440px)
- **Columns**: 12
- **Column Width**: 72px
- **Gutter**: 32px
- **Page Margin**: 112px

### Tablet (800px)
- **Columns**: 6
- **Column Width**: Auto / Fluid
- **Gutter**: 24px
- **Page Margin**: 24px

### Mobile (375px)
- **Columns**: 4
- **Column Width**: Auto / Fluid
- **Gutter**: 16px
- **Page Margin**: 16px

---

## 5. Elevation & Depth

Tactile, ultra-soft diffused shadows calibrated against warm ivory and light neutral surfaces:

- **X-Small**: `0 1px 2px rgba(0, 0, 0, 0.04)` — Subtle component boundaries & pills
- **Small**: `0 2px 6px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.03)` — Cards & small widgets
- **Medium**: `0 6px 16px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.04)` — Interactive card hover & popovers
- **Large**: `0 12px 28px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.04)` — Modals, flyout drawers
- **X-Large**: `0 20px 48px rgba(0, 0, 0, 0.10), 0 6px 12px rgba(0, 0, 0, 0.04)` — Floating action panels & hero imagery

---

## 6. Shape & Border Radius

- **Pill / Fully Rounded**: `9999px` — Badges, tag filters, secondary CTA buttons
- **Large Container**: `24px` / `16px` — Display card containers and foundation panels
- **Input & Small Control**: `8px` (`ROUND_EIGHT`) — Text fields, controls, dropdown items

---

## 7. Logo & Brand Assets

- **Wordmark**: `skinboost` (always lowercase, compact rhythm, organic aperture in 'b' and 'o').
- **Icon / Gesture**: Asymmetrical organic tilted ring / 'O' gesture.
- **Application Modes**:
  - *Light-Background*: Deep Forest `#315E48` / Ink `#183E31` wordmark on Ivory `#F8F5ED` or White.
  - *Dark-Background*: Ivory `#F8F5ED` wordmark / symbol on deep Forest `#315E48`.
