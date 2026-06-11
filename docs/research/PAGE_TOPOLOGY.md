# Page Topology — kdnavien.co.kr (Korean Homepage)

> Sourced by parsing `kdnavien-raw.html` (511 KB Next.js SSR output) and `kdnavien-all.css` (322 KB concatenated CSS). All paths refer to assets relative to the live site root.

## High-Level Architecture

The home page is a **full-screen, scroll-driven cinematic experience** — every section is `100vw` wide and uses sticky-pinned inners that animate as the user scrolls. The total height adds up to roughly **10× viewport height** before the bottom links / sitemap / footer. A right-side `01 / 08` indicator confirms the page is composed of **8 narratively-numbered sections** (the `__NEXT_DATA__` JSON also defines 8 logical content blocks).

### Outer DOM hierarchy
```
<body>
  <div class="wrapper main-wrap">           ← root flag for the home page
    <header class="header at-top">…</header> ← fixed white header
    <div class="container">
      <main id="content" class="content">
        <div class="content-inner">
          <div class="main-cover">                       … Section 1 (data-slide N/A, cover)
          <div class="main-slide-section" data-slide="1"> … Section 2
          <div class="main-slide-section" data-slide="2"> … Section 3
          <div class="main-solution-intro" data-slide="3"> … Section 4
          <div data-slide="4">
            <div class="solution-main">…</div>           … Section 5 (4-tab interactive)
          </div>
          <div class="main-slide-section" data-slide="5"> … Section 6
          <div class="main-global" data-slide="6">       … Section 7
          <div class="main-sustainability" data-slide="7"> … Section 8
          <div class="main-bottom-links" data-slide="8">  … "지속가능한 미래를 위해" links band
          <div class="main-bottom-sitemap">              … Pre-footer sitemap nav
          <div class="main-section-indicator">           … Fixed right rail "01 / 08"
        </main>
      </div>
    </div>
    <footer class="footer">…</footer>
  </div>
</body>
```

### Sticky / Fixed Elements
| Element | Behavior |
| --- | --- |
| `.header.at-top` | `position: fixed; top: 0; height: 128px` desktop / `72px` mobile, white BG. Class toggles `at-top`, `is-on`, `data-type-main-white` |
| `.main-cover .cover-inner` | `position: fixed` while in the viewport, fills `100vw × 100vh` |
| `.main-slide-section .slide-inner` | `position: sticky; top: 0` — pins the slide while parent (125vh tall) scrolls past |
| `.solution-main-inner` | `position: sticky; top: 0; height: 100vh` |
| `.main-global` | wrapper is `400vh` tall, `.global-inner` sticky |
| `.main-sustainability` | wrapper is `300vh` tall, `.sustainability-inner` sticky |
| `.main-section-indicator` | `position: fixed; top: 50%; right: max(2.6vw, 50px); z-index: 1000` |
| Footer `.scroll-top .btn-top` | fade-controlled by CSS rule `.main-wrap:has(div[data-slide-index="0"]) .scroll-top { opacity: 0 }` |

### Section indicator
`.main-section-indicator` shows `01 / 08` (`section-number.current` / `section-number.total`). Has up/down chevron buttons (`btn-move-up`, `btn-move-down`). Color: white.

---

## Section 1 — Main Cover (Hero Video)
- **DOM:** `<div class="main-cover">` → `.cover-inner` → `<video class="cover-video">`, `.cover-title`, `.video-control`, `.btn-cover-skip`
- **Container size:** `100vw × 100vh`. The `.cover-inner` is `position: fixed`.
- **Video:** `/videos/main_cover_video.mp4`, looped, muted, autoplays, `object-fit: cover`. Poster: `/_next/static/media/main_cover.69348008.webp`.
- **Title (white, left-aligned):**
  - Line 1 — `쾌적한 생활환경 파트너`
  - Line 2 — `경동나비엔`
  - Sub — `기술을 넘어 가치를 실현하며` / `기업을 통한 사회공헌의 길을 걸어온 경동나비엔` / `일상의 모든 공간에 쾌적함을 전합니다.`
  - Title type ramp: `font-size: max(3.23vw, 62px); font-weight: 700`. Subtitle: `max(1.04vw, 20px); font-weight: 500`.
