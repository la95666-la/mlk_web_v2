# Design Tokens — kdnavien.co.kr

> Extracted directly from `:root` blocks of `kdnavien-all.css` plus key inline rules. Variables use ALL_CAPS_SNAKE prefixes (PALLATE/BG/TEXT/BORDER/ICON/STATE) — replicate this naming to make 1:1 styling straightforward.

---

## 1. Color Palette

### State / Brand
| Variable | Value | Notes |
| --- | --- | --- |
| `--STATE_PRIMARY` | `#3e74ff` | Primary brand navy/blue |
| `--STATE_SECONDARY` | `#ff730f` | Secondary brand orange |
| `--STATE_ERROR` | `red` | |
| `--STATE_CAUTION` | `#f9d160` | |

### Pallate (palette tiers, raw)
| Variable | Value |
| --- | --- |
| `--PALLATE_NV900` | `#030a18` |
| `--PALLATE_NV800` | `#3364de` |
| `--PALLATE_NV700` | `#3e74ff` *(primary)* |
| `--PALLATE_NV600` | `#1444a0` |
| `--PALLATE_NV500` | `#6a95ff` |
| `--PALLATE_NV400` | `#3472e6` |
| `--PALLATE_NV300` | `#6191ec` |
| `--PALLATE_NV200` | `#8fb1f1` |
| `--PALLATE_NV100` | `#bcd0f7` |
| `--PALLATE_NV50` | `#eaf0fc` |
| `--PALLATE_OR900` | `#421b00` |
| `--PALLATE_OR800` | `#6b2c00` |
| `--PALLATE_OR700` | `#bc4e00` |
| `--PALLATE_OR600` | `#e55f00` |
| `--PALLATE_OR500` | `#ff730f` *(secondary)* |
| `--PALLATE_OR400` | `#ff8b38` |
| `--PALLATE_OR300` | `#ffa361` |
| `--PALLATE_OR200` | `#ffba89` |
| `--PALLATE_OR100` | `#ffd2b2` |
| `--PALLATE_OR50` | `#ffeadb` |
| `--PALLATE_GR900` | `#1a1a1a` |
| `--PALLATE_GR800` | `#333` |
| `--PALLATE_GR700` | `#4d4d4d` |
| `--PALLATE_GR600` | `#666` |
| `--PALLATE_GR500` | `grey` (`#808080`) |
| `--PALLATE_GR400` | `#999` |
| `--PALLATE_GR300` | `#b3b3b3` |
| `--PALLATE_GR200` | `#ccc` |
| `--PALLATE_GR100` | `#e6e6e6` |
| `--PALLATE_GR50` | `#f7f7f7` |
| `--PALLATE_WHITE` | `#fff` |

### Background semantic tokens
| Variable | Value |
| --- | --- |
| `--BG_OR600` | `#e55f00` |
| `--BG_OR500` | `#ff730f` |
| `--BG_OR50` | `#ffeadb` |
| `--BG_NV800` | `#3364de` |
| `--BG_NV700` | `#3e74ff` |
| `--BG_NV500` | `#6a95ff` |
| `--BG_NV50` | `#eaf0fc` |
| `--BG_GR900` | `#1a1a1a` |
| `--BG_GR800` | `#333` *(footer BG)* |
| `--BG_GR700` | `#4d4d4d` |
| `--BG_GR500` | `grey` |
| `--BG_GR100` | `#e6e6e6` |
| `--BG_GR50` | `#f7f7f7` |
| `--BG_WHITE` | `#fff` |
| `--BG_DIM` | `rgba(0,0,0,.4)` |
| `--BG_BG_LIGHT01` | `#f3f8ff` *(very light blue tint)* |
| `--BG_BG_LIGHT02` | `#fff7f2` *(very light orange tint)* |
| `--BG_BG_LIGHT03` | `#fbf6ed` |
| `--BG_BG_LIGHT04` | `#e6f5f3` |
| `--BG_BG_LIGHT05` | `#ebe7e5` |
| `--BG_BG_DEEP01` | `#ecdfc8` |
| `--BG_BG_DEEP02` | `#329689` |

