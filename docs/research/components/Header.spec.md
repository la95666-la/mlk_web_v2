# Header Specification

## Overview
- **Target file:** `src/components/sections/Header.tsx`
- **Reference:** kdnavien.co.kr fixed top header
- **Interaction model:** scroll-driven (background switches once user scrolls past 0)

## DOM Structure
```
<header class="header at-top">
  <div class="inner">
    <h1 class="logo">
      <a href="/" title="메인화면 바로가기">
        <img src="/images/common/img_header_logo.svg" width="126" height="20" alt="경동나비엔" />
      </a>
    </h1>
    <nav class="header-nav">
      <ul class="nav-list"> (5 depth-1 items + Talent link) </ul>
    </nav>
    <div class="utils">
      <div class="outlink-menu">나비엔 하우스 | B2B</div>
      <div class="locale-selector">한국어 ▾</div>
      <button class="btn-sitemap-open" aria-label="전체메뉴 열기">≡</button>
    </div>
    <div class="top-links"> 글로벌 나비엔 · 고객지원 </div>
  </div>
</header>
```

## Computed Styles

### Container (.header)
- position: fixed
- top: 0; left: 0; right: 0; z-index: 99
- height: 128px (desktop) / 72px (mobile, ≤ 1239px)
- padding: 36px clamp(20px, calc(20px + (100vw - 1240px) * 0.1363636364), 80px) 0
- background: white when not at-top, transparent when `.at-top`
- border-bottom: 1px solid var(--gr-100)
- transition: background-color .3s ease, opacity 1s ease, border-color .5s ease

### Top utility row (.top-links)
- position: absolute; top: 16px; right: 80px
- font-size: 14px; color: var(--gr-700)
- two items separated by `·`

### Logo (.logo)
- height: 20px (desktop) / 18px (mobile)
- img: 126×20

### Main nav (.nav-list)
- display: flex; gap: max(2.6vw, 50px)
- font-size: var(--font-md) (18px); font-weight: 600
- color: var(--gr-900) default; var(--or-500) when active

### Utils (.utils)
- display: flex; align-items: center; gap: 24px
- outlink-menu: 14px; gr-700; pipe separator
- locale: 14px; gr-700; chevron-down icon
- btn-sitemap-open (hamburger): visible only on mobile

### Nav items
- Each depth-1 item has hover/focus state that opens submenu mega-panel
- Active state: color var(--or-500)
- Cursor: pointer

## States & Behaviors

### Scroll state
- **Trigger:** scroll Y > 0
- **State A (at-top):** background transparent
- **State B (scrolled):** background white, border-bottom visible
- **Transition:** background .3s ease, border .5s ease
- **Implementation:** scroll listener / IntersectionObserver on sentinel at top

### Submenu hover
- **Trigger:** mouseenter on depth-1 item
- **State A:** submenu visibility hidden, max-height 0
- **State B:** visibility visible, max-height 500px
- **Transition:** max-height .3s, visibility .3s
- **Implementation:** CSS group-hover or state-driven

### Mobile (≤ 1239px)
- Logo size shrinks (101 × 16)
- Hamburger replaces nav and utils
- top-links + outlink hidden

## Nav Tree (verbatim Korean text)

Depth-1 (left → right):
1. **회사소개** — submenu has 6 items: 경동나비엔 소개, 기업 이념 · 비전, CEO 인사말, 연혁, 경동 가족, 글로벌 나비엔
2. **사업분야** — 4 categories (Environment/Living/Connectivity/Convenience) with sub items
3. **홍보센터** — 뉴스, 미디어, KDZ
4. **지속가능경영** — ESG 경영, 고객중심경영, 사회공헌, 안전보건경영, 윤리경영
5. **투자정보** — 공시정보, 전자공고, 주가정보, IR 자료실, 기업지배구조
6. **인재경영 · 채용** — direct link, no submenu

Top utility row (absolute, top-right):
- `글로벌 나비엔` → /ko/about/global-navien
- `고객지원` → https://www.navienhouse.com/support

Outlink menu (right utils):
- `나비엔 하우스` → https://www.navienhouse.com
- `B2B` → https://www.navienhouse.com/b2b

Locale: `한국어`

## Implementation Notes

- Use `'use client'` directive — needs `useState` + scroll listener.
- The full nav tree is complex; for v1, implement the depth-1 row with the 6 top items + a simple hover-reveal submenu for depth-1 items #1 (회사소개) and #3 (홍보센터). Other submenus can use the same component pattern.
- For mobile (≤ 1239px), hide nav-list and utils and show a hamburger button only. A full mobile drawer can be a stub button (no full drawer required for this clone).
- Pre-build the navData array as a constant inside the component using the verbatim Korean text from NAV_AND_FOOTER.md.
- The hamburger button on desktop (`.btn-sitemap-open`) — render but no behavior needed.

## Assets
- Logo: `/images/common/img_header_logo.svg`
- Chevron-down icon: use ArrowDownIcon from `@/components/icons`
- Hamburger icon: use MenuIcon from `@/components/icons`

## Responsive Behavior
- **Desktop (≥ 1240px):** full nav visible, utils on right, top-links absolute above
- **Mobile (≤ 1239px):** logo + hamburger only
- **Breakpoint:** 1239 / 1240 px
