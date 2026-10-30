# MARCAB

MARCAB is a responsive Vue website for La Marocaine de Cabotage, focused on Moroccan coastal shipping and logistics.

## Stack

- Vue 3 and TypeScript
- Vite
- Tailwind CSS
- GSAP
- Lucide Vue

## Structure

- `src/components` — page sections and composed interface components
- `src/components/ui` — reusable interface primitives
- `src/composables` — reusable Vue behavior
- `src/constants` — shared static application data
- `src/layouts` — shared page-level layout systems
- `src/types` — shared TypeScript definitions
- `src/assets` — production images and video assets

## Typography system

All new sections must use the shared `type-*` classes from `src/style.css`. Avoid one-off font sizes for standard content roles.

| Role | Class | Font | Mobile | Desktop |
| --- | --- | --- | --- | --- |
| Main heading | `type-h1` | Instrument Serif 400 | 40px / 105% | 64px / 105% |
| Section heading | `type-h2` | Instrument Serif 400 | 34px / 110% | 48px / 110% |
| Subheading | `type-h3` | Instrument Serif 400 | 28px / 115% | 36px / 115% |
| Small heading | `type-h4` | Instrument Serif 400 | 24px / 120% | 28px / 120% |
| Card heading | `type-h5` | Inter 600 | 20px / 130% | 22px / 130% |
| Minor heading | `type-h6` | Inter 600 | 18px / 140% | 18px / 140% |
| Large paragraph | `type-paragraph-lg` | Inter 400 | 16px / 150% | 18px / 150% |
| Normal paragraph | `type-paragraph` | Inter 400 | 16px / 160% | 16px / 160% |
| Small paragraph | `type-paragraph-sm` | Inter 400 | 14px / 150% | 14px / 150% |
| Navigation | `type-nav` | Inter 500 | 15px / 140% | 15px / 140% |
| Button | `type-button` | Inter 500 | 16px / 140% | 16px / 140% |
| Label or caption | `type-label` | Inter 500 | 12px / 140% | 12px / 140% |

## Commands

```sh
yarn dev
yarn build
yarn preview
```
