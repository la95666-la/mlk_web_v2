# Inner-Page Design System — kdnavien.co.kr

> Extracted from 8 SSR HTML files in `docs/research/subpages/` + `docs/research/kdnavien-all.css` (the same bundle the homepage uses). Every CSS snippet below is **quoted verbatim** from the production CSS — no paraphrasing. Selectors are the actual class names rendered in production.

---

## 0. Tokens you must know first

Inner pages reuse the homepage tokens, but several values **shrink at the `1239px` breakpoint** — that single breakpoint flips desktop layout into tablet/mobile.

```css
/* :root — desktop default (≥1240px) */
--spacing-x:       clamp(20px, calc(20px + (100vw - 1240px) * 0.1363636364), 80px);
--spacing-x-neg:   clamp(-80px, calc(-24px + (100vw - 1240px) * -0.1272727273), -24px);
--spacing-y-lg:    160px;
--spacing-y-md:    80px;
--spacing-y-sm:    64px;
--spacing-y-xs:    40px;

--font-6xl: 72px;  --font-5xl: 68px;  --font-4xl: 40px;
--font-3xl: 34px;  --font-2xl: 30px;  --font-xl: 24px;
--font-lg: 20px;   --font-md: 18px;   --font-sm: 17px;
--font-xs: 15px;   --font-2xs: 14px;

--lh-md: 1.55555;  --lh-sm: 1.5;  --lh-normal: 1.4;  --lh-xs: 1.33;

--page-tit-box-height: 400px;          /* used by the sticky page-tit-box */

/* @media (max-width:1239px)  — mobile/tablet override */
--spacing-y-lg: 80px;  --spacing-y-md: 48px;  --spacing-y-sm: 40px;  --spacing-y-xs: 32px;
--spacing-x:    20px;
--font-6xl: 42px;  --font-5xl: 40px;  --font-4xl: 28px;
--font-3xl: 24px;  --font-2xl: 22px;  --font-md: 16px;
--page-tit-box-height: 200px;
```

Heading sizes (all from `kdnavien-all.css`):

```css
.tit-h1     { margin-bottom: 80px; font-size: var(--font-6xl); font-weight: 800; } /* desktop 72px / mobile 42px */
.tit-h2     { margin-bottom: 48px; font-size: var(--font-4xl); font-weight: 700; } /* 40px / 28px */
.tit-h3     { margin-bottom: 40px; font-size: var(--font-3xl); font-weight: 700; } /* 34px / 24px */
.tit-h4     { margin-bottom: 24px; font-size: var(--font-2xl); font-weight: 700; } /* 30px / 22px */
.tit-h4-lg  { font-size: var(--font-3xl); margin-bottom: 24px; }                   /* 34px / 24px */
.tit-h1 (mobile)    { margin-bottom: 52px; }
.tit-h3 (mobile)    { margin-bottom: 24px; }
```

`.tit-top-label` (the orange eyebrow seen above every `.tit-h4-lg`):

```css
.tit-top-label         { margin-bottom: 6px; color: var(--TEXT_OR500); font-size: var(--font-xs); font-weight: 700; }
.tit-top-label.size-md { font-size: var(--font-md); }   /* desktop label = 18px / 16px on mobile */
```

---

## 1. Common Page Shell

Every inner page is structurally:

```
<body>
  <header.global> ... </header>
  <main id="content" class="content">
     <!-- 1. HERO (one of the 3 variants in §2)              -->
     <!-- 2. SUB-NAV (optional, §3 — anchor or tab)          -->
     <!-- 3. SECTION BLOCKS (chained vertically, §5)         -->
  </main>
  <footer> ... </footer>
</body>
```

Two facts to internalize:

1. **There is no breadcrumb component on inner pages.** Where we currently render `<Breadcrumb>` in `src/components/page/PageHero.tsx`, kdnavien renders nothing — navigation context comes from the URL + the global GNB only.
2. **`<main id="content" class="content">` is the only wrapper.** All section spacing is owned by the section blocks (`.cont-wrap`, `.cont-wrap.full`, `.cont-wrap.column`), not the main element.

The horizontal container system:

```css
.cont-wrap.full        { margin-left: var(--spacing-x-neg); margin-right: var(--spacing-x-neg); }   /* bleed to viewport */
.cont-wrap.full .cont-wrap:not(.full) {
  position: relative;
  padding-left:  var(--spacing-x);
  padding-right: var(--spacing-x);
  box-sizing: content-box;                       /* IMPORTANT — content-box, not border-box */
}
.cont-wrap.small       { max-width: 1200px; }    /* narrow column (news, etc.) */
.cont-wrap.column      { display: flex; justify-content: space-between; align-items: flex-start; }
.cont-wrap.column>.tit-box  { width: 41.11111%; }    /* hard-coded 41.111% / 55.555% split */
.cont-wrap.column>.cont-box { width: 55.55555%; }
/* mobile: */
@media (max-width:1239px) { .cont-wrap.column { display: block; } .cont-wrap.column>.tit-box, .cont-wrap.column>.cont-box { width: auto; } }
```

Vertical rhythm rules (memorize these — they explain every gap on the site):

```css
.content .cont-wrap.column>.cont-box .cont-box-inr:not(:first-child)        { margin-top: var(--spacing-y-lg); }  /* 160 / 80 */
.content .cont-wrap.column>.cont-box .cont-box-inr:not(:first-child).small  { margin-top: var(--spacing-y-md); }  /* 80 / 48  */
.cont-wrap.full                                                              { margin-top: calc(var(--spacing-y-md) - var(--spacing-y-xs)); } /* 40 / 16 */
```

In other words: the gap between two top-level sections is **`--spacing-y-lg` (160px desktop / 80px mobile)** and the gap between two sub-blocks inside one section is **`--spacing-y-md` (80 / 48)**. Our current generic implementation hits ~96–128px gaps — too tight on desktop, too loose on mobile.

---

## 2. Hero Patterns (sub-page hero ≠ homepage cover)

The homepage uses a `.main-visual-wrap` with video; **every inner page uses one of three hero shells**, all noticeably shorter and quieter than the homepage cover.

### 2a. `.page-top-visual-wrap` — the dominant "image hero" (6 of 8 sample pages)

Used by: `about.html`, `about-vision.html`, `about-history.html`, `about-affiliates.html`, `esg-strategy.html`, `talent.html`.

HTML skeleton (literally from `about-vision.html`):

```html
<div class="cont-wrap full page-top-visual-wrap">
  <div class="cont-wrap visual-tit-area">
    <div class="visual-tit">
      <div class="tit-area page">
        <h2 class="tit-h1">기업 이념 · 비전</h2>
        <div class="tit-desc">변화하는 시장 환경 속에서…</div>
        <!-- optional 3rd line -->
        <div class="tit-sub-desc">…</div>
      </div>
    </div>
  </div>
  <div class="visual-area">
    <span class="img">
      <img src="/_next/static/media/sub_visual_vision.7539b2b5.webp" sizes="100vw" srcSet="… 640w … 3840w" />
    </span>
  </div>
</div>
```

CSS (verbatim):

