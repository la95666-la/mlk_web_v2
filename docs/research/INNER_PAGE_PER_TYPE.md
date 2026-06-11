# Inner Page Recipes — kdnavien.co.kr (per page type)

> For each of our 14 Millink inner pages, find the matching kdnavien page type below and reuse its hero + section block library exactly. Every class name and CSS rule is copied verbatim from `kdnavien-all.css`. Screenshot references are described — capture them from `subpages/<file>.html` rendered locally if you need to confirm.

---

## A. Overview / About page  →  `about.html`

**Korean source:** "경동나비엔 소개" (about Kyungdong Navien). Use this as the template for `/about`.

### Full section list (top → bottom)

1. `.page-top-visual-wrap` hero — "경동나비엔 소개" + 5-line `.tit-desc` + 3-line `.tit-sub-desc`. Background = `/_next/static/media/sub_visual_about.73fab54a.webp`.
2. `.page-tit-box` (sticky desktop sidecar) holding the 5 chapter section titles.
3. `.cont-wrap.column.has-chapter-list` × 3 — each is a Chapter group (Heritage / Global / Lifestyle Solutions). The `.tit-box` (sticky) holds the 2-line `.tit-h3`, the `.cont-box` holds `.about-chapter > ol.chapter-list > li` (2-col staggered).
4. `.cont-wrap.column` — Performance section (`.about-perfor`).
5. `.cont-wrap.column` — Company profile (`.area-tbl table.table-row`).

### Hero verbatim

```html
<div class="cont-wrap full page-top-visual-wrap">
  <div class="cont-wrap visual-tit-area">
    <div class="visual-tit">
      <div class="tit-area page">
        <h2 class="tit-h1">경동나비엔 소개</h2>
        <div class="tit-desc">쾌적한 생활환경과 도시환경, …</div>
        <div class="tit-sub-desc">나비엔(Navien)이란 Navigator(안내자), …</div>
      </div>
    </div>
  </div>
  <div class="visual-area">
    <span class="img">
      <img src="/_next/static/media/sub_visual_about.73fab54a.webp" sizes="100vw" srcSet="…" />
    </span>
  </div>
</div>
```

### Chapter list verbatim

```html
<div class="cont-wrap column has-chapter-list">
  <div class="tit-box">
    <h3 class="tit-h3">푸르른 산을 꿈꾸던 '무산 연탄'에서 …</h3>
  </div>
  <div class="cont-box">
    <div class="about-chapter">
      <ol class="chapter-list">
        <li>
          <div class="tit">Chapter 01</div>
          <p class="desc">6.25 전쟁이 한창이던 1951년, …</p>
          <span class="img"><img src="/images/about/img_about_chapter1.jpg" /></span>
        </li>
        <!-- … 8 chapters total, staggered with nth-child(2n) margin-top:120px -->
      </ol>
    </div>
  </div>
</div>
```

### Company-profile table verbatim

```html
<div class="cont-wrap column">
  <div class="tit-box"><h3 class="tit-h3">기업현황</h3></div>
  <div class="cont-box">
    <div class="area-tbl">
      <table class="table-row">
        <caption class="blind">경동나비엔 기업현황 안내</caption>
        <tbody>
          <tr><th>기업명</th><td>㈜경동나비엔</td></tr>
          <tr><th>대표이사</th><td>손연호, 손흥락, 장희철</td></tr>
          <tr><th>설립일</th><td>1978년 3월</td></tr>
          <tr><th>임직원수</th><td>1,745명 <span class="txt-sub">(2024년 기준)</span></td></tr>
          <tr><th>매출액</th><td>[별도] 1조 2,469억 / [연결] 1조 3,539억 <span class="txt-sub">(2024년 공시 기준)</span></td></tr>
          <tr><th>자산현황</th><td>[별도] 1조 162억 / [연결] 1조 3,589억 <span class="txt-sub">(2024년 공시 기준)</span></td></tr>
          <tr><th>사업분야</th><td>보일러, 온수기, 냉난방기, 환기, 스마트 홈 시스템, 주방기기</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
```

### Visual reference

Imagine the page as: 550px-tall photo of a Kyungdong Navien factory + boiler product (subtle warm gradient lighting) → all-white scroll area → on desktop the chapter title pinned on the left while two columns of `Chapter 01`, `Chapter 02` cards stagger up the right side, each with a single photo and 4-line paragraph. → numbered performance list (orange numerals on grey divider lines) → a dense definition table.

### Map to Millink "About"