### Text semantic tokens
| Variable | Value |
| --- | --- |
| `--TEXT_OR500` | `#ff730f` *(accent labels e.g. solution-label)* |
| `--TEXT_NV700` | `#3e74ff` |
| `--TEXT_NV600` | `#1444a0` |
| `--TEXT_NV500` | `#6a95ff` |
| `--TEXT_GR900` | `#1a1a1a` *(primary body text)* |
| `--TEXT_GR700` | `#4d4d4d` *(secondary body)* |
| `--TEXT_GR500` | `grey` *(muted / footer address)* |
| `--TEXT_GR300` | `#b3b3b3` |
| `--TEXT_GR200` | `#ccc` |
| `--TEXT_WHITE` | `#fff` |

### Border tokens
| Variable | Value |
| --- | --- |
| `--BORDER_OR500` | `#ff730f` |
| `--BORDER_NV700` | `#3e74ff` |
| `--BORDER_NV500` | `#6a95ff` |
| `--BORDER_GR900` | `#1a1a1a` |
| `--BORDER_GR700` | `#4d4d4d` |
| `--BORDER_GR500` | `grey` |
| `--BORDER_GR200` | `#ccc` |
| `--BORDER_GR100` | `#e6e6e6` |
| `--BORDER_WHITE` | `#fff` |

### Icon tokens (mirror text family)
`--ICON_OR500`, `--ICON_NV700`, `--ICON_GR900`, `--ICON_GR700`, `--ICON_GR500`, `--ICON_GR300`, `--ICON_WHITE` — all match the text-color hex values.

### Section-level color usage observed
- `.main-cover` & sticky video slide titles → `color: var(--BG_WHITE)`
- `.main-solution-intro`, `.main-sustainability`, `.main-bottom-links` titles → `color: var(--TEXT_GR900)`
- `.solution-label` (`smart`, `relax`, `pleasant`, `cozy`) → `color: var(--TEXT_OR500)`
- `.main-global` background → `linear-gradient(90deg, #000c1b 1.54%, #020e24 54.39%, #000a18 98.93%)`
- `.footer` background → `var(--BG_GR800)` (`#333`)
- `.footer .copyright` / `.addr` → `var(--TEXT_GR500)`

---

## 2. Typography

### Font Stack
```css
font-family:
  pretendard,
  "Noto Sans kr",
  "Apple SD Gothic Neo",
  "맑은 고딕",
  "Malgun Gothic",
  Dotum,
  "돋움",
  sans-serif;
```

Pretendard is **self-hosted** via the following nine weights (all declared `font-display: swap`):

| weight | file (woff2 / woff) |
| --- | --- |
| 100 | `/fonts/Pretendard/web/static/woff2/Pretendard-Thin.woff2` |
| 200 | `/fonts/Pretendard/web/static/woff2/Pretendard-ExtraLight.woff2` |
| 300 | `/fonts/Pretendard/web/static/woff2/Pretendard-Light.woff2` |
| 400 | `/fonts/Pretendard/web/static/woff2/Pretendard-Regular.woff2` |
| 500 | `/fonts/Pretendard/web/static/woff2/Pretendard-Medium.woff2` |
| 600 | `/fonts/Pretendard/web/static/woff2/Pretendard-SemiBold.woff2` |
| 700 | `/fonts/Pretendard/web/static/woff2/Pretendard-Bold.woff2` |
| 800 | `/fonts/Pretendard/web/static/woff2/Pretendard-ExtraBold.woff2` |
| 900 | `/fonts/Pretendard/web/static/woff2/Pretendard-Black.woff2` |

Special-purpose: a `.arial { font-family: arial; }` utility wraps punctuation (commas) inside Korean titles so they appear in Latin styling.

Chinese locale (`html[lang=zh]`) swaps the secondary fallback to `Noto Sans SC` (the rest unchanged).

### Font-size scale (`:root` defaults — desktop)
| Token | Value |
| --- | --- |
| `--font-2xs` | `14px` |
| `--font-xs` | `15px` |
| `--font-sm` | `17px` |
| `--font-md` | `18px` |
| `--font-lg` | `20px` |
| `--font-xl` | `24px` |
| `--font-2xl` | `30px` |
| `--font-3xl` | `34px` |
| `--font-4xl` | `40px` |
| `--font-5xl` | `68px` |
| `--font-6xl` | `72px` |