```css
.page-top-visual-wrap                     { display:flex; align-items:center; position:relative; height:550px; }
.page-top-visual-wrap .visual-tit-area    { width:100%; }
.page-top-visual-wrap .visual-tit         { position:relative; color:var(--TEXT_WHITE); z-index:5; }
.page-top-visual-wrap .visual-area        { position:absolute; top:0; left:0; right:0; bottom:0; }
.page-top-visual-wrap .visual-area .img     { display:block; height:100%; }
.page-top-visual-wrap .visual-area .img img { width:100%; height:100%; object-fit:cover; }

/* the hero title block, scoped */
.tit-area.page                            { margin-bottom:0; padding-top:var(--spacing-y-lg); padding-bottom:var(--spacing-y-lg); }
.tit-area.page .tit-h1                    { opacity:0; transform:translateY(25px); transition:transform 1s, opacity 1s; }
.tit-area.page .tit-desc                  { font-weight:500; opacity:0; transform:translateY(25px); transition:transform 1s .5s, opacity 1s .5s; }
.tit-area.page .tit-sub-desc              { font-weight:500; opacity:0; transform:translateY(25px); transition:transform 1s 1s, opacity 1s 1s; }
.tit-area.page .tit-sub-desc              { margin-top:16px; font-size:var(--font-sm); line-height:var(--lh-sm); font-weight:400; word-break:keep-all; }  /* Korean variant */
.visual-tit.visible .tit-area.page .tit-h1,
.visual-tit.visible .tit-area.page .tit-desc,
.visual-tit.visible .tit-area.page .tit-sub-desc { transform:translateY(0); opacity:1; }

/* secondary line under .tit-h1 */
.tit-desc { margin-top:32px; font-size:var(--font-3xl); font-weight:700; word-break:break-word; }

/* @media (max-width:1239px) override */
.page-top-visual-wrap                     { align-items:flex-start; height:auto; padding-top:80px; padding-bottom:20px; }
.page-top-visual-wrap                     { height:440px; }  /* tablet portrait reset */
.tit-desc                                 { font-size:var(--font-2xl); }
```

**Dimensions, in concrete numbers:**

| Property | Desktop ≥1240px | Tablet/Mobile <1240px |
|---|---|---|
| Hero block height | `550px` (fixed) | `440px` if landscape, `auto` if portrait (`padding-top:80px; padding-bottom:20px`) |
| Vertical padding around `.tit-area.page` | `var(--spacing-y-lg)` = `160px` | `var(--spacing-y-lg)` = `80px` |
| `.tit-h1` size | `72px / 800 / mb 80px` | `42px / 800 / mb 52px` |
| `.tit-desc` size | `34px / 700` with `margin-top:32px` | `22px / 700` |
| `.tit-sub-desc` size | `17px / 500` with `margin-top:16px` | same |
| Background image | `<img sizes="100vw">` fills `.visual-area` absolutely, `object-fit:cover` | same |
| Overlay | **None.** No dark scrim. The title is white directly on the photo. | same |

**Entrance animation:** the `.visual-tit` gets a `.visible` class after mount/scroll; each line fades up (`translateY(25px) → 0`, `opacity 0 → 1`) with a `0s / 0.5s / 1.0s` cascade and `1s` duration. This is identical on every inner hero.

**Notable:** there is NO eyebrow / kicker / breadcrumb / CTA in this hero, only `h2.tit-h1` + `div.tit-desc` (+ optional `tit-sub-desc`). Buttons can sit in a `.btn-area` directly under, and they are auto-inverted to white via:
```css
.page-top-visual-wrap .visual-tit .tit-area.page .btn-area { margin-top: var(--spacing-y-xs); }
.page-top-visual-wrap .visual-tit .tit-area.page .btn-area .btn[class*=btn-] {
  filter: brightness(0) invert(1);     /* hard-invert any color icon/text to white */
  image-rendering: -webkit-optimize-contrast;
  background-color: transparent;
}
```

### 2b. `.cont-wrap.small` text-only hero (1 of 8: `pr-list.html`)

The news list page has **no big image hero at all**. It opens directly with a narrow text block:

```html
<div class="cont-wrap small">
  <div class="tit-area page">
    <h2 class="tit-h1">News</h2>
    <p class="desc sm">쾌적한 생활환경 파트너 경동나비엔의 다양한 소식을 알려드립니다.</p>
  </div>
</div>
```

```css
.cont-wrap.small                          { max-width:1200px; }
.tit-area.page                            { padding-top:var(--spacing-y-lg); padding-bottom:var(--spacing-y-lg); }
```

Title sits on plain white. This is the lightweight hero used for listing pages (news, board, FAQ-style content).

### 2c. `.cont-wrap.column` + `.visual-img` half-image hero (1 of 8: `product-boiler.html`)

The product detail page opens with a 2-column hero (title left, "business-map" graphic right), then later inserts a full-bleed `.visual-img` photo as a content separator:

```html
<div class="cont-wrap column">
  <div class="tit-box">
    <div class="tit-area page">
      <h2 class="tit-h1">Environment</h2>
      <p class="desc lg gray">우리가 살아가는 생활환경 전체가…</p>
    </div>
  </div>
  <div class="cont-box">
    <div class="business-map"> … pinned map graphic … </div>
  </div>
</div>
…later…
<div class="cont-wrap full">
  <div class="visual-img">
    <span class="img">
      <img class="is-pc"     src="/images/business/img_visual_boiler.webp" />
      <img class="is-mobile" src="/images/business/img_visual_boiler_mo.webp" />
    </span>
  </div>
</div>
```

```css
.visual-img                  { height:520px; }                                /* desktop */
.visual-img .img             { display:flex; justify-content:center; align-items:center; height:100%; overflow:hidden; }
.visual-img .img img         { width:100%; height:100%; min-height:100%; object-fit:cover; }
.visual-img .img img.is-mobile { display:none; }

/* @media (max-width:1239px) */
.visual-img                  { height:300px; }
.visual-img                  { height:auto; min-height:300px; aspect-ratio:375/300; }
.visual-img .img img.is-mobile { display:inline; }
.visual-img .img img.is-pc     { display:none; }
```

**Key takeaway for our build:** the product hero is NOT a photo with overlay text — it is a two-column "name + map/illustration" block. Photo comes later as a full-bleed separator.

### Hero variant summary

| Variant | Used by | Height (desktop) | Has bg image? | Layout | When to use |
|---|---|---|---|---|---|
| **A. `.page-top-visual-wrap`** | About, Vision, History, Affiliates, ESG, Talent | `550px` fixed | yes, full-bleed `<img>`, no overlay | centered, white text over image | Overview / value / topic pages — the default subpage hero |
| **B. `.cont-wrap.small` + `.tit-area.page`** | News list (pr-list) | auto (`160px` top + `160px` bottom padding) | no | left-aligned, black-on-white | Listing pages, no need for a "feature image" |
| **C. `.cont-wrap.column` + `.business-map`/`.visual-img`** | Products (boiler) | auto | no in title; full-bleed `.visual-img` block inserted later | 2-column, title left + map right | Product / category pages where an illustration replaces a photo backdrop |

---

## 3. Sub-Nav Patterns

Two distinct sub-nav components are used on inner pages. **Neither is the global GNB.** Both are sticky horizontal strips that hold the user's place inside a topic.

### 3a. `.kn-anchor.type-line.is-horizontal.is-sticky` — anchor scrollspy (about-history)

Used when a single page has multiple in-page sections you scroll to (history decades, product specs, etc.).

```html
<div class="kn-anchor-layout history-anchor">
  <div class="kn-anchor type-line is-horizontal is-sticky">
    <div class="anchor-wrap">
      <div class="anchor-list">
        <a class="btn-link anchor-item is-active">현재</a>
        <a class="btn-link anchor-item">2010년대</a>
        <a class="btn-link anchor-item">2000년대</a>
        <a class="btn-link anchor-item">1900년대</a>
        <a class="btn-link anchor-item">1980년대 이후</a>
        <div class="ink-bar"></div>
      </div>
    </div>
  </div>
  <div class="cont-wrap anchor-cont-wrap">
    <div id="history1" class="anchor-cont"> … </div>
    <div id="history2" class="anchor-cont"> … </div>
    …
  </div>
</div>
```

