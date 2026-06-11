# Navigation & Footer — kdnavien.co.kr

> Verbatim text + href reproduction of every menu and link visible in the SSR'd `<header>`, the pre-footer sitemap, and the `<footer>`.

---

## Header

### Structure
```
<header class="header at-top" data-type-main-white="false">
  <div class="inner">
    <h1 class="logo"> … img /images/common/img_header_logo.svg (126×20) </h1>
    <div id="header-nav" class="header-nav">
      <nav id="gnb" class="nav" data-lenis-prevent="true" style="height:91px">
        <ul class="nav-list"> …5 depth-1 items… </ul>
      </nav>
    </div>
    <div class="utils">
      <div class="outlink-menu"> 나비엔 하우스 | B2B </div>
      <div class="LocaleSelector_localeSelector__VYz_D locale-selector"> "한국어" select </div>
      <button class="btn-sitemap-open"> burger (전체메뉴 열기) </button>
    </div>
    <div class="top-links"> 글로벌 나비엔 · 고객지원 </div>
  </div>
</header>
```

- Header has `data-type-main-white="false"` initially; `.at-top` toggles when at scroll-top.
- The whole header is `position: fixed` and `128px` tall (desktop) / `72px` tall (mobile).
- The top-right "top-links" row sits at `position: absolute; top: 16px; right: 80px` — above the main nav.
- Mobile: outlink-menu and top-links are hidden, and a hamburger `.btn-nav-open` replaces the desktop nav.

### Logo
- `<h1 class="logo">` → `<a title="메인화면 바로가기" href="/ko">` → `<img alt="경동나비엔" src="/images/common/img_header_logo.svg" width=126 height=20>`

### Top utility row (top-right, above nav)
| Text | Type | URL |
| --- | --- | --- |
| `글로벌 나비엔` | internal | `/ko/about/global-navien` |
| `·` dot separator | — | — |
| `고객지원` | external (target=_blank) | `https://www.navienhouse.com/support` |

### Outlink menu (within `.utils`)
| Text | Type | URL |
| --- | --- | --- |
| `나비엔 하우스` | external | `https://www.navienhouse.com` |
| `B2B` | external | `https://www.navienhouse.com/b2b` |

### Locale selector
- Implemented with Ant Design `<Select>` (classes `ant-select ant-select-borderless`).
- Visible item: `한국어`.
- Caret SVG arrow at right.

### Sitemap-open button (`.btn-sitemap-open`)
- Hamburger icon (3 horizontal bars).
- `aria-expanded="false"`, `aria-controls="sitemap-wrap"`.
- Hidden text `<span class="blind">전체메뉴 열기</span>`.

### Main Nav (`nav#gnb.nav` — 5 depth-1 items)
Each depth-1 link is an `<a role="button" href="#">` (hover/focus opens its `.submenu-area`). For items that link directly (last item), the `href` is real.

#### Depth-1 #1 — `회사소개` (About)
| Depth-2 item | URL |
| --- | --- |
| 경동나비엔 소개 | `/ko/about/about` |
| 기업 이념 · 비전 | `/ko/about/vision` |
| CEO 인사말 | `/ko/about/ceo-message` |
| 연혁 | `/ko/about/history` |
| 경동 가족 | `/ko/about/affiliates` |
| 글로벌 나비엔 | `/ko/about/global-navien` |

#### Depth-1 #2 — `사업분야` (Business Areas) — 4 depth-2 groups, each with depth-3 list
| Depth-2 label | Depth-3 item | URL |
| --- | --- | --- |
| **Environment** | 보일러 | `/ko/business/environment/boiler` |
| | 환기청정기 | `/ko/business/environment/air-purifier` |
| | 온수기 | `/ko/business/environment/water-heater` |
| **Living** | 주방기기 | `/ko/business/living/kitchen-appliances` |
| | 숙면매트 | `/ko/business/living/sleeping-mat` |
| **Connectivity** | 스마트 홈 시스템 | `/ko/business/connectivity/smarthome` |
| | 나비엔 스마트 앱 | `/ko/business/connectivity/naviensmart` |
| **Convenience** | 구독 | `/ko/business/convenience/subscription` |
| | 나비엔 하우스 | `/ko/business/convenience/navienhouse` |

#### Depth-1 #3 — `홍보센터` (PR Center)
| Depth-2 item | URL |
| --- | --- |
| 뉴스 | `/ko/pr/press-release` |
| 미디어 | `/ko/pr/media-library` |
| KDZ | `/ko/pr/kdz` |