### Font-size scale (mobile override — applied inside `@media (max-width:1239px)` via a second `:root` block)
| Token | Value |
| --- | --- |
| `--font-2xs` | `13px` |
| `--font-xs` | `14px` |
| `--font-sm` | `15px` |
| `--font-md` | `16px` |
| `--font-lg` | `18px` |
| `--font-xl` | `20px` |
| `--font-2xl` | `22px` |
| `--font-3xl` | `24px` |
| `--font-4xl` | `28px` |
| `--font-5xl` | `40px` |
| `--font-6xl` | `42px` |

### Line-height scale
Desktop:
| Token | Value |
| --- | --- |
| `--lh-normal` | `1.4` |
| `--lh-xs` | `1.33` |
| `--lh-sm` | `1.5` |
| `--lh-md` | `1.55555` |

Mobile additionally defines `--lh-lg: 1.55555` (used in `<1239px` breakpoint).

### Heading utilities
- `.tit-h1` — `font-size: var(--font-6xl); font-weight: 800; margin-bottom: 80px` (mobile: `margin-bottom: 52px`).
- `.tit-h2` — `font-size: var(--font-4xl); font-weight: 700; margin-bottom: 48px` (mobile: `margin-bottom: 36px`).

### Section title overrides (responsive-fluid)
- `.main-cover .cover-title .title-line` — `font-size: max(3.23vw, 62px); font-weight: 700; line-height: 1.4`.
- `.main-cover .cover-title .sub-title-line` — `font-size: max(1.04vw, 20px); font-weight: 500; line-height: 1.55`.
- `.main-slide-section .slide-title` — `font-size: max(3.23vw, 62px); font-weight: 700; line-height: 1.4`.
- `.solution-main .solution-name` — `font-size: max(2.08vw, 40px); font-weight: 800`.
- `.solution-main .solution-label` — `font-size: max(1.04vw, 20px); line-height: 1.2; text-transform: capitalize`.
- `.main-global .info-count .number` — `--counter-font-size: 40px`, `--counter-height: 48px`, weight 700.
- `.main-bottom-links .bottom-links-title` — `font-size: max(3.23vw, 62px); font-weight: 700; line-height: 1.4`.

### Body defaults
```css
button, input, optgroup, option, select, textarea {
  color: var(--TEXT_GR900);
  font-size: 16px;
  font-weight: 400;
}
```

---

## 3. Spacing

### Container spacing (`:root` desktop)
| Token | Value |
| --- | --- |
| `--spacing-x` | `clamp(20px, calc(20px + (100vw - 1240px) * 0.1363636364), 80px)` (fluid 20px → 80px between 1240px and 1680px viewport) |
| `--spacing-x-neg` | `clamp(-80px, calc(-24px + (100vw - 1240px) * -0.1272727273), -24px)` |
| `--spacing-y-lg` | `160px` |
| `--spacing-y-md` | `80px` |
| `--spacing-y-sm` | `64px` |
| `--spacing-y-xs` | `40px` |
| `--spacing-y-lg-neg` | `-160px` |
| `--spacing-y-md-neg` | `-80px` |
| `--spacing-y-sm-neg` | `-64px` |
| `--spacing-y-xs-neg` | `-40px` |

### Container spacing (mobile, `< 1240px`)
| Token | Value |
| --- | --- |
| `--spacing-x` | `20px` |
| `--spacing-x-neg` | `-20px` |
| `--spacing-y-lg` | `80px` |
| `--spacing-y-md` | `48px` |
| `--spacing-y-sm` | `40px` |
| `--spacing-y-xs` | `32px` |
| `--spacing-y-lg-neg` | `-80px` |
| `--spacing-y-md-neg` | `-48px` |
| `--spacing-y-sm-neg` | `-40px` |
| `--spacing-y-xs-neg` | `-32px` |

### Inferred spacing scale (from numeric literals)
The site uses an 4 → 8 → 12 → 16 → 20 → 24 → 32 → 40 → 48 → 64 → 80 → 120 → 160 px scale (matches the spacing-y tokens plus common increments).

---

## 4. Header / Layout dimensions

| Token | Value |
| --- | --- |
| `--header-height-pc` | `128px` |
| `--header-height-mobile` | `72px` |
| `--header-transition-duration` | `0.5s` |