```css
.kn-anchor                              { /* base */ }
.kn-anchor.is-sticky                    { position:sticky; top:0; z-index:98; }
.kn-anchor.type-line:before             { content:""; position:absolute; bottom:0; left:0; width:100%; height:1px; background-color:var(--BORDER_GR200); }
.kn-anchor.is-horizontal .anchor-wrap   { display:flex; align-items:center; max-width:calc(1440px + var(--spacing-x)*2); margin:0 auto; overflow-x:auto; overflow-y:hidden; }
.kn-anchor .anchor-wrap::-webkit-scrollbar { display:none; }
.kn-anchor.is-horizontal .anchor-list   { flex-wrap:nowrap; column-gap:40px; padding:0 var(--spacing-x); }
.kn-anchor.type-line .anchor-list       { column-gap:32px; }
.kn-anchor.type-line .anchor-item       { margin:1px; padding:20px 0 24px; color:var(--TEXT_GR500); font-size:var(--font-sm); line-height:var(--lh-sm); white-space:nowrap; }
.kn-anchor.type-line .anchor-item.is-active { color:var(--TEXT_GR900); font-weight:600; }

.ink-bar                                { position:absolute; bottom:0; height:2px; background-color:var(--BORDER_GR900);
                                          transition: left .3s cubic-bezier(.645,.045,.355,1), width .3s cubic-bezier(.645,.045,.355,1), opacity .3s ease;
                                          opacity:0; width:0; z-index:1; }
```

The `.ink-bar` is a positioned underline that animates between active tabs (Material-style). It's the visual "active indicator", not a CSS pseudo on the item.

### 3b. `KNTab_wrap__T9UNV` (Ant Design Tabs wrapper) — true tab switcher

Used on pages where a single page exposes **siblings** under one topic and clicking should hot-swap content (ESG strategy switching between 전략 / 보고서 / 정책 / 평가결과, News between 회사소식 / 수상소식 etc, Products between 보일러 / 환기청정기 / 온수기).

```html
<div class="KNTab_wrap__T9UNV type-line is-sticky">
  <div class="nav-tab type-line pos-top is-scrollable">
    <div class="tab-wrap">
      <div class="tab-list">
        <a class="btn-link tab-item">전략</a>
        <a class="btn-link tab-item">보고서</a>
        <a class="btn-link tab-item">정책</a>
        <a class="btn-link tab-item">평가결과</a>
        <div class="ink-bar"></div>
      </div>
    </div>
  </div>
</div>
```

```css
.KNTab_wrap__T9UNV                                    { position:relative; }
.KNTab_wrap__T9UNV.is-sticky:has(.nav-tab)            { position:sticky; background-color:var(--BG_WHITE); z-index:98; }
.KNTab_wrap__T9UNV .nav-tab .tab-wrap                 { display:flex; align-items:center; max-width:calc(1440px + var(--spacing-x)*2); margin:0 auto; overflow-x:auto; overflow-y:hidden; }
.KNTab_wrap__T9UNV.small .nav-tab .tab-wrap           { max-width:calc(1200px + var(--spacing-x)*2); }
.nav-tab.type-line:after                              { content:""; position:absolute; left:0; bottom:0; width:100%; height:1px; background-color:var(--BORDER_GR200); }
.nav-tab.type-line .tab-list                          { column-gap:40px; }
.nav-tab.type-line .tab-item                          { margin:1px; padding:20px 1px 24px; color:var(--TEXT_GR500); font-size:17px; line-height:1.5; }
.nav-tab.type-line .tab-item.is-active                { position:relative; color:var(--TEXT_GR900); font-weight:600; }
.nav-tab.type-line .tab-item.is-disabled              { color:var(--TEXT_GR200); }
@media (max-width:1239px) { .nav-tab.type-line .tab-list { column-gap:32px; } }
```

`.kn-anchor` and `.KNTab_wrap` look nearly identical — same `ink-bar`, same colors (gr500 inactive, gr900 active, 600 weight), same sticky-with-white-bg behaviour. Differences:

| Behaviour | `.kn-anchor` | `KNTab_wrap` |
|---|---|---|
| Items are `<a href="#anchor-id">` | yes | no — buttons / Next links |
| Clicking scrolls page | yes | no, hot-swaps `.ant-tabs-tabpane` |
| Active state | scrollspy-driven | onClick state |
| Wrapper | `.kn-anchor-layout` (optional) | always `.KNTab_wrap__T9UNV` |
| Renders inside | inline in flow + sticky | inline in flow + sticky |
| Available widths | full / `small` 1200 | full / `small` 1200 |
| Variants | `.type-line`, `.type-text` (vertical, dot indicator) | `.type-line`, `.type-card` |

### 3c. `.kn-anchor.type-text.is-vertical` — vertical sidebar anchor (product tech anchors)

Used inside the product page next to a 2-column block, where the left tit-box holds vertical anchors and the right cont-box holds the scrollable techs.

```css
.kn-anchor.type-text .anchor-list           { flex-direction:column; align-items:flex-start; row-gap:16px; }
.kn-anchor.type-text .anchor-item           { align-items:flex-start; color:var(--TEXT_GR300); font-size:var(--font-md); line-height:var(--lh-md); }
.kn-anchor.type-text .anchor-item:after     { content:""; display:inline-block; width:6px; height:6px; margin-left:4px;
                                              background-color:var(--ICON_OR500); vertical-align:top; opacity:0; transition:opacity .3s; }
.kn-anchor.type-text .anchor-item.is-active        { color:var(--TEXT_GR900); }
.kn-anchor.type-text .anchor-item.is-active:after  { opacity:1; }   /* an orange dot fades in next to the active item */
```

### 3d. Mobile pill-shape anchor (`.mobile-top-anchor`)

On `<1240px`, anchors switch from underlined-tab style to rounded pill buttons:

```css
.mobile-top-anchor .kn-anchor .anchor-wrap            { padding:20px var(--spacing-x); margin-top:-20px; }
.mobile-top-anchor .kn-anchor .anchor-wrap .anchor-list { flex-direction:row; column-gap:12px; }
.mobile-top-anchor .kn-anchor .anchor-wrap .anchor-item {
  display:inline-flex; align-items:center;
  background:transparent; border:1px solid var(--BORDER_GR200); cursor:pointer;
  color:var(--TEXT_GR700); font-weight:500;
  padding:9px 15px; font-size:14px; line-height:1.4;
}
.mobile-top-anchor .kn-anchor .anchor-wrap .anchor-item.is-active {
  color:#fff; background:var(--BG_GR900); border:1px solid var(--BORDER_GR900);
}
```

---

## 4. The sticky `.page-tit-box` — a quirky desktop-only "title sidecar"

Several pages (about, about-vision, talent, esg, product-boiler) include this **invisible-on-mobile, sticky-on-desktop** block. It is one of the most signature kdnavien layouts: the page-level intro and section list stays pinned on the left while content scrolls on the right.

```html
<div class="page-tit-box">
  <div class="cont-wrap">
    <div class="tit-box"><h3 class="tit-h3">푸르른 산을 꿈꾸던 '무산 연탄'에서</h3></div>
    <div class="tit-box"><h3 class="tit-h3">국내를 넘어 세계로, …</h3></div>
    <div class="tit-box"><h3 class="tit-h3">생활의 '쾌적함'을 선사하는 …</h3></div>
    <!-- one tit-box per chapter -->
  </div>
</div>
```

