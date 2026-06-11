# Section-by-section Korean Text (Verbatim) — kdnavien.co.kr

> All text is reproduced verbatim from the SSR HTML and the `__NEXT_DATA__` "texts" JSON payload. Visible `<br/>` line breaks and the `<span class="arial">,</span>` punctuation wrapper are preserved as inline notes.

> Notation:
> - `· · · <br>` = a literal `<br/>` line break in the original markup (default desktop).
> - `<br class="isMo">` = mobile-only line break (≤ 1239px / touch).
> - `<br class="isMoWide">` = mobile-wide-only line break.
> - `<br class="isTablet">` = tablet-only line break.
> - `<br class="isPCSmall">` = small-PC-only line break.
> - Commas wrapped as `<span class="arial">,</span>` are written as just `,` here.

---

## Section 1 — Main Cover (`.main-cover`)

**title-line 1:** `쾌적한 생활환경 파트너`

**title-line 2:** `경동나비엔`

**sub-title-line:**
```
기술을 넘어 가치를 실현하며 <br>
기업을 통한 사회공헌의 길을 걸어온 경동나비엔 <br>
일상의 모든 공간에 쾌적함을 전합니다.
```

**Controls:**
- Skip button label: `SKIP`

---

## Section 2 — Slide Business 1 (`.main-slide-section[data-slide="1"]`)

**slide-title:**
```
고효율 난방, 온수 기술로 <br>
에너지 효율을 극대화하고 <br>
지구환경 보호에 <br class="isMo">
기여합니다.
```

---

## Section 3 — Slide Business 2 (`.main-slide-section[data-slide="2"]`)

**slide-title:**
```
난방과 온수를 넘어 <br>
공기질 관리, <br class="isMo">
주방, 숙면까지 <br>
일상의 쾌적함을 <br class="isMo">
책임집니다.
```

---

## Section 4 — Solution Intro / Home Map (`.main-solution-intro[data-slide="3"]`)

**title-line:**
```
우리는 생활의 <br class="isTablet">
중심이 되는 <br>
모든 공간에 <br class="isTablet">
최적화된 <br>
생활환경솔루션을 <br class="isPCSmall">
제공합니다.
```

**sub-title-line:**
```
포근한 욕실, 편안한 침실, <br class="isMo">
<br class="isMoWide">
스마트한 거실, 쾌적한 주방까지 <br>
당신의 모든 공간에 경동나비엔이 <br class="isMoWide">
함께합니다.
```

**Map dot tooltip labels (over `/images/main/main_home_intro.png`):**
| Position | Label | Icon |
| --- | --- | --- |
| top:391px, left:645px | `스마트한 거실` | `/images/main/icon1.png` |
| top:548px, left:879px | `편안한 침실` | `/images/main/icon2.png` |
| top:269px, left:941px | `쾌적한 주방` | `/images/main/icon3.png` |
| top:371px, left:1042px | `포근한 욕실` | `/images/main/icon4.png` |

---

## Section 5 — Solution Main / 4-Tab (`.solution-main`, `data-slide="4"`)

### Tab labels
1. `스마트한 거실` (default active)
2. `편안한 침실`
3. `쾌적한 주방`
4. `포근한 욕실`

### Tab 1 — `스마트한 거실` (smart)
- **solution-label:** `smart`
- **solution-name (h5):** `스마트한 거실`
- **solution-desc:**
  ```
  생활을 더 편리하게 <br>
  공간을 더 안전하고 쾌적하게
  ```
- **solution-sub-desc:**
  > 월패드와 스마트폰으로 집안의 다양한 기기를 손쉽게 제어할 수 있도록 돕고, 에어모니터가 집안의 공기질을 자동 감지해 실내 미세먼지 등 오염된 공기는 밖으로 내보내고 외부의 신선한 공기를 들여와 집안 전체 공기질을 알아서 관리해줍니다.
- **Background image:** `/images/main/home1.webp`
- **Product thumbnails (`.solution-thumbs`):**
  - Thumb 1 — image `/images/main/img_solution_main_1_thumb_1.png` — caption `환기청정기 TAE530`
  - Thumb 2 — image `/images/main/img_solution_main_1_thumb_2.png` — caption `월패드 NHN-1311(N)`
- **Point dots:** 2 dots over the background (margin-top:-130px / margin-left:-617px, and margin-top:125px / margin-left:-2px).

### Tab 2 — `편안한 침실` (relax)
- **solution-label:** `relax`
- **solution-name:** `편안한 침실`
- **solution-desc:**
  ```
  더 편안하고 <br>
  쾌적한 수면 환경을 위해
  ```