#### Depth-1 #4 — `지속가능경영` (Sustainability)
| Depth-2 label | Depth-3 item | URL |
| --- | --- | --- |
| **ESG 경영** | 전략 | `/ko/sustainability/esg/strategy` |
| | 보고서 | `/ko/sustainability/esg/reports` |
| | 정책 | `/ko/sustainability/esg/policies` |
| | 평가결과 | `/ko/sustainability/esg/evaluation` |
| **고객중심경영** | CCM 인증소개 | `/ko/sustainability/customer-centric?tab=intro` |
| | CCO 인사말 | `/ko/sustainability/customer-centric?tab=message` |
| | 고객만족경영방침 | `/ko/sustainability/customer-centric?tab=policy` |
| **사회공헌** (no depth-3) | — | `/ko/sustainability/social-contribution` |
| **안전보건경영** | 안전보건 경영방침 | `/ko/sustainability/safety-health?tab=policy` |
| | EHS | `/ko/sustainability/safety-health?tab=ehs` |
| | ISO | `/ko/sustainability/safety-health?tab=iso` |
| **윤리경영** | CEO 윤리경영 메시지 | `/ko/sustainability/ethics?tab=message` |
| | 윤리규정 | `/ko/sustainability/ethics?tab=policy` |
| | 윤리경영 | `/ko/sustainability/ethics?tab=management` |
| | 제보채널 | `/ko/sustainability/ethics?tab=cyber_report` |

#### Depth-1 #5 — `투자정보` (Investor Information)
| Depth-2 label | Depth-3 item | URL |
| --- | --- | --- |
| **공시정보** (no depth-3) | — | `/ko/invest/disclosure` |
| **전자공고** (no depth-3) | — | `/ko/invest/public-announcement` |
| **주가정보** | 주식정보 | `/ko/invest/stocks/price` |
| | 배당현황 | `/ko/invest/stocks/dividends` |
| | 주주현황 | `/ko/invest/stocks/shareholders` |
| **IR 자료실** | 재무 하이라이트 | `/ko/invest/ir/financial-highlights` |
| | 감사 · 검토 보고서 | `/ko/invest/ir/audit-reports` |
| | 사업보고서 | `/ko/invest/ir/business-reports` |
| | IR Contact | `/ko/invest/ir/contact` |
| **기업지배구조** | 주주총회 | `/ko/invest/governance/shareholders-meeting` |
| | 이사회 및 소위원회 | `/ko/invest/governance/board-committee` |
| | 감사기구 | `/ko/invest/governance/audit-organization` |

#### Depth-1 #6 — `인재경영 · 채용` (Talent / Careers, direct link, no submenu)
- `/ko/talent`

### Active states
- `.header-nav .depth1-item.is-active > a { color: var(--TEXT_OR500); }` — active top-level menu item turns orange.
- `.header-nav .depth1-item.is-active .submenu-area { visibility: visible; max-height: 500px; }`.

---

## Pre-footer Sitemap (`.main-bottom-sitemap > nav.sitemap-wrapper`)

A condensed 6-column sitemap that mirrors the GNB. Each column = title link + flat list of children. Note: these links **omit the `/ko` prefix** (they appear in the SSR HTML as `/about/...` instead of `/ko/about/...`).

| Column | Title (top-menu) | Children (menu-list) → URL |
| --- | --- | --- |
| 1 | `회사소개` (href `#`) | `경동나비엔 소개` → `/about/about` · `기업 이념 · 비전` → `/about/vision` · `CEO 인사말` → `/about/ceo-message` · `연혁` → `/about/history` · `경동 가족` → `/about/affiliates` · `글로벌 나비엔` → `/about/global-navien` |
| 2 | `사업분야` (href `#`) | `Environment` → `/business/environment/boiler` · `Living` → `/business/living/kitchen-appliances` · `Connectivity` → `/business/connectivity/smarthome` · `Convenience` → `/business/convenience/subscription` |
| 3 | `홍보센터` (href `#`) | `뉴스` → `/pr/press-release` · `미디어` → `/pr/media-library` · `KDZ` → `/pr/kdz` |
| 4 | `지속가능경영` (href `#`) | `ESG 경영` → `/sustainability/esg/strategy` · `고객중심경영` → `/sustainability/customer-centric?tab=intro` · `사회공헌` → `/sustainability/social-contribution` · `안전보건경영` → `/sustainability/safety-health?tab=policy` · `윤리경영` → `/sustainability/ethics?tab=message` |
| 5 | `투자정보` (href `#`) | `공시정보` → `/invest/disclosure` · `전자공고` → `/invest/public-announcement` · `주가정보` → `/invest/stocks/price` · `IR 자료실` → `/invest/ir/financial-highlights` · `기업지배구조` → `/invest/governance/shareholders-meeting` |
| 6 | `인재경영 · 채용` → `/talent` | *(empty menu-list)* |

CSS layout: `display: flex` with each `.sitemap-block` set to `width: calc(100% / 6)`. Vertical separators implemented as `box-shadow: inset 1px 0 0 #e6e6e6` on blocks 2-6. `.top-menu a` is `font-size: max(0.9375vw, 18px); font-weight: 700; color: #1a1a1a`. Menu list items use `gap: max(0.625vw, 12px)`.