- **Video controls** (`.video-control` at bottom-left, `left: 12.5vw; bottom: 25vh`):
  - Play/pause icon button `btn-toggle-play` (white pause SVG)
  - Progress bar `.progress-bar > .bar` (240px wide, 2px tall, white)
- **Skip button** (`.btn-cover-skip`, bottom-right): text `SKIP`, white, letter-spacing 0.2em.
- **Interaction model:** Time-driven autoplay; SKIP click jumps to next section.

### Key class names: `main-cover`, `cover-inner`, `cover-video`, `cover-title`, `title-line`, `sub-title-line`, `video-control`, `btn-toggle-play`, `progress-bar`, `bar`, `btn-cover-skip`.

---

## Section 2 — Slide Business #1 (data-slide=1)
- **DOM:** `.main-slide-section[data-slide="1"] > .slide-inner > .slide-title + .slide-background > .background-dimmed + video.background-item`
- **Container size:** `125vh tall, 100vw wide`. Inner sticky at `top:0`, dim overlay on video.
- **Video:** `/videos/main_1.mp4`. Poster: `/_next/static/media/main_1.a365f3f6.webp`. Autoplays muted.
- **Title (white, centered horizontally between `left:10.42vw` and `right:10.42vw`, vertically at 50%):**
  - `고효율 난방, 온수 기술로`
  - `에너지 효율을 극대화하고`
  - `지구환경 보호에 기여합니다.`
  - (Comma rendered inside `<span class="arial">`; `<br class="isMo">` are mobile-only line breaks.)
- **Type:** `font-size: max(3.23vw, 62px); font-weight: 700; line-height: 1.4`. Color white.
- **Interaction model:** Scroll-driven. Title opacity/transform animate in (initial `opacity:0; translateY(calc(-50% + 100px))`).

### Key class names: `main-slide-section`, `slide-inner`, `slide-title`, `slide-background`, `background-dimmed`, `background-item`.

---

## Section 3 — Slide Business #2 (data-slide=2)
- Identical wrapper structure to Section 2 (`.main-slide-section[data-slide="2"]`).
- **Video:** `/videos/main_2.mp4`. Poster: `/_next/static/media/main_2.8321182e.webp`. `object-position: right center`.
- **Title text:**
  - `난방과 온수를 넘어`
  - `공기질 관리, 주방, 숙면까지`
  - `일상의 쾌적함을 책임집니다.`
- **Interaction model:** scroll-pinned, opacity ramp identical to Section 2.

---

## Section 4 — Solution Intro / "Home Space Map" (data-slide=3)
- **DOM:** `<div class="main-solution-intro" data-slide="3"> > .solution-intro-inner > .solution-intro-title + .solution-intro-map`
- **Wrapper height:** `150vh`, background white. Title block left, large home-cutaway map image right.
- **Title (left, dark, multi-line responsive):**
  - Headline — `우리는 생활의 중심이 되는 모든 공간에 최적화된 생활환경솔루션을 제공합니다.`
  - Sub — `포근한 욕실, 편안한 침실, 스마트한 거실, 쾌적한 주방까지 당신의 모든 공간에 경동나비엔이 함께합니다.`
- **Image:** `/images/main/main_home_intro.png` (3793 × 2133 PNG, served via `next/image`). Positioned absolutely on the right, scaled and panned during scroll. Aspect ratio `1707/960`.
- **Four interactive dots over the home image** (`button.solution-intro-map-dot`), each with tooltip — name + icon thumb:
  | Tooltip label | Icon | Initial top/left |
  | --- | --- | --- |
  | 스마트한 거실 | `/images/main/icon1.png` | top:391px, left:645px |
  | 편안한 침실 | `/images/main/icon2.png` | top:548px, left:879px |
  | 쾌적한 주방 | `/images/main/icon3.png` | top:269px, left:941px |
  | 포근한 욕실 | `/images/main/icon4.png` | top:371px, left:1042px |
- Dot graphic = four stacked `<div class="dot-1..dot-4">` rings (radiating pulse) + `.tooltip`.
- **Interaction model:** Scroll triggers title fade-up + map scales (`transform: translateY(-50%) scale(0.7) → 1` with opacity ramp). Dots become visible later in scroll.