- Hero: photo of Millink HQ or hotel-system installation, 550px, white "关于米林客" title + 4-line subtitle.
- `.page-tit-box` sticky: list of section titles ("品牌历程 / 全球布局 / 智慧酒店解决方案 / 企业现状").
- 3 × `.cont-wrap.column.has-chapter-list` with staggered chapter cards (use this to replace our current `<PageSection>` blocks).
- Replace our `StatStrip` with `.about-perfor` (numbered list with `--BORDER_GR100` dividers).
- Replace our boxed credentials with `.area-tbl table.table-row` for company facts.

---

## B. Vision / Values page  →  `about-vision.html`

**Korean source:** "기업 이념 · 비전". This is the model for **any page mixing manifesto text + key values + brand assets**.

### Full section list

1. `.page-top-visual-wrap` hero — "기업 이념 · 비전" + 4-line `.tit-desc`. Background = `/_next/static/media/sub_visual_vision.7539b2b5.webp`.
2. `.page-tit-box` sticky sidecar with 3 sub-sections (기업 이념 · 비전 / 브랜드 아이덴티티 시스템 / CI 소개).
3. `.cont-wrap.column` — 기업 이념 · 비전 group, contains 2 `.cont-box-inr`:
   - **이념 (Ideology)**: orange `.tit-top-label.size-md` "기업 이념" + `<h4 class="tit-h4-lg">기업을 통한 사회공헌</h4>` + 7-line `.txt-list-area.small > p.txt-list.font-md` paragraph.
   - **비전 (Vision)**: orange `.tit-top-label.size-md` "기업 비전" + `<h4 class="tit-h4-lg">쾌적한 생활환경 파트너 <span class="tit-subtext">(Optimize Living & Environment)</span></h4>` + 2-line body + `.cont-video-box` (16:9 video with poster `/images/about/video_vision_poster.jpg`, orange round play button, hidden controls).
4. `.cont-wrap.column` — 브랜드 아이덴티티 group, contains:
   - **Brand identity**: `.tit-top-label.size-md` "브랜드 아이덴티티" + `<h4 class="tit-h4-lg">Optimize</h4>` + 2-line body + `.brand-message-list` (3 orange-outlined cards, e.g. "경동의 '친환경 기술력'으로 인류를 위해 …") + `.brand-slogan` capsule ("Optimizing Around You").
   - **핵심가치 (Core values)**: `<h4 class="tit-h4-lg">핵심가치</h4>` + `.brand-value-list` (3 stacked rows, each = `tit-top-label` "Valuable Companion" + `h5.tit-h4` "상생의 동반자" + paragraph).
5. `.cont-wrap.column` — CI 소개 group: `.ci-down` (CI files), `.ci-symbol` (logo symbol image), `.ci-color` (orange + navy color cards with data tables), `.ci-identity` (BI file).

### Hero (verbatim)

```html
<div class="cont-wrap full page-top-visual-wrap">
  <div class="cont-wrap visual-tit-area">
    <div class="visual-tit">
      <div class="tit-area page">
        <h2 class="tit-h1">기업 이념 · 비전</h2>
        <div class="tit-desc">변화하는 시장 환경 속에서 끊임없이 혁신을 추구하며, …</div>
      </div>
    </div>
  </div>
  <div class="visual-area"><span class="img">
    <img src="/_next/static/media/sub_visual_vision.7539b2b5.webp" sizes="100vw" srcSet="…" />
  </span></div>
</div>
```

### Value cards (verbatim)

```html
<h4 class="tit-h4-lg">핵심가치</h4>
<div class="brand-value-list">
  <div class="brand-value-item">
    <div class="tit-top-label size-md">Valuable Companion</div>
    <h5 class="tit-h4">상생의 동반자</h5>
    <p class="txt-list font-md font-c2">경동은 함께하는 모든 이들과 더 큰 가치를 만들어 갑니다.</p>
  </div>
  <div class="brand-value-item">
    <div class="tit-top-label size-md">Smart Pioneer</div>
    <h5 class="tit-h4">스마트한 개척자</h5>
    <p class="txt-list font-md font-c2">경동은 미래를 위해 필요한 혁신을 …</p>
  </div>
  <div class="brand-value-item">
    <div class="tit-top-label size-md">Uncompromising Expert</div>
    <h5 class="tit-h4">올곧은 전문가</h5>
    <p class="txt-list font-md font-c2">경동은 최고의 제품과 최적의 서비스로 …</p>
  </div>
</div>
```

### Visual reference

Hero photo of green nature/foliage (the "Optimize Living & Environment" vibe). Below, a left-pinned section heading + right column of: 3 orange-outlined pill-shaped manifesto cards in a row, then a soft-grey `#fafafa` "Optimizing Around You" capsule below. Then a `brand-value-list` of 3 horizontal rows separated by hairline `--BORDER_GR100` borders. Two giant orange + navy color swatches (`.ci-color`) with PANTONE / CMYK / RGB / HEX data below each.