- **solution-sub-desc:**
  > 세밀한 온도 조절 기술을 갖춘 숙면매트로 최적의 온도를 구현하고, 다양한 제어 기술을 통해 사계절 언제나 쾌적한 수면 환경을 선사합니다. `<br class="isMo">`UV살균과 자동물빼기로 손쉬운 물관리를 구현해, 걱정은 덜고 편의성은 더했습니다.
- **Background image:** `/images/main/home2.webp`
- **Product thumbnails:**
  - Thumb 1 — `/images/main/img_solution_main_2_thumb_1.png` — `숙면매트 사계절 Pro EMF500`
  - Thumb 2 — `/images/main/img_solution_main_2_thumb_2.png` — `숙면매트 카본 EME551D`
- **Point dots:** 1 dot (margin-top:175px / margin-left:-80px).

### Tab 3 — `쾌적한 주방` (pleasant)
- **solution-label:** `pleasant`
- **solution-name:** `쾌적한 주방`
- **solution-desc:**
  ```
  요리 시 주방은 물론 <br>
  집안 전체의 공기질을 쾌적하게
  ```
- **solution-sub-desc:**
  > 나비엔 전기레인지로 요리가 시작되면 3D 에어후드가 요리 시 발생하는 유해 물질을 빠르게 배출하고 환기청정기가 주방 공기질을 집중적으로 관리하여 초미세먼지 및 오염물질이 집안으로 확산되는 것을 방지합니다.
- **Background image:** `/images/main/home3.webp`
- **Product thumbnails:**
  - Thumb 1 — `/images/main/img_solution_main_3_thumb_1.png` — `3D 에어후드 RAC551-09TCAC/TCBC`
  - Thumb 2 — `/images/main/img_solution_main_3_thumb_2.png` — `환기청정기 매직플러스 TAE530`
- **Point dots:** 2 dots (margin-top:-137px / margin-left:-152px, and margin-top:-112px / margin-left:-671px).

### Tab 4 — `포근한 욕실` (cozy)
- **solution-label:** `cozy`
- **solution-name:** `포근한 욕실`
- **solution-desc:**
  ```
  더 나은 온수 라이프로 <br>
  기분 좋은 하루를 보내기 위해
  ```
- **solution-sub-desc:**
  > 빠른 온수와 풍부한 온수, 그리고 일정한 온수 온도 유지까지 에너지 부담 없이(가스 사용량 최대 약 19% 절감, 가스비 연간 최대 44만원 절감) 모두가 따뜻하고 만족스러운 사용을 경험할 수 있습니다.
- **Background image:** `/images/main/home4.webp`
- **Product thumbnails:**
  - Thumb 1 — `/images/main/img_solution_main_4_thumb_1.png` — `나비엔 콘덴싱 ON AI NCB753 22KQ`
  - Thumb 2 — `/images/main/img_solution_main_4_thumb_2.png` — `나비엔 콘덴싱 ON AI NCB553 2Se/22KQ`
- **Point dots:** 1 dot (margin-top:-245px / margin-left:-287px).

---

## Section 6 — Slide Solution Statement (`.main-slide-section[data-slide="5"]`)

**slide-title:**
```
생활환경솔루션 기업 <br class="isMo">
경동나비엔은 <br>
공기와 물에 대한 깊은 <br class="isMo">
이해를 바탕으로, <br>
일상의 모든 공간에 <br class="isMo">
최적의 환경을 제공합니다.
```

Background: static image `/images/main/main_esg.webp` (1920×960), `transform: translateY(-300px)` (scroll-driven).

---

## Section 7 — Global HVAC (`.main-global[data-slide="6"]`)

### Title
**title-line:**
```
국내를 넘어 세계로, <br>
쾌적한 생활환경을 <br class="isMo">
선도하는 <br>
글로벌 HVAC 사업으로 <br class="isMo">
도약합니다.
```

**sub-title-line:**
```
34년 연속 업계 수출 1위를 지키고 있는 경동나비엔은 <br>
49개국에 친환경・고효율 제품을 수출하며, <br>
글로벌 기업의 위상을 이어나가고 있습니다.
```

### Three Counter Cards

#### Card 1 (left) — Sales
- `aria-label="4000000 대"` → counter rolls to **4,000,000**
- **unit:** `대`
- **info-desc:**
  ```
  2025’ 북미 보일러/온수기 누적판매 4M 달성 <br>
  2024’ 12년 연속 북미 벽걸이 콘덴싱 가스보일러 1위 <br>
  2024’ 17년 연속 북미 순간식 가스온수기 1위 <br>
  (BRG US, CA 판매수량 및 내부 판매자료 합산 기준)
  ```