### Key class names: `main-solution-intro`, `solution-intro-inner`, `solution-intro-title`, `title-line`, `sub-title-line`, `solution-intro-map`, `solution-intro-map-dot`, `dot-1..4`, `tooltip`.

---

## Section 5 — Solution Main / Four-Room Tabs (data-slide=4)
- **DOM:** `<div data-slide="4"> > .solution-main > .solution-main-inner > .solution-main-tab + .solution-main-tab-content × 4 + .product-point-wrap`
- **Wrapper size:** `100vw × 100vh`. `.solution-main-inner` is sticky.
- **Tab bar (`.solution-main-tab`):** Bottom of viewport, height `max(8.33vh, 80px)`, full-width, white. Four buttons + sliding indicator `.tab-indicator` (4px white border-top, animates `left` 0/25/50/75%).
  - Tab 1: `스마트한 거실` (default `.active`)
  - Tab 2: `편안한 침실`
  - Tab 3: `쾌적한 주방`
  - Tab 4: `포근한 욕실`
- **Each tab content panel (`.solution-main-tab-content`):**
  - Full-bleed background image `.solution-item-background` (1920×960)
    - smart → `/images/main/home1.webp`
    - relax → `/images/main/home2.webp`
    - pleasant → `/images/main/home3.webp`
    - cozy → `/images/main/home4.webp`
  - `.solution-item-info > .info-inner` (left-side content panel):
    - `<strong class="solution-label">` — lowercase English label (`smart`, `relax`, `pleasant`, `cozy`) in orange (`--TEXT_OR500`)
    - `<h5 class="tit-h2 solution-name">` — Korean room name, font-size `max(2.08vw, 40px)`, weight 800
    - `.solution-desc` — 2-line headline
    - `.solution-sub-desc` — body copy
    - `.solution-thumbs` — 2-up product thumbnails (`.thumb-item > .thumb > img + .text`)
  - `.product-point-wrap > .point-dot` — radiating dots overlaid on the background image, scaled in
- **Interaction model:** Click tabs (or auto-cycle?) switches `.active`. `tab-indicator` slides. `.solution-item-info` and `.solution-item-background` fade between states.

### Tab content payload — see SECTIONS_TEXT.md for verbatim copy.

### Key class names: `solution-main`, `solution-main-inner`, `solution-main-tab`, `solution-main-tab-button`, `tab-indicator`, `solution-main-tab-content`, `solution-item-background`, `solution-item-info`, `solution-label`, `solution-name`, `solution-desc`, `solution-sub-desc`, `solution-thumbs`, `thumb-item`, `product-point-wrap`, `point-dot`.

---

## Section 6 — Slide Business #3 / Solution Statement (data-slide=5)
- **DOM:** `<div class="main-slide-section" data-slide="5"> > .slide-inner > .slide-title + .slide-background > img.background-item`
- **Background asset:** STATIC IMAGE (not video) — `/images/main/main_esg.webp` (1920×960). Has scroll-parallax (`transform: translateY(-300px)`).
- **Title (white, centered, large):**
  - `생활환경솔루션 기업 경동나비엔은`
  - `공기와 물에 대한 깊은 이해를 바탕으로,`
  - `일상의 모든 공간에 최적의 환경을 제공합니다.`
- Same `.main-slide-section` style rules apply: `height: 125vh`, sticky inner.
- **Interaction model:** Scroll-driven fade/translate. Same title typography as Sections 2/3.

---

## Section 7 — Global HVAC (data-slide=6)
- **DOM:** `<div class="main-global" data-slide="6"> > .global-inner > .global-title + .global-background-wrapper + .global-information`
- **Wrapper size:** `100vw × 400vh` (4 viewports tall) with sticky inner. Background gradient: `linear-gradient(90deg, #000c1b 1.54%, #020e24 54.39%, #000a18 98.93%)` — deep navy.
- **Title (white, anchored top-center then translated):**
  - Headline — `국내를 넘어 세계로, 쾌적한 생활환경을 선도하는 글로벌 HVAC 사업으로 도약합니다.`
  - Sub — `34년 연속 업계 수출 1위를 지키고 있는 경동나비엔은 49개국에 친환경・고효율 제품을 수출하며, 글로벌 기업의 위상을 이어나가고 있습니다.`