### Map to Millink "Solutions" or "Vision"

- Hero: a calm "smart room" photo, white title "智慧酒店全场景解决方案" + subtitle.
- `.cont-wrap.column` blocks with `.tit-top-label.size-md` orange eyebrows above each section heading.
- 3-up `.brand-message-list` for our value pillars (智能 / 节能 / 服务).
- Use `.brand-slogan` capsule for the corporate slogan.
- 3-row stacked `.brand-value-list` for our brand pillars (米林客 / 博米 / 和美邦 etc).

---

## C. Timeline page  →  `about-history.html`

**Korean source:** "연혁". Model for `/about/history` or similar.

### Full section list

1. `.page-top-visual-wrap` hero — "연혁" + 2-line `.tit-desc` ("경동나비엔이 걸어온 도전과 개척의 여정입니다."). Background = `/_next/static/media/sub_visual_history.9452169f.webp`.
2. **Sticky anchor nav** at top of timeline (`.kn-anchor-layout.history-anchor > .kn-anchor.type-line.is-horizontal.is-sticky`): 5 anchor items — `현재 / 2010년대 / 2000년대 / 1900년대 / 1980년대 이후`.
3. `.cont-wrap.anchor-cont-wrap` containing 5 `.anchor-cont` (one per decade). Each `.anchor-cont`:
   - `<h3 class="blind">현재</h3>` (visually hidden section heading).
   - `.history-top` intro card: `.text-area > .tit-small "2025 - 2020"` + 2-line `.desc` ("일상 전반의 쾌적함을 설계하는 글로벌 HVAC 기업으로 도약"); `.img-area` = a 440px-tall hero image with `border-radius:20px`. Image asset: `/images/about/img_history_top_{decade}.webp`.
   - `<ol class="history-list">` of `.year-item` blocks:
     - left `.year` (sticky desktop) = `<h5 class="tit-h1">2025</h5>` + optional `.img-box` with caption.
     - right `.list-box` = `<ol>` of `.month-item` cells:
       - `.month` (e.g. "11월") on the left,
       - `.item-list` = vertical stack of `<p class="item">` event lines.
     - The `:before` orange ring dot + `:after` 1px vertical line render the timeline rail visually.

### Year-item verbatim

```html
<li class="year-item">
  <div class="year">
    <h5 class="tit-h1">2025</h5>
  </div>
  <div class="list-box">
    <ol>
      <li class="month-item">
        <div class="month">11월</div>
        <div class="item-list">
          <p class="item">2년 연속 '대리점 동행기업' 선정</p>
        </div>
      </li>
      <li class="month-item">
        <div class="month">10월</div>
        <div class="item-list">
          <p class="item">'한국품질만족지수(KS-QEI)' 6개 부문 1위</p>
        </div>
      </li>
      <!-- … 9 more month-items in 2025 … -->
    </ol>
  </div>
</li>
```

### Visual reference

Hero photo of a Kyungdong factory or product display. Then a thin grey-bordered sticky strip with 5 decade anchors and an animated black `.ink-bar` underline. As you scroll, the left column shows the current decade's intro card (e.g. "2025-2020 일상 전반의 쾌적함을 설계하는 글로벌 HVAC 기업으로 도약") with a large rounded image. Then comes a vertical rail: huge year ("2025" at `font-6xl/72px/800`) pinned at the top-left while a stream of "11월 / 10월 / 9월…" entries scrolls past on the right, each marked with a small orange-bordered ring dot and a 1px white vertical rail.

### Map to Millink "History" / "Milestones"

Use the year-item structure for our company timeline. Our existing `milestones` array in `src/app/about/page.tsx` is currently rendered as a flat list — promote it to year-grouped `.history-list` with the sticky-year pattern. Asset paths can come from `/images/about/history_{year}.jpg`.

---

## D. Group structure / brand portfolio  →  `about-affiliates.html`

**Korean source:** "경동 가족". Model for `/brands` (our brand matrix).

### Full section list

This is the simplest page in the set: a single `.cont-wrap.column` with the affiliate logo grid.

1. `.page-top-visual-wrap` hero — "경동 가족" + 5-line `.tit-desc` ("우리는 고객에게 최적의 주거환경을 제공하는 …"). Background = `/_next/static/media/sub_visual_affiliates.69f9e34e.webp`.
2. `.cont-wrap.full.cont > .cont-wrap.column`:
   - `.tit-box > h3.tit-h3` = "생활환경솔루션 기업, 경동".
   - `.cont-box > .cont-box-inr`:
     - `<p class="font-md">고객의 삶을 더욱 쾌적하게 만드는 …</p>` (lead paragraph).
     - `<ul class="affiliates-list">` of 7 `<li>` cards, each:
       - `<span class="img"><img src="/images/about/img_affiliates_{name}.png" /></span>` — light-grey `#fafafa` card with tiny logo centered (logo at 16% height).
       - `<p class="desc">경동원은 그룹의 지주사로서, …</p>` — paragraph below.

