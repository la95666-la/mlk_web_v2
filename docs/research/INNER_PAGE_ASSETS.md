# Inner-Page Assets to Download — kdnavien.co.kr

> Every new asset referenced by the 8 subpage HTMLs that is NOT already in `/public`. Paths are relative to `https://www.kdnavien.co.kr/` — prepend that origin to download. Save to the same path under `/public/` (e.g. `/_next/static/media/sub_visual_about.73fab54a.webp` → `/public/_next/static/media/sub_visual_about.73fab54a.webp`, or rename into our preferred tree).
>
> **Total: 53 same-origin assets + 24 external `static.navienhouse.com` references.** No videos other than the 4 listed below.

---

## 1. Sub-page hero backgrounds (6) — `/_next/static/media/`

Each major subnav owns its own webp. All are `<img sizes="100vw">`, served via Next/Image with widths from 640 → 3840. Download the highest-res original.

| Page | URL |
|---|---|
| About / overview | `https://www.kdnavien.co.kr/_next/static/media/sub_visual_about.73fab54a.webp` |
| About / Vision | `https://www.kdnavien.co.kr/_next/static/media/sub_visual_vision.7539b2b5.webp` |
| About / History | `https://www.kdnavien.co.kr/_next/static/media/sub_visual_history.9452169f.webp` |
| About / Affiliates | `https://www.kdnavien.co.kr/_next/static/media/sub_visual_affiliates.69f9e34e.webp` |
| ESG / Strategy | `https://www.kdnavien.co.kr/_next/static/media/sub_visual_strategy.8a885fb0.webp` |
| Talent | `https://www.kdnavien.co.kr/_next/static/media/sub_visual_talent.45481f8c.webp` |

**No hero asset** for `pr-list.html` (text-only hero) or `product-boiler.html` (uses `business-map` + `visual-img` content blocks instead of a `.page-top-visual-wrap`).

---

## 2. About / Vision / History / Affiliates content images (24)

### About overview chapter images (8 JPGs, ~16:10)
Used in `.about-chapter .chapter-list > li .img`.

```
/images/about/img_about_chapter1.jpg
/images/about/img_about_chapter2.jpg
/images/about/img_about_chapter3.jpg
/images/about/img_about_chapter4.jpg
/images/about/img_about_chapter5.jpg
/images/about/img_about_chapter6.jpg
/images/about/img_about_chapter7.jpg
/images/about/img_about_chapter8.jpg
```

### About performance image (1)
Used in `.about-perfor .perfor-item .img`.

```
/images/about/img_about_perfor2.jpg
```

### Affiliates logos (7 PNGs, small black-on-white logos)
Used in `.affiliates-list>li .img img` at `height:16%` of `#fafafa` card.

```
/images/about/img_affiliates_one.png        # 경동원 (holding co.)
/images/about/img_affiliates_navien.png     # 경동나비엔
/images/about/img_affiliates_everon.png     # 경동에버런
/images/about/img_affiliates_polium.png     # 경동폴리움
/images/about/img_affiliates_ts.png         # 경동티에스
/images/about/img_affiliates_cns.png        # 경동C&S
/images/about/img_affiliates_commax.png     # 코맥스
```

### Vision page CI / brand-system images (4)
Used in `.ci-signature .ci-img`, `.ci-symbol .ci-img`, `.ci-identity .ci-img`, and `.cont-video-box .iframe-poster`.

```
/images/about/img_ci_signature1.png          # CI 국내용
/images/about/img_ci_signature2.png          # CI 해외용
/images/about/img_ci_symbol.png              # BETTERFLY symbol
/images/about/img_ci_identity.png            # BI identity
/images/about/video_vision_poster.jpg        # poster frame for vision manifesto video
```

### Vision page CI/BI downloadable files (3 .ai)
Referenced from the AI/PNG download buttons in `.ci-down`.

```
/download/KD_Navien_CI_kr.ai
/download/KD_Navien_CI_en.ai
/download/KD_Navien_BI.ai
```

(There are also `.png` companions linked next to each — re-derive from `img_ci_signature*.png` if missing.)

### History decade hero photos (5 webp)
Used in `.history-top .img-area .img > img`. One per decade group.

```
/images/about/img_history_top_2020.webp
/images/about/img_history_top_2010.webp
/images/about/img_history_top_2000.webp
/images/about/img_history_top_1990.webp
/images/about/img_history_top_1980.webp
```

---

## 3. Product-page assets (12) — `product-boiler.html`

### Product hero photo (2 webp — PC + mobile crops)
Used in `.visual-img .img > img.is-pc / img.is-mobile`.

```
/images/business/img_visual_boiler.webp       # desktop 16:9-ish, ~520px tall
/images/business/img_visual_boiler_mo.webp    # mobile portrait, 375:300 aspect
```

### Business map illustration (1 webp)
Used in `.business-map .map > img` (interactive SVG/PNG map with pin overlays).

```
/images/business/img_business_map.webp
```

### Product tech demo videos (3 mp4)
Used in `.business-tech .tech-item .media .video > video`. Each is ~10–15s, auto-playing, loop, muted, no audio track.

```
/images/business/video_boiler_tech1.mp4    # 빠른 온수 / fast hot water
/images/business/video_boiler_tech2.mp4    # 풍부한 온수량 / abundant hot water
/images/business/video_boiler_tech3.mp4    # 편리한 제어 / convenient control
```

### Service-guide icons (6 PNGs, square, ~72px native)
Used in `.service-guide-list>li .icon img`.

```
/images/business/IconServiceGuideCatalog.png
/images/business/IconServiceGuidePurchase.png
/images/business/IconServiceGuideSetup.png
/images/business/IconServiceGuideSubscription.png
/images/business/IconServiceGuideRequest.png
/images/business/IconServiceGuideSupport.png
```