```css
.wrapper:not(.main-wrap) .content:has(.page-tit-box)                 { --page-tit-box-height: 400px; }
.wrapper:not(.main-wrap) .content:has(.page-tit-box) .page-tit-box   { position:sticky; top:calc(var(--spacing-y-lg) + 40px); height:var(--page-tit-box-height); }
.wrapper:not(.main-wrap) .content:has(.page-tit-box) .page-tit-box .tit-box:has(.tit-h3) { display:none; visibility:visible; width:41.11111%; }
.wrapper:not(.main-wrap) .content .page-tit-box+.cont-wrap           { margin-top:calc(-1*var(--page-tit-box-height)); }   /* negative-margin trick to overlap */
.wrapper:not(.main-wrap) .content .page-tit-box~.cont-wrap           { pointer-events:none; }                              /* allow scroll past the sticky title */
.wrapper:not(.main-wrap) .content .page-tit-box~.cont-wrap>.cont-box { pointer-events:auto; }                              /* but content still clickable */

.wrapper:not(.main-wrap) .content:has(.page-tit-box.small)           { --page-tit-box-height: 200px; }

/* @media (max-width:1239px) — disabled */
.wrapper:not(.main-wrap) .content:has(.page-tit-box) .page-tit-box        { display:none; }
.wrapper:not(.main-wrap) .content:has(.page-tit-box) .tit-box:has(.tit-h3){ visibility:visible; }   /* sub-section titles re-appear in flow */
.wrapper:not(.main-wrap) .content .page-tit-box+.cont-wrap                { margin-top:var(--spacing-y-md); }
```

**How to implement:** render the page's chapter titles twice. The first copy goes inside `.page-tit-box > .cont-wrap > .tit-box` (sticky, only desktop, fades titles in/out as you scroll past their section). The second copy lives inside each `.cont-wrap.column > .tit-box` and is hidden on desktop (`display:none; visibility:visible`) but visible on mobile.

In practice the JS likely toggles which `.tit-box` inside `.page-tit-box` is `visible` based on the active section — implemented with intersection observer. **None of our current pages do this.**

---

## 5. Section Block Library

Every section the 8 pages use, ordered by frequency. All snippets are verbatim CSS.

### 5.1. `.cont-wrap.column` — 41/55 two-column (USED EVERYWHERE)

The single most common section layout. Title-left, content-right.

```css
.content .cont-wrap.column                         { display:flex; justify-content:space-between; align-items:flex-start; }
.content .cont-wrap.column>.tit-box                { width:41.11111%; }
.content .cont-wrap.column>.cont-box               { width:55.55555%; }
.content .cont-wrap.column.small>.tit-box          { width:33.33334%; }    /* narrower variant */

.content .cont-wrap.column>.cont-box .cont-box-inr:not(:first-child)        { margin-top: var(--spacing-y-lg); }
.content .cont-wrap.column>.cont-box .cont-box-inr:not(:first-child).small  { margin-top: var(--spacing-y-md); }
.content .cont-wrap.column>.tit-box .tit-area .txt-list                     { margin-top: 24px; }
.content .cont-wrap.column>.tit-box.global                                   { padding-top: 70px; }
.content .cont-wrap.column>.tit-box .kn-anchor                              { margin-top: var(--spacing-y-md); }

@media (max-width:1239px) {
  .cont-wrap.column                  { display:block; }
  .cont-wrap.column>.tit-box,
  .cont-wrap.column>.cont-box        { width:auto; }
  .cont-wrap.column>.tit-box         { position:static; top:auto; }   /* unsticks page-tit-box-driven sticky behavior */
}
```

### 5.2. `.about-chapter` / `.chapter-list` — staggered 2-up image-caption blocks (about overview)

Used on `about.html` to walk through a brand chronology like a magazine spread.

```css
.about-chapter .chapter-list           { display:flex; flex-wrap:wrap; justify-content:flex-start; align-items:stretch;
                                         margin: clamp(-120px,calc(-60px + (100vw - 1240px) * -.1363636364),-60px)
                                                 clamp(-40px,calc(-20px + (100vw - 1240px) * -.0454545455),-20px) 0; }
.about-chapter .chapter-list>li        { width:50%; padding: clamp(60px,calc(60px + (100vw - 1240px) * .1363636364),120px)
                                                              clamp(20px,calc(20px + (100vw - 1240px) * .0454545455),40px) 0; }
.about-chapter .chapter-list>li:nth-child(2n) { margin-top:120px; }   /* every other card pushed down — masonry feel */
.about-chapter .chapter-list>li .tit   { color:var(--TEXT_GR200);   /* light grey "Chapter 01" tag */
                                         font-size:var(--font-2xl); font-weight:700; }
.about-chapter .chapter-list>li .desc  { word-break:keep-all; margin-top:24px; font-size:var(--font-md); line-height:var(--lh-md); }
.about-chapter .chapter-list>li .img   { display:block; margin-top:24px; }
.about-chapter .chapter-list>li .img img { width:100%; height:auto; }

/* mobile collapses to 1 column with no stagger */
.about-chapter .chapter-list           { margin-top:-48px; }
.about-chapter .chapter-list>li        { padding-top:48px; width:100%; }
.about-chapter .chapter-list>li:nth-child(2n) { margin-top:0; }
```

### 5.3. `.about-perfor` — stats / metric strips (about overview)

Three large performance/credentials blocks:

```css
.about-perfor .perfor-item:not(:first-child) { margin-top: var(--spacing-y-md); }
.about-perfor .perfor-item .tit              { font-size: var(--font-2xl); font-weight: 700; }     /* "쾌적함을 선사하는 생활환경솔루션" */
.about-perfor .perfor-item .desc             { margin-top: 16px; color: var(--TEXT_GR700);
                                               font-size: var(--font-md); line-height: var(--lh-md); word-break: keep-all; }
.about-perfor .perfor-item .img              { display:block; margin-top:24px; overflow:hidden; }
.about-perfor .perfor-item .img img          { width:100%; height:auto; }
.about-perfor .perfor-item .list>li          { display:flex; justify-content:flex-start; align-items:baseline;
                                               padding: 20px 0; border-bottom: 1px solid var(--BORDER_GR100); }
.about-perfor .perfor-item .list>li .num     { flex-shrink:0; min-width:64px; color: var(--TEXT_GR200); font-weight:700; }
.about-perfor .perfor-item .list>li .num,
.about-perfor .perfor-item .list>li .txt     { font-size: var(--font-md); line-height: var(--lh-md); }
.about-perfor .perfor-item                    { display:flex; flex-direction:column; }
.about-perfor .perfor-item>*                  { width:100%; }
.about-perfor .perfor-item:has(img) .img      { margin:0 0 24px; order:1; }
.about-perfor .perfor-item:has(img) .tit      { order:2; }
.about-perfor .perfor-item:has(img) .desc     { order:3; }
```

### 5.4. `.history-list` — timeline (about-history)

The vertical-rail timeline. Each `.year-item` is itself a `.cont-wrap.column`-style 41/55 split.

```css
.history-list                                    { --month-min-width:170px; }
@media (max-width:1239px) { .history-list        { --month-min-width:192px; } }
@media (max-width:767px)  { .history-list        { --month-min-width:119px; } }

.history-list .year-item                         { display:flex; justify-content:space-between; align-items:flex-start;
                                                   margin-top: var(--spacing-y-lg); }
.history-list .year-item .year                   { position:sticky; top:calc(var(--spacing-y-lg) + 40px + 70px); width:41.11111%; }
.history-list .year-item .year .tit-h1           { margin-bottom:0; }     /* big year "2025" stays still while months scroll */
.history-list .year-item .year .img-box          { margin-top: var(--spacing-y-md); width:100%; max-width:400px; }
.history-list .year-item .year .img-box .img     { display:block; border-radius:16px; overflow:hidden; }
.history-list .year-item .year .img-box .label   { margin-top:16px; color: var(--TEXT_GR500); font-size: var(--font-sm); line-height: var(--lh-sm); }

/* months column */
.month-item                                      { display:flex; justify-content:flex-start; align-items:stretch;
                                                   position:relative; padding-left:48px; }
.month-item:not(:first-child)                    { margin-top: var(--spacing-y-sm); }
.month-item:before                               { content:""; position:absolute; top:10px; left:2px; z-index:2;
                                                   width:20px; height:20px;
                                                   background-color:var(--BG_WHITE);
                                                   border:5px solid var(--BORDER_OR500);     /* orange ring dot */
                                                   border-radius:50%; }
.month-item:last-child:after                     { content:""; position:absolute; top:20px; left:12px;
                                                   width:1px; height:100%;
                                                   background-color:var(--BG_WHITE); z-index:1; }
.month-item .month                               { min-width: var(--month-min-width, 88px); padding-right:28px; flex-shrink:0;
                                                   font-size: var(--font-2xl); font-weight:700; }
@media (max-width:1239px) { .month-item .month   { font-size: var(--font-3xl); } }
.month-item .item-list                           { display:flex; flex-direction:column; justify-content:center; align-items:flex-start;
                                                   font-size: var(--font-md); line-height: var(--lh-md); }
```