Header CSS:
- `position: fixed; top: 0; width: 100%; height: 128px; z-index: 99`
- `padding: 36px clamp(20px, calc(20px + (100vw - 1240px) * .1363636364), 80px) 0`
- `border-bottom: 1px solid var(--BG_WHITE)` (becomes `--BORDER_GR100` once not at-top)
- `transition: background-color .3s ease, opacity 1s ease, border-color .5s ease`

Mobile header (`@media (hover:none) and (pointer:coarse), (max-width:1239px)`):
- `height: 72px; display: flex; align-items: center; padding-top: 0`
- logo width `101px`

`.main-bottom-sitemap` max-width: `max(75vw, 1440px)`.
`.footer .inner` max-width: `1440px`.

---

## 5. Breakpoints

The CSS uses **`1239px / 1240px` as the principal desktop/tablet split**, which means the **desktop breakpoint floor is 1240px**. Mobile copy uses `767px / 479px`. Additionally, the entire `(hover:none) and (pointer:coarse)` query is paired with `(max-width:1239px)` to capture touch devices.

| Query | Hits in CSS | Meaning |
| --- | --- | --- |
| `@media (max-width:1239px)` | 68 | Below desktop ⇒ tablet & mobile (and combined with `hover:none`) |
| `@media (max-width:767px)` | 14 | Mobile portrait |
| `@media (max-width:479px)` | 8 | Small mobile |
| `@media (max-width:1279px) / 1280px / 1299px / 1439px / 1499px / 1599px / 1680px / 1700px / 1800px` | a few each | Localized tweaks (mainly for non-Korean locales) |
| `@media (min-width:1240px)` | 2 | Desktop-only assertions |
| `@media (min-width:1239px)` | 2 | Desktop floor |
| `@media (hover:none)` | 116 | Touch input detection (combined with width queries) |
| `@media (orientation:landscape) / (orientation:portrait)` | 11 / 8 | Mobile orientation tweaks |
| `@media (max-height:740px / 1000px / 450px)` | 5 / 4 / 2 | Hero & solution-main height adaptations |

**Recommended Tailwind breakpoints to mirror:**
```js
screens: {
  'mo': { 'max': '479px' },   // small mobile
  'mo-wide': { 'max': '767px' },
  'tablet': { 'max': '1239px' },
  'pc-small': { 'max': '1499px' },
  'pc': { 'min': '1240px' },
}
```

`<br class="isMo">` / `<br class="isMoWide">` / `<br class="isTablet">` / `<br class="isPCSmall">` are utility line-break classes that toggle display: visibility based on these breakpoints.

---

## 6. Swiper / 3rd-party tokens

- `--swiper-theme-color: #007aff`
- `--swiper-navigation-size: 44px`
- A `swiper-icons` base64 woff font-face is bundled — confirms **Swiper.js** is in use for carousels.

---

## 7. Border-radius

No explicit radius tokens — observed inline:
- Buttons / inputs / cards: typically `border-radius: 4px` (e.g. `.solution-thumbs .thumb`).
- Footer SNS icons: `border-radius: 16px` (circular `<rect rx="16">` in SVGs).
- Family-site `+` icon and locale arrow: full circle (`rx="8"`).

---

## 8. Shadows

- `.header-nav>.nav:before { box-shadow: inset 0 1px var(--BORDER_GR100) }`
- `.main-bottom-sitemap .sitemap-block:not(:first-child) { box-shadow: inset 1px 0 0 #e6e6e6 }` *(uses inset shadow as left column-divider line)*
- `.header-nav .nav-foot { box-shadow: 0 0 8px 0 rgba(0,0,0,0.08) }` *(mobile drawer footer)*

No general "elevation" tokens — shadows are intentionally minimal.

---

## 9. Transitions / Easings (frequent)

- Header BG: `transition: background-color .3s ease, opacity 1s ease, border-color .5s ease`
- Submenu reveal: `transition: max-height .3s, visibility .3s`
- Cover title fade: `transition: opacity 1s, transform 1s`
- Tab indicator slide: `transition: left .3s`
- Bottom-links clip-path: `transition: clip-path 1s; transition-delay: .5s`
- Common easing: `cubic-bezier(.39,.575,.565,1)` (family-site drawer) and default `ease`.