- **Background video:** `/videos/main_global.mp4` inside `.global-background-wrapper`. Spacer span gives it a 37.33vw min-height. Initial scale 1.77, animated down on scroll.
- **Three rolling-counter info items (`.global-info-item`):**
  | Position | Counter target | Unit | Description |
  | --- | --- | --- | --- |
  | left | `4,000,000` (animated digits 0-9 rolling) | 대 | `2025' 북미 보일러/온수기 누적판매 4M 달성` / `2024' 12년 연속 북미 벽걸이 콘덴싱 가스보일러 1위` / `2024' 17년 연속 북미 순간식 가스온수기 1위` / `(BRG US, CA 판매수량 및 내부 판매자료 합산 기준)` |
  | right-top | `49` | 개국 | `세계 49개국에 보일러와 온수기 수출` / `미주 13개국, CIS 10개국` / `중동/아시아/오세아니아 13개국` / `유럽, 아프리카 13개국` |
  | right-bottom | `330,000` | ㎡ | `에코허브 10만평 규모로 부지 확장` / `단일공장 기준 세계 최대 보일러 생산시설` / `연간 439만대 생산능력 확대` / `AI 기반 스마트팩토리 구현` |
- **Decorative lines:** `.line-half-horizon`, `.line-vertical` — fade in to divide the three counters in a cross pattern.
- **Rolling counter DOM (`.rolling-counter`):** Each digit is a `.number-block` containing `<div class="number-single">0..9</div>` stacked vertically, scrolled by transform. Variables `--counter-font-size: 40px; --counter-height: 48px; --counter-item-height: 48px`.
- **Interaction model:** Scroll-driven. Counters animate when section enters viewport. Background video plays continuously.

### Key class names: `main-global`, `global-inner`, `global-title`, `global-background-wrapper`, `global-background-spacer`, `global-background`, `global-information`, `global-info-item.left|.right-top|.right-bottom`, `info-count`, `rolling-counter`, `counter-digit`, `number-block`, `number-single`, `unit`, `info-desc`, `info-sub-desc`, `line-half-horizon`, `line-vertical`.

---

## Section 8 — Sustainability ("Optimizing Around You") (data-slide=7)
- **DOM:** `<div class="main-sustainability" data-slide="7"> > .sustainability-inner > .sustainability-title × 2 + .sustainability-cover > video`
- **Wrapper height:** `300vh`, sticky inner with `overflow:hidden`.
- **Two title stacks** — one normal (`.sustainability-title`) and a copy with `.title-over` that sits at z-index 10 (this is for a clip-path reveal so the title appears both behind and over the video reveal).
- **Title text (both copies, English headline + Korean sub):**
  - Headline — `Optimizing` / `Around You`
  - Sub — `당신을 둘러싼 생활환경과 도시환경, 그리고 지구환경을 최적화합니다.`
- **Cover video:** `.sustainability-cover > video` with `src="/videos/main_esg.mp4"`, poster `/_next/static/media/main_esg_thumb.2e980296.webp`. Animated `clip-path: inset(17.65vw 0 0)` → `inset(0)` while `transform: scale(0) → 1`.
- **Type:** title color `--TEXT_GR900` (`#1a1a1a`), `font-weight: 700`. Positioned `top: max(29.17vh, 280px); left: 50%; transform: translateX(-50%)`.
- **Interaction model:** Scroll-driven scale + clip-path reveal; title fades from translated state.

### Key class names: `main-sustainability`, `sustainability-inner`, `sustainability-title`, `title-over`, `sustainability-cover`.

---