Plus an intro card above the year list (the "history-top"):

```css
.history-top .text-area                          { padding: var(--spacing-y-md) 0 0; }
.history-top .text-area .tit-small               { font-size: var(--font-sm); font-weight:700; }   /* "2025 - 2020" */
.history-top .text-area .desc                    { margin-top:16px; font-size: var(--font-3xl); font-weight:700; }
.history-top .img-area                           { position:relative; display:block; height:440px; border-radius:20px; overflow:hidden; margin-top: var(--spacing-y-md); }
.history-top .img-area .img                      { position:absolute; top:0; left:0; width:100%; height:100%; }
.history-top .img-area .img img                  { width:100%; height:100%; object-fit:cover; }
@media (max-width:1239px) { .history-top .img-area { height:auto; aspect-ratio:350/200; } }
```

### 5.5. `.affiliates-list` — 2-up logo + paragraph grid (about-affiliates)

```css
.affiliates-list                     { display:flex; flex-wrap:wrap; justify-content:flex-start; align-items:stretch;
                                       margin: var(--spacing-y-md) -12px var(--spacing-y-md-neg); }
.affiliates-list>li                  { width:50%; padding: 0 12px var(--spacing-y-md); }
.affiliates-list>li .img             { display:block; position:relative; width:100%; margin-bottom:16px;
                                       padding-top: 51.54639%;                /* fixed 1.94:1 aspect ratio */
                                       background-color: #fafafa;             /* very light grey card bg */
                                       overflow:hidden; }
.affiliates-list>li .img img         { position:absolute; left:50%; top:50%; width:auto; transform:translate(-50%,-50%); }
.affiliates-list>li .img img         { height:16%; }   /* logo height = 16% of card — small, centered logo */
.affiliates-list>li .desc            { font-size:16px; line-height: var(--lh-sm); color: var(--TEXT_GR700); letter-spacing:-.01em; }
@media (max-width:767px) { .affiliates-list>li { width:100%; } }
```

This is the model we'd use for our brand matrix: rectangular `#fafafa` card, tiny centered logo (~16% height), paragraph below.

### 5.6. `.brand-message-list` / `.brand-slogan` / `.brand-value-list` — vision page primitives

```css
/* desktop: 3 orange-outlined pill cards in a row */
.brand-message-list                  { display:flex; justify-content:space-between; align-items:stretch; margin-top:24px; }
.brand-message-list .brand-message-item {
  display:flex; justify-content:center; align-items:center;
  width: calc((100% - 24px) / 3); min-height:160px;
  color: var(--TEXT_OR500); font-size: var(--font-sm); font-weight:500; line-height: var(--lh-sm);
  word-break: keep-all;
  border-radius: 12px;
  border: 1px solid var(--TEXT_OR500);
  text-align: center;
  background: linear-gradient(180deg, rgba(255,139,56,.1), rgba(255,139,56,0));
  padding: 20px;
}
@media (max-width:1239px) {
  .brand-message-list                { flex-direction:column; gap:12px; background-color:#fafafa; padding:20px 20px 12px; border-radius:12px 12px 0 0; margin-top:16px; }
  .brand-message-list .brand-message-item { width:100%; min-height:0; }
}

/* slogan capsule under the messages */
.brand-slogan                        { display:flex; flex-direction:column; row-gap:4px; text-align:center;
                                       border-radius:12px; background-color:#fafafa; padding:30px 0; margin-top:24px; }
.brand-slogan .slogan-title          { color: var(--TEXT_GR900); font-size:20px; }
.brand-slogan .slogan-text           { color: var(--TEXT_GR700); font-size: var(--font-sm); line-height:1.5; }
@media (max-width:1239px) {
  .brand-slogan                      { row-gap:16px; border-radius:0 0 12px 12px; padding:20px 20px 30px; margin-top:0; }   /* attaches to messages above */
}

/* core values: stacked rows with border separator */
.brand-value-list .brand-value-item              { border: solid var(--BORDER_GR100); border-width:0 0 1px; padding:30px 20px; }
.brand-value-list .brand-value-item:first-child  { border-top-width:1px; }
.brand-value-list .brand-value-item .tit-h4      { font-size: var(--font-2xl); margin-bottom:12px; }
@media (max-width:1239px) {
  .brand-value-list .brand-value-item            { padding:25px 8px; }
  .brand-value-list .brand-value-item .tit-h4    { font-size: var(--font-xl); line-height: var(--lh-lg); margin-bottom:12px; }
}
```

Note: each `.brand-value-item` is preceded by a `.tit-top-label.size-md` (the orange eyebrow, e.g. "Valuable Companion") + `h5.tit-h4`.

### 5.7. `.ci-down` / `.ci-color` / `.ci-symbol` / `.ci-identity` — brand-asset blocks (vision)

```css
/* Download row (CI/BI files): two cards side-by-side, file icon + title + AI/PNG buttons */
.ci-down                          { display:flex; justify-content:flex-start; align-items:stretch; margin:-24px -12px 0; }
.ci-down .down-item               { flex:1 1 auto; margin:24px 12px 0; }
.ci-down .down-item .info-area    { display:flex; justify-content:space-between; align-items:center; margin-top:16px; }
.ci-down .down-item .info-area .tit { font-size: var(--font-lg); font-weight:700; }
.ci-down .down-item .info-area .btn-area { margin: 0 0 0 24px; flex-shrink:0; }
.ci-down .down-item .info-area .btn-area .btn:not(:first-child) { margin-left:8px; }
@media (max-width:1239px) { .ci-down { margin-top:0; flex-wrap:wrap; } }

/* Color cards: two giant 50/50 color swatches with data tables below */
.ci-color>ul                              { display:flex; flex-wrap:wrap; justify-content:space-between; align-items:stretch; margin-top:24px; }
.ci-color>ul .color-item                  { display:flex; flex-direction:column; width: calc(50% - 12px); }
.ci-color>ul .color-item .info-area       { display:flex; align-items:center; height:100%; padding:40px 0 40px 40px; color: var(--TEXT_WHITE); }
.ci-color>ul .color-item .info-area .tit  { font-size: var(--font-xl); width:100%; font-weight:700; }
.ci-color>ul .color-item .info-area .desc { margin-top: var(--spacing-y-xs); font-size: var(--font-sm); line-height: var(--lh-sm); }
.ci-color>ul .color-item .data-area       { padding:32px; border:1px solid var(--BORDER_GR100); border-top:0;
                                            font-size: var(--font-sm); line-height: var(--lh-sm); }
.color-item.is-or .info-area              { background-color: var(--BG_OR500); }   /* #FF730F */
.color-item.is-nv .info-area              { background-color: #0e3173; }            /* deep navy */
```

The `.message-inner` spans inside the manifesto block are just `display: inline` text fragments with the highlighted phrase wrapped in `<span class="bold">…</span>` (font-weight 700).

### 5.8. `.esg-strategy` — vision diagram + pillars (esg-strategy)

A signature kdnavien "circle-with-bullets" diagram for ESG.