---

## 4. Talent / Careers assets (5) — `talent.html`

### Talent infographics (PC + mobile variants)
Used in `.cont-img-box > img.is-pc / img.is-mobile`.

```
/images/etc/img_talent_type.png              # 인재상 3-value triangle (desktop)
/images/etc/img_talent_type_mo.png           # mobile version
/images/etc/img_talent_system.png            # 인사제도 diagram (desktop)
/images/etc/img_talent_system_mo.png         # mobile version
/images/etc/img_talent_management.jpg        # 자아성취 illustration
```

The 9-tile `.talent-welfare` grid uses icons that are likely sprite-driven (`.icon` background) — search `kdnavien-all.css` for `icon-welfare-` if specific PNGs are needed. None showed up explicitly in HTML, so they are CSS-sprite.

---

## 5. ESG-strategy assets (1) — `esg-strategy.html`

```
/images/sustainability/img_esg_logo.png      # KD Navien logo inside the orange-halo circle
```

The signature `.item-slogan:before` down-arrow connector uses a pre-existing asset already in our public folder: `/images/static/icon_esg_arrow.7d9ca054.svg` (we have it). The pillar-list icons (Think Environment / People / Trust) appear to be CSS-sprite — confirm by inspecting the rendered DOM in browser; if real `<img>` elements they would be at `/images/sustainability/icon_*.svg`.

---

## 6. News article thumbnails (24 external) — `pr-list.html` + history

News card images are served from `static.navienhouse.com` (a sibling CDN), not the main origin. These are dynamic content — for our clone we will use placeholder images, NOT mirror these.

If we DO want to mirror them for visual fidelity during dev:

```
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/75QR0RW5j.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/7XrQx5xeO.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/Plk02N0An.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/WYDv2Be54.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/mK5jDPbxd.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/oZRQbGLJ7.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/p58emJoGX.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20260609/pB0MYQ1Y9.JPG
https://static.navienhouse.com/data/navienhouse/bbsupload/20260429/MMV7aM50q.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20251103/ZvA426NoX.png
https://static.navienhouse.com/data/navienhouse/bbsupload/20251103/gyedy6rWN.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20251022/gAydQ8AMl.png
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/6kM77kxa6.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/7eP774D3e.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/97EOOa6QN.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/Ae3oyMwYV.png
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/EJ4kkG5Ew.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/K6a11x3o7.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/KBprrq4Ve.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/NPqKK9Eba.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/p3jJJ7J98.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/pLwqqWVWG.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/r4d66Xqb2.jpg
https://static.navienhouse.com/data/navienhouse/bbsupload/20250901/xGl44GmxD.jpg
```

Recommended: use these only as design references; create our own Millink news/case-study photos.

---

## 7. Already-in-public assets confirmed referenced by subpages

These appear in subpage HTMLs but we already have them — no action needed:

```
/images/common/img_header_logo.svg
/images/common/img_footer_logo.svg
/images/common/img_mark_iso27001.svg
/images/common/img_mark_iso27701.svg
```

---

## Suggested target folder mapping for Millink

When integrating, drop the kdnavien `/images/about/` etc. naming and reorganize:

| kdnavien path | Suggested Millink path |
|---|---|
| `/_next/static/media/sub_visual_about.*.webp` | `/images/heroes/sub_visual_about.webp` |
| `/_next/static/media/sub_visual_vision.*.webp` | `/images/heroes/sub_visual_vision.webp` |
| `/_next/static/media/sub_visual_history.*.webp` | `/images/heroes/sub_visual_history.webp` |
| `/_next/static/media/sub_visual_affiliates.*.webp` | `/images/heroes/sub_visual_brands.webp` |
| `/_next/static/media/sub_visual_strategy.*.webp` | `/images/heroes/sub_visual_solutions.webp` |
| `/_next/static/media/sub_visual_talent.*.webp` | `/images/heroes/sub_visual_careers.webp` |
| `/images/about/img_about_chapter*.jpg` | `/images/about/chapter*.jpg` |
| `/images/about/img_affiliates_*.png` | `/images/brands/logo_*.png` |
| `/images/about/img_history_top_*.webp` | `/images/about/history_*.webp` |
| `/images/about/img_ci_*.png` | `/images/brand/ci_*.png` |
| `/images/business/img_business_map.webp` | `/images/products/category_map.webp` |
| `/images/business/img_visual_boiler*.webp` | `/images/products/boiler_hero{_mo}.webp` |
| `/images/business/video_boiler_tech*.mp4` | `/videos/products/boiler_tech*.mp4` |
| `/images/business/IconServiceGuide*.png` | `/images/icons/service_guide_*.png` |
| `/images/etc/img_talent_*.{png,jpg}` | `/images/careers/talent_*.{png,jpg}` |
| `/images/sustainability/img_esg_logo.png` | `/images/solutions/esg_logo.png` |

A follow-up script can do this:

```bash
# pseudocode for download step
ORIGIN=https://www.kdnavien.co.kr
for path in \
  /_next/static/media/sub_visual_about.73fab54a.webp \
  /_next/static/media/sub_visual_vision.7539b2b5.webp \
  /_next/static/media/sub_visual_history.9452169f.webp \
  /_next/static/media/sub_visual_affiliates.69f9e34e.webp \
  /_next/static/media/sub_visual_strategy.8a885fb0.webp \
  /_next/static/media/sub_visual_talent.45481f8c.webp \
  ; do
    mkdir -p "public$(dirname "$path")"
    curl -fsSL "$ORIGIN$path" -o "public$path"
done
# … and similarly for each section above.
```