## Section 9 — Bottom Links / "지속가능한 미래를 위해" (data-slide=8)
- **DOM:** `<div class="main-bottom-links" data-slide="8"> > .bottom-links-inner > .bottom-links-title + .bottom-links-wrapper`
- **Background:** `/_next/static/media/bg_story.e8b8ba64.jpg` set as background-image on `.bottom-links-wrapper`, animated by `clip-path` reveal.
- **Title:** `지속가능한 미래를 위해` — dark `--TEXT_GR900`, `font-size: max(3.23vw, 62px); font-weight: 700; line-height: 1.4`. Padding `max(10.83vh, 104px)` top / `max(7.71vh, 74px)` bottom.
- **Two clickable areas** separated by a vertical line `.line-vertical`:
  | Area | Title | Description | CTA href |
  | --- | --- | --- | --- |
  | Left `.link-area` | `기업 이념/비전` | `<span>경동나비엔은 </span>기업을 통한 사회공헌을 실천합니다.` | `/about/vision` |
  | Right `.link-area` | `News & Media` | `<span>경동나비엔의 </span>지속 가능한 기술과 최신 소식을 전해드립니다.` | `/pr/press-release` |
- Each area has an `.btn-link` reading `바로가기` with white arrow SVG icon.
- **Interaction model:** Scroll fade-in (`opacity:0; translateY(100px)` → 0/1). `clip-path` opens to reveal background image.

### Key class names: `main-bottom-links`, `bottom-links-inner`, `bottom-links-title`, `bottom-links-wrapper`, `line-vertical`, `link-area`, `area-text`, `area-title`, `area-description`, `btn-link`.

---

## Section 10 — Pre-footer Sitemap (`.main-bottom-sitemap`)
- **DOM:** `<div class="main-bottom-sitemap"> > <nav class="sitemap-wrapper"> > 6 × .sitemap-block`
- White background. Padding `max(2.5vw, 48px) 0 max(3.91vw, 75px)`. Max-width `max(75vw, 1440px)`, centered.
- Six equal columns (`width: calc(100% / 6)`), separated by `box-shadow: inset 1px 0 0 #e6e6e6` (left border on every block but first).
- Each column = `.top-menu` link + `.menu-list` of sub-items. See **NAV_AND_FOOTER.md** for full menu tree.

---

## Footer (`.footer`)
- Dark grey background (`--BG_GR800` = `#333`), top border `--BORDER_GR700` (`#4d4d4d`).
- Padding `40px var(--spacing-x) 48px`. Inner max-width `1440px`.
- **Logo area** — logo (`/images/common/img_footer_logo.svg`, 113×18) + `[패밀리사이트]` toggle button (opens family-site drawer).
- **Menu area** — left utility links list + right "공식몰 나비엔 하우스" / "B2B" arrow links.
- **Bottom area** — reverse-flexed:
  - Right: SNS list (Instagram, YouTube, Naver Blog — circular white SVG icons at 0.5 opacity) + ISO27001 / ISO27701 mark images (tooltip on click).
  - Left: address `address.addr` + copyright `p.copyright` (grey `--TEXT_GR500`, font-size `--font-2xs` ≈ 14px).
- See **NAV_AND_FOOTER.md** for full text/links.

---

## Summary Section Count
| # | Working name | data-slide | Background medium | Type |
| --- | --- | --- | --- | --- |
| 1 | Main Cover Hero | — | Video (`main_cover_video.mp4`) | Time-driven autoplay |
| 2 | Slide Business 1 | 1 | Video (`main_1.mp4`) | Scroll-pinned |
| 3 | Slide Business 2 | 2 | Video (`main_2.mp4`) | Scroll-pinned |
| 4 | Solution Intro / Home Map | 3 | Static PNG (`main_home_intro.png`) | Scroll + hover dots |
| 5 | Solution Main 4-Tab | 4 | 4× WebP (`home1..home4.webp`) | Click tabs |
| 6 | ESG Solution Statement | 5 | Static WebP (`main_esg.webp`) | Scroll-pinned |
| 7 | Global HVAC (counters) | 6 | Video (`main_global.mp4`) | Scroll + rolling counters |
| 8 | Sustainability "Optimizing Around You" | 7 | Video (`main_esg.mp4`) | Scroll + clip-path reveal |
| 9 | Bottom Links | 8 | JPG (`bg_story.jpg`) | Scroll fade + clip reveal |
| 10 | Pre-footer Sitemap | — | White | Static nav |
| — | Footer | — | Dark grey | Static |

The right-rail indicator labels the count as `08` because it tracks only sections 1–8 (the cover plus 7 `data-slide` blocks). Sections 9–10 and the footer fall outside the indicator scope.