```css
.esg-strategy [class^=item-]                 { text-align:center; }
.esg-strategy [class^=item-] .tit            { margin-bottom:16px; color: var(--TEXT_OR500); font-size: var(--font-sm); line-height: var(--lh-sm); font-weight:700; }
.esg-strategy [class^=item-] .sub            { font-size: var(--font-2xl); font-weight:700; word-break:keep-all; }

.esg-strategy .top-area                      { display:flex; justify-content:space-between; align-items:stretch; }
.esg-strategy .top-area .company             { flex-shrink:0; display:flex; justify-content:center; align-items:center; }
.esg-strategy .top-area .company .inner      { position:relative; width:260px; height:260px; padding:30px;
                                               background-color: var(--BG_OR50); border-radius:50%; z-index:2; }   /* the orange "logo halo" */
.esg-strategy .top-area .company .inner:before,
.esg-strategy .top-area .company .inner:after { content:""; position:absolute; top:50%; z-index:1;
                                               width:8px; height:8px; background-color: var(--ICON_OR500); border-radius:50%; }
.esg-strategy .top-area .company .inner:before { left:0;  transform:translate(-50%,-50%); }
.esg-strategy .top-area .company .inner:after  { right:0; transform:translate(50%,-50%); }
.esg-strategy .top-area .company .img        { position:relative; display:block; width:100%; height:100%;
                                               background-color: var(--BG_WHITE); border-radius:50%;
                                               box-shadow: 0 2px 12px rgba(255,115,15,.25); }
.esg-strategy .top-area .company .img img    { position:absolute; left:50%; top:50%; width:auto; height:11%; transform:translate(-50%,-50%); }
.esg-strategy .top-area [class^=item-]       { display:flex; justify-content:center; align-items:center; flex-direction:column;
                                               flex:1 1; position:relative; padding:38px 0; }

.item-slogan                                 { margin-top: var(--spacing-y-sm); }
.item-slogan:before                          { content:""; display:inline-block; width:16px; height:40px;
                                               margin-bottom: var(--spacing-y-sm);
                                               background: url(/_next/static/media/icon_esg_arrow.7d9ca054.svg) no-repeat 50%; }   /* down-arrow connector */
.item-slogan .desc                           { margin-top:8px; color: var(--TEXT_GR700); font-size: var(--font-md); line-height: var(--lh-md); }

.item-pillar                                 { margin-top: var(--spacing-y-md); }
.item-pillar .tit                            { margin-bottom:24px; }
.pillar-list                                 { display:flex; flex-wrap:wrap; justify-content:flex-start; align-items:stretch;
                                               margin:-24px -12px 0; text-align:left; }
.pillar-list>li                              { display:flex; flex-direction:column; justify-content:space-between; align-items:flex-start;
                                               width: calc(33.33333% - 24px); margin:24px 12px 0;
                                               padding:40px; background-color: var(--BG_GR50); }
.pillar-list>li .sub                         { margin-bottom:24px; font-size: var(--font-xl); }
.pillar-list>li .list>li                     { display:flex; justify-content:flex-start; align-items:flex-start;
                                               font-size: var(--font-md); line-height: var(--lh-md); }
.pillar-list>li .list>li .num                { flex-shrink:0; margin-right:16px; color: var(--TEXT_GR200); font-weight:700;
                                               font-feature-settings:"tnum"; font-variant-numeric:tabular-nums; }
.pillar-list>li .list>li:not(:first-child)   { margin-top:8px; }
.pillar-list>li .list>li .desc               { color: var(--TEXT_GR700); }
.pillar-list>li .icon                        { margin-top: var(--spacing-y-md); margin-left:auto; width:72px; height:72px; font-size:72px; }
@media (max-width:1239px) { .pillar-list>li  { padding:32px; } }
```

### 5.9. `.card-list.card.news` — news/article grid (pr-list)

```css
.card-list                              { display:flex; flex-wrap:wrap; justify-content:flex-start; align-items:stretch;
                                          margin: 0 -12px var(--spacing-y-sm-neg); }
.card-list>li                           { width: 33.3333%; padding: 0 12px var(--spacing-y-sm); }
.card-list>li .card-item                { display:block; width:100%; }
.card-list>li .card-item .img           { display:block; position:relative; width:100%; margin-bottom:20px; overflow:hidden;
                                          padding-top: 58.07291%;     /* news card image ratio ~1.72:1 */ }
.card-list>li .card-item .img img       { position:absolute; left:50%; top:50%; width:100%; height:auto; min-height:100%;
                                          transform:translate(-50%,-50%); object-fit:cover; }
.card-list>li .card-item .title         { min-height: calc(var(--lh-md) * 2em); }   /* reserve 2 lines */
```

A `<span class="category">` (회사소식 / 수상소식 / 신제품소식 — pill-shaped category tag) sits above the title, and a `<span class="date">` (YYYY-MM-DD) sits below.

Pagination (`.kn-pagination`):

```css
.kn-pagination                          { display:flex; justify-content:center; align-items:center; gap:4px;
                                          margin-top: var(--spacing-y-xs); }
.kn-pagination [class^=page-item]       { display:inline-block; }
.kn-pagination [class^=page-item].active .page-link { color: var(--TEXT_GR900); font-weight:700; }
.kn-pagination.is-mobile                { display:none; }   /* desktop variant */
.board-list.card~.kn-pagination         { margin-top: var(--spacing-y-md); }
```

Plus a search/filter bar:

```css
.board-head                             { display:flex; flex-direction:row-reverse; flex-wrap:wrap;
                                          justify-content:space-between; align-items:flex-start; margin-bottom:24px; }
.board-head .total                      { flex-shrink:0; margin-right:auto;
                                          font-size: var(--font-sm); line-height: var(--lh-sm); }
.board-head .total>em                   { color: var(--TEXT_OR500); font-weight:700; }
.board-head .utils                      { display:flex; justify-content:flex-end; align-items:center; flex:1 1 auto; }
.board-head .utils .kn-search           { width: 335px; max-width: 100%; }
@media (max-width:1239px) {
  .board-head                           { flex-direction:column; align-items:flex-start; }
  .board-head .utils                    { width:100%; margin-bottom:24px; }
  .board-head .utils .kn-search         { width:100%; }
}
```

### 5.10. `.business-tech` — product tech feature blocks (product-boiler)

Each tech item is a video/image + heading + description + footnote:

```css
.business-tech .tech-item:not(:first-child) { margin-top: var(--spacing-y-md); }
.business-tech .tech-item .media            { margin-bottom: 24px; }
.business-tech .tech-item .media .video,
.business-tech .tech-item .media .img       { display:block; overflow:hidden; }
.business-tech .tech-item .media .img img,
.business-tech .tech-item .media .video video { width:100%; height:auto; }
.business-tech .tech-item .label            { display:block; margin-bottom:16px; font-size: var(--font-lg); font-weight:700; }
.business-tech .tech-item .sub-desc         { margin-top:16px; color: var(--TEXT_GR500);
                                              font-size: var(--font-xs); line-height: var(--lh-normal); }   /* footnote */
.business-tech .tech-item .sub-desc:before  { margin-right:4px; content:"*"; }    /* automatic asterisk */
```

`.business-perfo` (stat strips on product pages):

```css
.business-perfo                       { margin-top: var(--spacing-y-md); }
.business-perfo .tit                  { font-weight: 700; }
.business-perfo .tit:after            { content:""; display:inline-block; width:8px; height:8px; margin-left:4px;
                                        background-color: var(--ICON_OR500); vertical-align:top; }   /* orange dot accent */
.business-perfo>.tit                  { margin: var(--spacing-y-sm) 0 16px; color: var(--TEXT_GR500); }
.business-perfo .perfo-item           { position:relative; padding: var(--spacing-y-sm) 0; }
.business-perfo.global-perfo .perfo-item .perfo>em { font-size: var(--font-2xl); }
```

`.business-map` (interactive sector map):