### Affiliates list verbatim

```html
<ul class="affiliates-list">
  <li>
    <span class="img"><img src="/images/about/img_affiliates_one.png" alt="경동원" /></span>
    <p class="desc">경동원은 그룹의 지주사로서, 내화 단열 소재, 인공토양, 홈네트워크 사업을 통해 주거와 도시의 기본 환경을 설계합니다. …</p>
  </li>
  <li>
    <span class="img"><img src="/images/about/img_affiliates_navien.png" /></span>
    <p class="desc">경동나비엔은 생활환경 전반을 최적화하는 솔루션을 제공하며, …</p>
  </li>
  <li>
    <span class="img"><img src="/images/about/img_affiliates_everon.png" /></span>
    <p class="desc">경동에버런은 보일러 핵심 부품인 열교환기와 버너 등을 개발·생산하며, …</p>
  </li>
  <li>
    <span class="img"><img src="/images/about/img_affiliates_polium.png" /></span>
    <p class="desc">경동폴리움은 고기능성 전장품을 전문적으로 생산하며, …</p>
  </li>
  <li>
    <span class="img"><img src="/images/about/img_affiliates_ts.png" /></span>
    <p class="desc">경동티에스는 전문적인 서비스 제공과 우수한 인재 양성을 바탕으로 …</p>
  </li>
  <li>
    <span class="img"><img src="/images/about/img_affiliates_cns.png" /></span>
    <p class="desc">경동C&S는 경동나비엔의 구독 서비스를 전담하는 …</p>
  </li>
  <li>
    <span class="img"><img src="/images/about/img_affiliates_commax.png" /></span>
    <p class="desc">코맥스는 생활환경의 안전과 편의를 위한 솔루션을 제공하는 …</p>
  </li>
</ul>
```

### Visual reference