#### Card 2 (right-top) — Countries
- `aria-label="49 개국"` → counter rolls to **49**
- **unit:** `개국`
- **info-desc:** `세계 49개국에 보일러와 온수기 수출`
- **info-sub-desc:**
  ```
  미주 13개국, CIS 10개국 <br>
  중동/아시아/오세아니아 13개국 <br>
  유럽, 아프리카 13개국
  ```

#### Card 3 (right-bottom) — Factory Footprint
- `aria-label="330000 ㎡"` → counter rolls to **330,000**
- **unit:** `㎡`
- **info-desc:**
  ```
  에코허브 10만평 규모로 부지 확장 <br>
  단일공장 기준 세계 최대 보일러 생산시설 <br>
  연간 439만대 생산능력 확대 <br>
  AI 기반 스마트팩토리 구현
  ```

Background video: `/videos/main_global.mp4` (looped, muted, autoplays, `transform: scale(1.77)` start).

---

## Section 8 — Sustainability "Optimizing Around You" (`.main-sustainability[data-slide="7"]`)

**title-line:**
```
Optimizing <br class="isMo">
Around You
```

**sub-title-line:**
```
당신을 둘러싼 생활환경과 도시환경, <br>
그리고 지구환경을 최적화합니다.
```

(The same title block is rendered twice — once as base `.sustainability-title` and once as `.sustainability-title.title-over` for the clip-path reveal stack.)

Cover video: `/videos/main_esg.mp4` (poster `/_next/static/media/main_esg_thumb.2e980296.webp`).

---

## Section 9 — Bottom Links "지속가능한 미래를 위해" (`.main-bottom-links[data-slide="8"]`)

**bottom-links-title:** `지속가능한 미래를 위해`

**Background image:** `/_next/static/media/bg_story.e8b8ba64.jpg` (animated via `clip-path`).

### Left link area — Vision
- **area-title:** `기업 이념/비전`
- **area-description:** `<span>경동나비엔은 </span>기업을 통한 사회공헌을 실천합니다.`
- **CTA:** `바로가기 →` → `/about/vision`

### Right link area — News & Media
- **area-title:** `News & Media`
- **area-description:** `<span>경동나비엔의 </span>지속 가능한 기술과 최신 소식을 전해드립니다.`
- **CTA:** `바로가기 →` → `/pr/press-release`

Each CTA includes a 21×20 white arrow SVG icon.

---

## Section 10 — Pre-footer Sitemap (`.main-bottom-sitemap`)

See `NAV_AND_FOOTER.md → Pre-footer Sitemap` for the full menu tree (6 columns).

Quick reference — column titles:
1. `회사소개`
2. `사업분야`
3. `홍보센터`
4. `지속가능경영`
5. `투자정보`
6. `인재경영 · 채용`

---

## Footer text

See `NAV_AND_FOOTER.md → Footer` for all link text. Quick reference:

- **Family-site button:** `패밀리사이트`
- **Utility menu:** `개인정보처리방침`, `영상정보처리기기 운영·관리 방침`, `오시는 길`, `방문예약`, `사이버 신문고`, `파트너 등록`
- **Arrow links:** `공식몰 나비엔 하우스`, `B2B`
- **SNS titles:** `경동나비엔 인스타그램 (새창 열림)`, `경동나비엔 유튜브 (새창 열림)`, `경동나비엔 블로그 (새창 열림)`
- **ISO marks alt:** `ISO27001 국제표준 인증 마크`, `ISO27701 국제표준 인증 마크`
- **Tooltip-open button hidden text:** `툴팁 열기`
- **Sitemap-open button hidden text:** `전체메뉴 열기`
- **Address:** `경기도 평택시 서탄면 수월암길 95`
- **Copyright:** `© KyungDong Navien. All Rights Reserved.`

---

## Header text (quick reference)

- **Top utility row:** `글로벌 나비엔`, `고객지원`
- **Outlink:** `나비엔 하우스`, `B2B`
- **Locale display:** `한국어`
- **Logo title attr:** `메인화면 바로가기`
- **Logo alt:** `경동나비엔`
- See `NAV_AND_FOOTER.md` for the full depth-1/2/3 menu strings.

---

## Section indicator (right rail)

- Current: `01`
- Total: `08`
- Up button: visually hidden initially (`opacity: 0`).
- Down button: visually hidden initially (`opacity: 0`).
- Up SVG chevron at opacity 0.4 (inactive look), down SVG chevron at opacity 1.