```css
.business-map .map                                                      { display:inline-block; position:relative; margin-right:-16%; }
.business-map .map img                                                  { max-width:100%; height:auto; }
.business-map .map .pin-list [class^=pin-]                              { display:flex; flex-direction:column; justify-content:space-between; align-items:center;
                                                                          position:absolute; gap:14px; transform: translate(-50%,-50%); }
.business-map .map .pin-list [class^=pin-]:after                        { content:""; display:block; width:8px; height:8px;
                                                                          background-color: var(--BG_WHITE); border:4px solid var(--PALLATE_GR400);
                                                                          border-radius:50%; box-shadow: 0 0 16px 0 #444; }
.business-map .map .pin-list [class^=pin-] .text-box                    { display:inline-block; position:relative;
                                                                          padding:8px 16px; background-color: var(--BG_WHITE); border-radius:50px;
                                                                          color: var(--TEXT_GR300); font-size: var(--font-sm); line-height: var(--lh-sm);
                                                                          font-weight:700; text-align:center; box-shadow: 0 0 16px 0 rgba(0,0,0,.08); z-index:1; }
```

### 5.11. `.def-info-list` — definitional list with orange-dot accent (talent careers)

```css
.def-info-list .list-item                { position:relative; padding: var(--spacing-y-sm) 0; }
.def-info-list .list-item:first-child    { padding-top:0; }
.def-info-list .list-item:after          { content:""; position:absolute; bottom:0; left:0; z-index:1;
                                           width:100vw; height:1px; background-color: var(--BORDER_GR100); }   /* note: 100vw, full-bleed underline */
.def-info-list .list-item .tit           { font-size: var(--font-2xl); font-weight:700; }
.def-info-list .list-item .tit:after     { content:""; display:inline-block; width:8px; height:8px; margin-left:4px;
                                           background-color: var(--ICON_OR500); vertical-align:top; }   /* the orange period */
.def-info-list .list-item .txt-list.desc { color: var(--TEXT_GR700); }
```

### 5.12. `.def-num-list` — numbered metric list (talent careers)

```css
.def-num-list:not(:first-child)           { padding-top: var(--spacing-y-md); }
.def-num-list .list-item                  { display:flex; justify-content:flex-start; align-items:stretch; gap:16px;
                                            position:relative; padding: var(--spacing-y-sm) 0; border-bottom: 1px solid var(--BORDER_GR100); }
.def-num-list .list-item:first-child      { padding-top:0; }
.def-num-list .list-item .tit             { flex-shrink:0; font-size: var(--font-2xl); font-weight:700; }
.def-num-list .list-item .tit .num        { margin-right:8px; }
.def-num-list .list-item .num             { flex-shrink:0; color: var(--TEXT_OR500);
                                            font-size: var(--font-2xl); font-weight:700;
                                            font-feature-settings:"tnum"; font-variant-numeric: tabular-nums; }
.def-num-list .list-item .desc            { display:inline-flex; justify-content:flex-start; align-items:center; color: var(--TEXT_GR700); }
```

### 5.13. `.talent-welfare` — 3-up icon-card grid (talent)

```css
.talent-welfare                           { display:flex; flex-wrap:wrap; justify-content:flex-start; align-items:stretch;
                                            margin: var(--spacing-y-md-neg) -20px 0; }
.talent-welfare>li                        { width: 33.33333%; padding: var(--spacing-y-md) 20px 0; }
.talent-welfare>li .icon                  { display:inline-block; margin-bottom:24px; width:72px; height:72px; font-size:72px; }
.talent-welfare>li .tit                   { font-size: var(--font-xl); font-weight:700; }
.talent-welfare>li .desc                  { color: var(--TEXT_GR700); }
```

### 5.14. `.service-guide` / `.service-guide-list` — dark CTA strip (product page foot)

```css
.service-guide                            { color: var(--TEXT_WHITE); }   /* set by parent .cont-wrap.full.foot bg-dark */
.service-guide-list                       { display:flex; flex-wrap:wrap; justify-content:flex-start; align-items:stretch;
                                            margin: var(--spacing-y-sm) -12px -24px; }
.service-guide-list>li                    { flex:1 1; margin:0 12px 24px; padding:24px 16px;
                                            background-color:#2a2a2a;            /* near-black card */
                                            font-size: var(--font-md); text-align:center; }
.service-guide-list>li .icon              { display:block; margin: 0 auto 8px; width:72px; height:72px; font-size:72px; }
.service-guide-list>li .icon img          { display:block; width:100%; height:100%; }
@media (max-width:1239px) {
  .service-guide-list                     { flex-wrap:wrap; margin: var(--spacing-y-sm) -10px -20px; }
  .service-guide-list>li                  { flex:auto; margin:0 10px 20px; padding:16px; width:calc(33.33333% - 20px); }
}
```

### 5.15. `.cont-video-box` — embedded poster + play button (vision page)

```css
.cont-video-box                           { position:relative; width:100%; padding-top:56.25%;     /* 16:9 */ overflow:hidden;
                                            background-color: var(--BG_GR900); }
.cont-video-box video                     { position:absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; }
.cont-video-box .video-ctrl               { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); z-index:10; opacity:1; transition: opacity .3s ease; }
.cont-video-box .video-ctrl .btn-play     { display:flex; justify-content:center; align-items:center; width:48px; height:48px;
                                            background-color: var(--BG_OR500); border-radius:50%; color:#fff; }   /* orange round play button */
.cont-video-box .video-ctrl .btn-play.is-playing:not(:focus-visible) { opacity:0; cursor:default; }
.cont-video-box .iframe-poster            { position:absolute; inset:0; }
.cont-video-box .iframe-poster img        { width:100%; height:100%; object-fit:cover; }
```

### 5.16. `.area-tbl` / `.table-row` — definition table (about company profile)

```css
.area-tbl                                 { position:relative; margin: 16px -1px 0 0; border-top: 1px solid var(--BORDER_GR900); }
.area-tbl:after                           { content:""; position:absolute; top:0; right:0; bottom:0; width:1px;
                                            background-color: var(--BG_WHITE); }
.area-tbl table                           { width:100%; table-layout:fixed; border-collapse:collapse; border-spacing:0; }
.area-tbl table .txt-list                 { margin:0; }
.area-tbl+.area-tbl                       { margin-top: var(--spacing-y-xs); }
```

(label-value rows separated by `--BORDER_GR100`, used for things like "기업명 / ㈜경동나비엔, 대표이사 / …, 설립일 / 1978년 3월")

### 5.17. `.kn-swiper` — product carousel (product-boiler)

```css
.kn-swiper                                                                      { position:relative; }
.kn-swiper .swiper-pagination                                                   { font-size:0; }
.kn-swiper .swiper-pagination.swiper-pagination-bullets                         { bottom:0; }
.kn-swiper .swiper-pagination.swiper-pagination-bullets .swiper-pagination-bullet { margin:0 2px; background: var(--PALLATE_GR200); opacity:1; }
.kn-swiper .swiper-pagination.swiper-pagination-bullets .swiper-pagination-bullet-active { width:24px; background: var(--BG_OR500); border-radius:5px; }
```

Built on Swiper.js (`.swiper-button-prev/next`, `.knswiper-button-prev/next`).

---

## 6. Scroll-Driven Behaviors