---

## Footer (`<footer class="footer">`)

### Structure
```
<footer class="footer">
  <div class="inner">
    <div class="logo-area">
      <div class="logo"> img /images/common/img_footer_logo.svg (113×18) </div>
      <button class="btn-family-site"> 패밀리사이트 [+] </button>
    </div>
    <div class="menu-area">
      <ul class="menu-list"> 6 utility links </ul>
      <ul class="link-list"> 2 external arrow links </ul>
    </div>
    <div class="bottom-area">                       (row-reverse on desktop)
      <div class="list-area">
        <ul class="sns-list"> instagram, youtube, blog </ul>
        <ul class="mark-list"> ISO27001, ISO27701 buttons </ul>
      </div>
      <div class="info-area">
        <address class="addr">경기도 평택시 서탄면 수월암길 95</address>
        <p class="copyright">© KyungDong Navien. All Rights Reserved.</p>
      </div>
    </div>
  </div>
</footer>
```

Background `--BG_GR800` (`#333`), top border `--BORDER_GR700` (`#4d4d4d`). Padding `40px var(--spacing-x) 48px`. Inner max-width `1440px`.

### Logo area
- `<img alt="경동나비엔" src="/images/common/img_footer_logo.svg" width=113 height=18>`
- **Family-site button** `<button class="btn-family-site" aria-haspopup="dialog" aria-expanded="false" aria-controls="family-site-modal">`
  - Text: `패밀리사이트`
  - White circular `+` SVG icon (16×16). Opens an Ant Drawer with domestic / overseas site sub-lists (`.family-site-wrap`, `#site-list-domestic`, `#site-list-overseas`).

### Utility links (`.menu-list`)
| Text | URL | Notes |
| --- | --- | --- |
| `개인정보처리방침` | `/ko/privacy-policy` | li class `point` → bold |
| `영상정보처리기기 운영·관리 방침` | `/ko/video-device-policy` | |
| `오시는 길` | `/ko/location` | |
| `방문예약` | `https://visit.kdiwin.com/` | external, title="새창 열림" |
| `사이버 신문고` | `/ko/sustainability/ethics?tab=cyber_report` | |
| `파트너 등록` | `https://srm.kdiwin.com/` | external, title="새창 열림" |

All text color `var(--TEXT_WHITE)`. Font-size `var(--font-xs)` (15px desktop / 14px mobile).

### Right-side underlined arrow link list (`.link-list`)
| Text | URL | Icon |
| --- | --- | --- |
| `공식몰 나비엔 하우스` | `https://www.navienhouse.com` (target=_blank) | inline arrow SVG (`icon-arrow` external) |
| `B2B` | `https://www.navienhouse.com/b2b` (target=_blank) | arrow icon |

Both have class `btn-link arrow has-icon`, white text, underlined.

### SNS list (`.list-area > .sns-list`) — circular 32×32 SVG icons at `opacity: 0.5`, white background, dark glyph
| Channel | Title attr | URL |
| --- | --- | --- |
| Instagram | `경동나비엔 인스타그램 (새창 열림)` | `https://www.instagram.com/kdnavien_official/` |
| YouTube | `경동나비엔 유튜브 (새창 열림)` | `https://www.youtube.com/user/KDNAVIEN/videos` |
| Naver Blog | `경동나비엔 블로그 (새창 열림)` | `https://blog.naver.com/kd_navien` |

All `target="_blank" rel="noopener noreferrer"`.

### ISO certification marks (`.list-area > .mark-list`)
Each is a `<button class="btn-tooltip-open">` (opens a tooltip), with image + hidden text `<span class="blind">툴팁 열기</span>`.
| Image alt | Source | Size |
| --- | --- | --- |
| `ISO27001 국제표준 인증 마크` | `/images/common/img_mark_iso27001.svg` | 32×32 |
| `ISO27701 국제표준 인증 마크` | `/images/common/img_mark_iso27701.svg` | 32×32 |

### Address & Copyright (`.info-area`)
- `<address class="addr">경기도 평택시 서탄면 수월암길 95</address>`
- `<p class="copyright">© KyungDong Navien. All Rights Reserved.</p>`
- Color: `var(--TEXT_GR500)` (grey). Font-size: `var(--font-2xs)` (14px desktop / 13px mobile). Line-height: `var(--lh-xs)` (1.33).

### Responsive footer behavior (`@media (max-width:767px)`)
- `.menu-area` becomes `display: block` (stacks the utility list above the arrow links).
- `.bottom-area` becomes `display: block; margin-top: 40px; padding-top: 40px; border-top: 1px solid var(--BORDER_GR700)`.
- `.list-area` `margin-bottom: 20px`.