Hero photo of warm/community / family imagery. Below: a single section heading "생활환경솔루션 기업, 경동" left-pinned on desktop; on the right, a 2-column grid of 7 cards. Each card is a wide `#fafafa` rectangle (~1.94:1) with a small black logo centered, then a single paragraph in `var(--TEXT_GR700)` (#4d4d4d) below explaining what the company does. No headings on each card — just logo image and paragraph.

### Map to Millink "Brands"

This is exactly our brand-matrix page (`/brands` lists 米林客 / 博米 / 和美邦 / 嗨林客 etc). Use this template verbatim:
- Hero = "品牌矩阵" / 5-line subtitle.
- One `.cont-wrap.column` with section heading "深耕智慧酒店十一年的品牌家族".
- `.affiliates-list` × 6+ cards with monochrome logos on `#fafafa` backgrounds and one descriptive paragraph each.
- Drop our existing badge-style brand cards entirely; the kdnavien pattern is intentionally minimal.

---

## E. Product listing / category page  →  `product-boiler.html`

**Korean source:** "보일러". Model for `/products/<category>`.

### Full section list

1. `.cont-wrap.column` hero (not the `.page-top-visual-wrap` kind): `.tit-box > .tit-area.page > h2.tit-h1 "Environment"` + `<p class="desc lg gray">우리가 살아가는 …</p>`. Right side `.cont-box` shows `.business-map` — an SVG map of Korea with `.pin-list` of 6 product-category pins (`pin-1` active = 보일러, `pin-2/3` on, etc.). Asset: `/images/business/img_business_map.webp`.
2. `.cont-wrap.full > .KNTab_wrap__T9UNV.type-line.is-sticky` — sticky tab nav with 3 category siblings: 보일러 / 환기청정기 / 온수기 (current tab is `.tab-item.is-active` as a `<button>`, others are `<a>` links to the sibling routes).
3. `.cont-wrap.column` intro: section title "독보적인 우월함 / 나비엔 콘덴싱 보일러" + 6-line `.txt-list.font-md` body paragraph.
4. `.cont-wrap.full > .visual-img` full-bleed hero photo of the product line (`/images/business/img_visual_boiler.webp`, 520px tall desktop / 300px mobile). Has `.is-pc` and `.is-mobile` image variants.
5. `.cont-wrap.full.cont > .page-tit-box` (sticky title sidecar holding section titles for the rest of the page).
6. `.cont-wrap.column` "친환경 콘덴싱 보일러의 No.1 대표 주자":
   - `.tit-box > h4.tit-h3` (long 2-line title)
   - `.cont-box > p.txt-list.font-md` (lead text) + `.business-perfo` block:
     - `.tit "국내"` (with orange-dot accent `:after`) then `.perfo-item`s:
       - `<p class="perfo">38</p><p class="txt-list">년 콘덴싱 기술력</p>` + `<p class="txt-list">1988년 아시아 최초 콘덴싱 보일러 개발</p>`
       - `<p class="perfo">15</p><p class="txt-list">년 연속 시장점유율 1위</p>` …
     - `.tit "해외"` then more perfo-items.
7. `.cont-wrap.column` "나비엔 콘덴싱 보일러의 핵심 기술":
   - `.tit-box > h4.tit-h3` + `.kn-anchor.type-text.is-vertical` (left-side vertical anchors: "빠른 온수 / 풍부한 온수량 / 편리한 제어").
   - `.cont-box > .business-tech` with 3 `.tech-item` (each `<div id="tech1">`):
     - `<h5 class="blind">빠른 온수</h5>` (a11y heading).
     - `.media > .video > <video autoPlay muted loop playsInline src="/images/business/video_boiler_tech{N}.mp4">`.
     - `<strong class="tit">단 10초, 초고속으로 만나는 온수</strong>`.
     - `<p class="desc">…</p>` body.
     - `<p class="sub-desc">해당 기능은 NCB753 모델에 적용됩니다.</p>` (auto-prefixed with `*`).
8. `.cont-wrap` "나비엔 콘덴싱 보일러를 만나보세요" + `.kn-swiper.business-prd-slide.ko-slide` product carousel (Swiper.js with prev/next + orange bullet pagination).
9. `.cont-wrap.full.foot` (dark background section): `.cont-wrap.service-guide`:
   - `<h4 class="tit-h3">경동나비엔의 다양한 제품과 / 고객 서비스를 경험해 보세요</h4>` (white).
   - `<a class="btn-link arrow has-icon">나비엔 하우스 바로가기</a>`.
   - `<ul class="service-guide-list">` of 6 dark `#2a2a2a` cards: 제품소개 / 제품구매 / 설치상담 / 구독 / A/S 접수 / 고객지원 with 72px icon and short label.

### Tab nav verbatim

```html
<div class="cont-wrap full">
  <div class="KNTab_wrap__T9UNV type-line is-sticky">
    <div class="nav-tab type-line pos-top is-scrollable">
      <div class="tab-wrap">
        <div class="tab-list">
          <button class="btn-link tab-item is-active">보일러</button>
          <a class="btn-link tab-item" href="/business/ventilation">환기청정기</a>
          <a class="btn-link tab-item" href="/business/water-heater">온수기</a>
          <div class="ink-bar" style="left: 32px; width: 60px; opacity: 1;"></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### business-tech verbatim

```html
<div class="business-tech">
  <div id="tech1" class="tech-item">
    <h5 class="blind">빠른 온수</h5>
    <div class="media">
      <span class="video">
        <video autoPlay muted loop playsInline src="/images/business/video_boiler_tech1.mp4">
          Your browser does not support the video tag.
        </video>
      </span>
    </div>
    <strong class="tit">단 10초, 초고속으로 만나는 온수</strong>
    <p class="desc">나비엔의 국내 최초 '온수레디 시스템'은 …</p>
    <p class="sub-desc">해당 기능은 NCB753 모델에 적용됩니다.</p>
  </div>
  <!-- tech2, tech3 -->
</div>
```

### Visual reference

Two-column hero with the product-category name big on the left and an interactive SVG map on the right. Underneath: a sticky tab strip with `.ink-bar` underline. Then a centered intro block, a wide 520px photo of the product family, then 41/55 sections with stat blocks ("38 / 년 콘덴싱 기술력"), 3 feature explainer cards each with looping `.mp4` video and `*footnote`, a product carousel at the bottom, then a dark service-guide CTA strip with 6 icon-tiles.

### Map to Millink "/products"

- Hero: 2-col title + product-category map (or simple "客房 / 大堂 / SPA / 公共区域" layout instead).
- Tab nav for switching product categories (智能门锁 / 客控系统 / 空气净化 / SPA 设备 / 数字音视频…).
- For each product family use `.business-tech` blocks with short videos showing the product in action.
- Numbered `.business-perfo` for installation count and energy savings.
- Bottom dark `.service-guide` strip with 6 customer-flow icons.

---

## F. News listing page  →  `pr-list.html`

**Korean source:** "News" (뉴스). Model for `/news`.

### Full section list

1. **No image hero.** Just `.cont-wrap.small > .tit-area.page` with `<h2 class="tit-h1">News</h2>` + `<p class="desc sm">쾌적한 생활환경 파트너 …</p>`.
2. `.cont-wrap.full > .KNTab_wrap__T9UNV.type-line.board-tabs.is-sticky.small` — sticky tab nav with 4 category filters: 전체 / 회사소식 / 수상소식 / 신제품소식.
3. `.cont-wrap.small > .board-head`:
   - `.utils` (right side on desktop, top on mobile): a search input `.ant-input-group-wrapper.ant-input-group-wrapper-outlined > .ant-input-wrapper > input.ant-input.ant-input-outlined` (Ant Design search with magnifier `<button class="ant-input-search-button">`).
   - `.total`: `<em>558</em>건` (total count + suffix).
4. `.cont-wrap.small > .board-list.card.news > <ul class="card-list">` of 9 `<a class="btn-link card-item type-news">`:
   - `<span class="img"><img src="https://static.navienhouse.com/data/…" /></span>` (1.72:1).
   - `<span class="category">회사소식</span>` (small pill above title).
   - `<p class="title">…</p>` (2-line clamp, `min-height: calc(var(--lh-md) * 2em)`).
   - `<span class="date">2026-06-04</span>`.
5. `<ul class="kn-pagination">` — desktop pagination strip and `<ul class="kn-pagination is-mobile">` (hidden on desktop) version with simplified controls.

### Tab nav verbatim

```html
<div class="cont-wrap full">
  <div class="KNTab_wrap__T9UNV type-line board-tabs is-sticky small">
    <div class="nav-tab type-line pos-top is-scrollable">
      <div class="tab-wrap">
        <div class="tab-list">
          <button class="btn-link tab-item is-active">전체</button>
          <button class="btn-link tab-item">회사소식</button>
          <button class="btn-link tab-item">수상소식</button>
          <button class="btn-link tab-item">신제품소식</button>
          <div class="ink-bar"></div>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Visual reference

Pure-white text hero ("News" 72px black + grey subtitle). Sticky strip with 4 filter pills + animated underline. Right-aligned search bar + "558건" count on the next row. Below: a 3-column grid of news cards each with photo, small grey category tag, 2-line title, and date. Bottom: centered pagination with active page bold-black, hover underline.

### Map to Millink "/news"

- Hero: text-only, "新闻动态" / "Millink News".
- Tab filters: 全部 / 公司动态 / 产品资讯 / 媒体报道 / 案例分享.
- Search input + 总计 N 条.
- 3-col `.card-list.card.news` of news entries.
- Bottom pagination with `.kn-pagination`.

---

## G. Strategy / content-heavy page  →  `esg-strategy.html`

**Korean source:** "ESG 경영 / 전략". Model for `/solutions` or strategy-narrative pages.

### Full section list

1. `.page-top-visual-wrap` hero — `<h2 class="tit-h1">ESG 경영</h2>` + `<div class="tit-desc">경동나비엔 ESG 전략</div>` + 2-line `.tit-sub-desc`. Background = `/_next/static/media/sub_visual_strategy.8a885fb0.webp`.
2. `.cont-wrap.full > .KNTab_wrap__T9UNV.type-line.is-sticky` — sticky tab nav: 전략 / 보고서 / 정책 / 평가결과.
3. `<h3 class="blind">전략</h3>` (a11y heading).
4. `.cont-wrap.full > .cont-wrap > .esg-strategy`:
   - `.top-area` (the signature ESG diagram):
     - `.item-vision > .inner > .tit "비전" + .sub "쾌적한 생활 환경 파트너" + .desc "Optimize Living & Environment"`.
     - `.company > .inner` — the orange-tinted circular logo halo (260×260px circle, orange `#ffeadb` background, white logo card with shadow, two orange dots flanking horizontally via `:before/:after`). Asset: `/images/sustainability/img_esg_logo.png`.
     - `.item-name > .inner > .tit "회사명 의미" + .sub "에너지와 환경의 길잡이" + .desc "Navigator + Environment + Energy = Navien"`.
   - `.item-slogan` (with `:before` orange down-arrow `icon_esg_arrow.svg`): `.tit "ESG 슬로건" + p.sub "Think Living and Environment / for a Better Tomorrow" + p.desc "…이라는 ESG 슬로건 아래"`.
   - `.item-pillar`: `.tit "ESG 핵심 가치 & 중점관리영역"` then `<ul class="pillar-list">` of 3 columns:
     - **Think Environment** (`.sub` orange title) → `<ol class="list">` of 4 items, each `.num "01" + .desc "환경경영시스템 구축 및 고도화"`.
     - **Think People** → 4 items.
     - **Think Trust** → 3 items.

### Pillar-list verbatim

```html
<ul class="pillar-list">
  <li>
    <div class="info-area">
      <div class="sub">Think Environment</div>
      <ol class="list">
        <li><span class="num">01</span><span class="desc">환경경영시스템 구축 및 고도화</span></li>
        <li><span class="num">02</span><span class="desc">친환경 제품 · 기술 개발 강화</span></li>
        <li><span class="num">03</span><span class="desc">친환경 사업장 조성</span></li>
        <li><span class="num">04</span><span class="desc">탄소 중립 및 에너지</span></li>
      </ol>
    </div>
    <span class="icon"><img src="/images/sustainability/icon_environment.svg" /></span>
  </li>
  <!-- Think People, Think Trust -->
</ul>
```

### Visual reference

Hero with green/blue forest-and-sky photo. Sticky 4-tab strip below. Then a signature diagram: three radial blocks in a row — left "비전" + center round orange-haloed logo + right "회사명 의미" — joined by an arrow down to "ESG 슬로건". Below that, 3 pale-grey `#f7f7f7` pillar cards in a 3-col grid each containing a numbered list of focus areas, and a large icon in the bottom-right corner.

### Map to Millink "/solutions" or "/service" strategy section

- Hero: big strategic photo + "Millink 智慧酒店全场景战略".
- Sticky tab nav for sub-views (战略 / 案例 / 服务 / 资源).
- Use the signature `.esg-strategy .top-area` diagram for our positioning ("智能 + 节能 + 服务").
- Use `.pillar-list` for our 3-pillar service framework (产品创新 / 运营管理 / 数字赋能).

---

## H. Careers / talent page  →  `talent.html`

**Korean source:** "인재경영 · 채용". Model for `/careers` or our HR section.

### Full section list

1. `.page-top-visual-wrap` hero — `<h2 class="tit-h1">인재경영 · 채용</h2>` + 5-line `.tit-desc`. Background = `/_next/static/media/sub_visual_talent.45481f8c.webp`.
2. `.page-tit-box` sticky sidecar with 6 sub-section titles (인재상 / 직무소개 / 채용안내 / 자아성취의 場 / 인사제도 / 복리후생제도).
3. `.cont-wrap.column` "인재상" (talent profile):
   - `.tit-box > h3.tit-h3 "인재상"`.
   - `.cont-box > p.txt-list.font-2xl.bold` callout: "새롭고 넓은 세상을 꿈꾸며 비전을 그리는 여러분이 `<span class="color-sec">경동나비엔의 인재</span>` 입니다.".
   - `.cont-box-inr.small > .cont-img-box > <img class="is-pc" src="/images/etc/img_talent_type.png">` + `is-mobile` variant.
   - `<ul class="blind">` with 3 visually-hidden value descriptions (Valuable Companion / Smart Pioneer / Uncompromising Expert) — relies on the image to communicate the trio visually; `<ul class="blind">` is a11y-only.
4. `.cont-wrap.column` "직무소개" (job categories):
   - `.tit-box > .tit-area.type-h3 > h3.tit-h3 "직무소개" + <a class="btn-link arrow has-icon color-sec">직무소개 상세보기</a>`.
   - `.cont-box > .def-info-list > 4 .list-item`:
     - `<div class="tit">기획/지원</div>` (with orange-dot `:after`) + `<p class="txt-list font-md desc">효과적인 업무가 …</p>`.
     - 영업/마케팅/서비스, 생산/품질, R&D.
5. `.cont-wrap.column` "채용안내":
   - Same `.tit-area.type-h3` with arrow link "채용안내 상세보기".
   - `.def-info-list > 2 .list-item`: 정기공채 & 수시채용, 상시채용.
6. `.cont-wrap.column` "신뢰를 기반으로 하는 자아성취의 場":
   - `.tit-box > h3.tit-h3` (2-line title).
   - `.cont-box > .cont-img-box` (illustrated diagram) + `.txt-list.font-md` paragraph.
7. `.cont-wrap.column` "인사제도":
   - `.tit-box > h3.tit-h3 "인사제도"`.
   - `.cont-box > .cont-img-box.has-bg > img.is-pc/is-mobile` (image with `padding:50px 32px` framing) + `.txt-list.font-md` body + `.def-num-list.responsive` of 3 numbered items:
     - `.list-item > .tit > span.num "01" + span.text "성과주의"` + `.desc > p.txt-list.font-md "경영성과와 연동된 보상 …"`.
8. `.cont-wrap.column` "복리후생제도":
   - `.tit-box > h3.tit-h3 "복리후생제도"`.
   - `.cont-box > <ul class="talent-welfare">` 9 `<li>` entries, each with `.icon`, `.tit "여름휴가"`, `.desc.txt-list.font-md "연차 차감 없는 / 年 5일 유급휴가 제공"`.

### Welfare grid verbatim

```html
<ul class="talent-welfare">
  <li>
    <span class="icon"><img src="/images/etc/icon_welfare_summer.svg" /></span>
    <div class="tit">여름휴가</div>
    <p class="txt-list font-md desc">연차 차감 없는 / 年 5일 유급휴가 제공</p>
  </li>
  <li>
    <span class="icon"><img src="/images/etc/icon_welfare_health.svg" /></span>
    <div class="tit">건강검진 지원</div>
    <p class="txt-list font-md desc">임직원 건강검진 / 비용 지원</p>
  </li>
  <!-- 7 more entries -->
</ul>
```

### Visual reference

Hero photo of office employees collaborating. Sticky title sidecar pinned left on desktop ("인재상 / 직무소개 / 채용안내 / 인사제도 / 복리후생제도"). On the right, a giant orange-tinted callout sentence with one phrase highlighted "경동나비엔의 인재" + an infographic image showing the 3 values triangle. Below, alternating `.def-info-list` (divider-separated labelled paragraphs) and `.def-num-list` (orange numerals with metric desc). Bottom 3×3 grid of welfare benefits with 72px icons.

### Map to Millink "/careers" or "/service"

- Hero: photo of Millink team / installer training, 550px.
- Sticky page-tit-box sidecar with 5 anchors (人才理念 / 职位类别 / 招聘流程 / 培训发展 / 员工关怀).
- `.def-info-list` for job categories with orange-dot title accent.
- `.def-num-list` for our HR principles (01 业绩导向 / 02 人才培养 / 03 扁平化).
- 3×3 `.talent-welfare` grid for benefits.

---

## Quick reference: section-block → page-type matrix

| Section block | A. About | B. Vision | C. History | D. Affiliates | E. Product | F. News | G. ESG | H. Talent |
|---|---|---|---|---|---|---|---|---|
| `.page-top-visual-wrap` hero | yes | yes | yes | yes | — (uses col hero) | — (uses text hero) | yes | yes |
| `.cont-wrap.small + .tit-area.page` text hero | — | — | — | — | — | yes | — | — |
| `.cont-wrap.column` 41/55 split | yes (× many) | yes (× 3) | — | yes | yes | — | yes (top-area) | yes (× 6) |
| `.page-tit-box` sticky sidecar | yes | yes | — | — | yes | — | — | yes |
| `.kn-anchor.is-horizontal.is-sticky` | — | — | yes | — | — | — | — | — |
| `KNTab_wrap.is-sticky` | — | — | — | — | yes | yes | yes | — |
| `.kn-anchor.type-text.is-vertical` | — | — | — | — | yes | — | — | — |
| `.about-chapter.chapter-list` staggered | yes | — | — | — | — | — | — | — |
| `.about-perfor` numbered metrics | yes | — | — | — | — | — | — | — |
| `.area-tbl table.table-row` | yes | — | — | — | — | — | — | — |
| `.history-list .year-item` timeline | — | — | yes | — | — | — | — | — |
| `.history-top` intro card | — | — | yes | — | — | — | — | — |
| `.affiliates-list` 2-up logo cards | — | — | — | yes | — | — | — | — |
| `.brand-message-list` 3-up pill cards | — | yes | — | — | — | — | — | — |
| `.brand-slogan` capsule | — | yes | — | — | — | — | — | — |
| `.brand-value-list` stacked rows | — | yes | — | — | — | — | — | — |
| `.ci-down / .ci-color / .ci-symbol` | — | yes | — | — | — | — | — | — |
| `.cont-video-box` 16:9 video | — | yes | — | — | — | — | — | — |
| `.business-map` interactive | — | — | — | — | yes | — | — | — |
| `.business-perfo` metric blocks | — | — | — | — | yes | — | — | — |
| `.business-tech` feature explainers | — | — | — | — | yes | — | — | — |
| `.kn-swiper` carousel | — | — | — | — | yes | — | — | — |
| `.service-guide-list` dark CTA tiles | — | — | — | — | yes | — | — | — |
| `.board-head + .card-list.card.news` | — | — | — | — | — | yes | — | — |
| `.kn-pagination` | — | — | — | — | — | yes | — | — |
| `.esg-strategy .top-area` diagram | — | — | — | — | — | — | yes | — |
| `.pillar-list` 3-up cards | — | — | — | — | — | — | yes | — |
| `.def-info-list` divider list | — | — | — | — | — | — | — | yes |
| `.def-num-list` numbered metrics | — | — | — | — | — | — | — | yes |
| `.talent-welfare` icon-card grid | — | — | — | — | — | — | — | yes |
| `.cont-img-box` (.has-bg, .has-border) | — | — | — | — | — | — | — | yes |

Use this matrix to decide which template each of our 14 Millink pages should follow.