| Behaviour | Where | How it's implemented |
|---|---|---|
| **Hero text fade-up** | every `.page-top-visual-wrap` | JS adds `.visible` to `.visual-tit` on mount/intersect → 3 stagger `opacity:0→1 + translateY(25px→0)`, durations 1s / 1s+.5s delay / 1s+1s delay |
| **Sticky in-page anchors** | history, products, ESG, news | `.kn-anchor.is-sticky` and `.KNTab_wrap.is-sticky` → `position:sticky; top:0; z-index:98; background-color:var(--BG_WHITE)` |
| **Ink-bar slide** | both anchors and tabs | `.ink-bar { position:absolute; bottom:0; height:2px; background:var(--BORDER_GR900); transition: left .3s cubic-bezier(.645,.045,.355,1), width .3s cubic-bezier(.645,.045,.355,1), opacity .3s ease; }` — JS sets `left` + `width` based on active item's `getBoundingClientRect()` |
| **Sticky page-tit-box** | about, about-vision, talent, product, ESG | `.page-tit-box { position:sticky; top: calc(var(--spacing-y-lg) + 40px); height:400px; }` + `+.cont-wrap { margin-top: calc(-1 * var(--page-tit-box-height)); }` → content scrolls UNDER the pinned title block; JS toggles which inner `.tit-box.visible` based on scroll |
| **Sticky `.year`** | about-history `.history-list .year-item .year` | `position:sticky; top:calc(var(--spacing-y-lg) + 40px + 70px)` — the year heading sticks as you scroll past months |
| **Vertical anchor dot fade** | product anchors | `.kn-anchor.type-text .anchor-item:after` with `opacity:0 → 1, transition: opacity .3s` on active |
| **Mobile-anchor pill swap** | <1240px | `.mobile-top-anchor` reskin to pill buttons |
| **Swiper carousels** | product carousel | Swiper.js — bullet pagination, prev/next buttons; active bullet morphs to `24px` orange capsule |
| **NO parallax, NO scroll-triggered numbers, NO scroll-snap.** | — | The site is deliberately calm: only fades + sticky positioning. |

---

## 7. Typography overrides specific to inner pages

| Token / selector | Desktop value | Mobile value | Notes |
|---|---|---|---|
| `h2.tit-h1` (hero) | 72px / 800 | 42px / 800 | universal page title in `.tit-area.page` |
| `.tit-desc` | 34px / 700 | 22px / 700 | secondary line under hero `.tit-h1` |
| `.tit-sub-desc` | 17px / 400-500 | 17px / 400-500 | tertiary tagline; `margin-top:16px` |
| `h3.tit-h3` (section) | 34px / 700, mb 40px | 24px / 700, mb 24px | left-column section title |
| `h4.tit-h4-lg` | 34px / 700, mb 24px | 24px / 700, mb 24px | sub-section title |
| `h4.tit-h4`, `h5.tit-h4` | 30px / 700, mb 24px | 22px / 700, mb 24px | smaller card titles |
| `.tit-top-label` | 15px / 700, color OR500, mb 6px | same | the orange eyebrow above titles |
| `.tit-top-label.size-md` | 18px / 700, OR500 | 16px / 700, OR500 | larger eyebrow variant |
| `.txt-list.font-md` | 18px / lh 1.555 | 16px / lh 1.5 | body paragraph |
| `.txt-list.font-md.font-c2` | 18px / lh 1.555 | 16px / lh 1.5 | body in colored container |
| `.font-2xl.bold` | 30px / 700 | 22px / 700 | callout statement (talent) |
| Tab/anchor item | 17px / 500 (inactive) → 17px / 600 (active) | same | sub-nav text |

Specific Korean handling that we must preserve: `:lang(ko) .tit-area.page .tit-sub-desc { word-break: keep-all; }` and many `word-break: keep-all` rules. Since Millink is Chinese, we should use `:lang(zh) { word-break: keep-all; }` or just `word-break: keep-all` site-wide for CJK.

---

## 8. Hero-asset reference (each topic has its own image)

`/_next/static/media/sub_visual_{topic}.{hash}.webp` is the inner-page hero background pattern. Confirmed assets (all are `<img>` not video):

| Topic | Asset path |
|---|---|
| About / overview | `/_next/static/media/sub_visual_about.73fab54a.webp` |
| About / Vision | `/_next/static/media/sub_visual_vision.7539b2b5.webp` |
| About / History | `/_next/static/media/sub_visual_history.9452169f.webp` |
| About / Affiliates | `/_next/static/media/sub_visual_affiliates.69f9e34e.webp` |
| ESG / Strategy | `/_next/static/media/sub_visual_strategy.8a885fb0.webp` |
| Talent | `/_next/static/media/sub_visual_talent.45481f8c.webp` |
| News (pr-list) | (no hero image) |
| Products / Boiler | (no hero image; uses `business-map` + `visual-img`) |

Each major subnav node owns its own image. No hero videos are used on inner pages — videos only appear inline as `.cont-video-box` (vision manifesto, ~16:9) or `.business-tech .media .video` (product tech demos, e.g. `/images/business/video_boiler_tech1.mp4`).

---

## 9. Differences from our current generic B2B implementation

The HOMEPAGE matches kdnavien's stack. The INNER pages we have at `src/app/{about,brands,products,solutions,…}/page.tsx` were built in a generic B2B way and diverge in these specific ways:

1. **Our `PageHero` has a navy gradient + dark scrim + breadcrumb + eyebrow + CTA.**  Kdnavien hero has none of these. It's a single white-on-photo title with two short paragraphs and a fade-up entrance — no breadcrumbs, no eyebrow, no scrim. The image speaks for itself.
2. **We use `text-[var(--or-500)]` eyebrows above page titles.**  Kdnavien only uses orange eyebrows (`.tit-top-label`) for **inner section** sub-headings (chapter labels, value names), NOT for page H1s.
3. **Our hero padding `max(22vh, 220px)` / `max(10vh, 96px)`.**  Kdnavien hero is **a fixed 550px tall block, centered**. Always 550px desktop / 440px tablet-landscape / auto on portrait. We should switch to fixed heights.
4. **We center everything in the hero.**  Kdnavien left-aligns hero content inside the spacing-x container.
5. **We don't use the 41.11% / 55.55% split.**  We use `mx-auto max-w-[1280px]` with no internal column split. Almost every kdnavien section is a 41/55 split — title-left, content-right. This is THE most reusable pattern.
6. **Our section gaps are `py-20 / py-24` (≈80–96px).**  Kdnavien uses `--spacing-y-lg: 160px` between top-level sections (desktop). Our gaps are too tight; we should double them on desktop.
7. **We don't have a sticky page-title sidecar.**  This is the most visually distinctive desktop pattern on kdnavien About / Talent. Worth implementing as a new `<PageTitleSidecar>` component for our 14 inner pages.
8. **No in-page sub-navigation.**  Our pages have no `.kn-anchor` or `KNTab_wrap` equivalent. About in particular needs anchor scrollspy for Chapter 1–8.
9. **Our card-grids use `gap-6` / `gap-8` (24–32px).**  Kdnavien grids use `margin: -24px -12px 0` + `padding: 24px 12px 0` per item, which produces 24/24 horizontal+vertical gap and a fluid clamp on the about-chapter masonry. Subtle but distinct.
10. **Our typography ramp is shorter.**  Kdnavien uses 72→68→40→34→30→24→20→18→17→15→14 px (10 tiers). We have ~5 tiers. Adopt the full ramp.
11. **No orange-dot motif.**  Kdnavien repeatedly uses an 8×8px orange square (`background-color: var(--ICON_OR500)`) inline after `.tit` headings (`.def-info-list .list-item .tit:after`, `.business-perfo .tit:after`, etc.) — a signature accent. Easy to add.
12. **No `:has()` selectors.**  Kdnavien leans heavily on `:has()` for sticky `.page-tit-box`, sub-nav layouts, and chapter-list quirks. We need either `:has()` or JS class toggles to replicate.
13. **No section-bleed pattern.**  Kdnavien uses `.cont-wrap.full { margin-left: var(--spacing-x-neg); margin-right: var(--spacing-x-neg); }` to break out of the container — used for hero, full-bleed images, and dark CTA bands. Our equivalent should be `mx-[calc(-1*var(--spacing-x))]` or a parent `<section>` with no max-width.
