# Footer Specification

## Overview
- **Target file:** `src/components/sections/Footer.tsx`
- **Interaction model:** static

## DOM Structure
```
<footer class="footer">
  <div class="inner max-w-[1440px] mx-auto">
    <div class="logo-area">
      <img src="/images/common/img_footer_logo.svg" width="113" height="18" alt="경동나비엔" />
      <button class="btn-family-site">패밀리사이트 [+]</button>
    </div>
    <div class="menu-area">
      <ul class="menu-list"> 6 utility links </ul>
      <ul class="link-list"> 2 arrow links </ul>
    </div>
    <div class="bottom-area">
      <div class="list-area">
        <ul class="sns-list"> instagram / youtube / blog </ul>
        <ul class="mark-list"> ISO27001 / ISO27701 </ul>
      </div>
      <div class="info-area">
        <address class="addr">경기도 평택시 서탄면 수월암길 95</address>
        <p class="copyright">© KyungDong Navien. All Rights Reserved.</p>
      </div>
    </div>
  </div>
</footer>
```

## Computed Styles

### Container (footer)
- background-color: var(--gr-800) `#333`
- border-top: 1px solid var(--gr-700) `#4d4d4d`
- padding: 40px var(--spacing-x) 48px

### .inner
- max-width: 1440px; margin: 0 auto

### .logo-area
- display: flex; justify-content: space-between; align-items: center
- margin-bottom: 32px

### .btn-family-site
- display: flex; align-items: center; gap: 8px
- color: white; font-size: 15px; font-weight: 600
- background: transparent; border: 1px solid var(--gr-700); border-radius: 999px
- padding: 8px 16px

### .menu-area
- display: flex; justify-content: space-between; align-items: center
- margin: 32px 0
- padding-top: 32px; border-top: 1px solid var(--gr-700)

### .menu-list (utility links)
- display: flex; gap: 24px; flex-wrap: wrap
- li color: white; font-size: 15px
- first item (`개인정보처리방침`) has font-weight: 700

### .link-list (arrow links)
- display: flex; gap: 32px
- a: color white; font-size: 15px; text-decoration: underline; display: inline-flex; align-items: center; gap: 6px

### .bottom-area
- display: flex; flex-direction: row-reverse; justify-content: space-between; align-items: flex-end

### .sns-list
- display: flex; gap: 8px
- each <a>: width: 32px; height: 32px; border-radius: 16px; background: white; opacity: 0.5; display: grid; place-items: center

### .mark-list
- display: flex; gap: 8px
- each button: width: 32px; height: 32px; padding: 0

### .info-area
- color: var(--gr-500) `#808080`; font-size: 14px; line-height: 1.33

## Verbatim Content

### Utility links (.menu-list)
1. `개인정보처리방침` → `/ko/privacy-policy` (bold)
2. `영상정보처리기기 운영·관리 방침` → `/ko/video-device-policy`
3. `오시는 길` → `/ko/location`
4. `방문예약` → `https://visit.kdiwin.com/` (external, target=_blank)
5. `사이버 신문고` → `/ko/sustainability/ethics?tab=cyber_report`
6. `파트너 등록` → `https://srm.kdiwin.com/` (external, target=_blank)

### Arrow links (.link-list)
1. `공식몰 나비엔 하우스` → `https://www.navienhouse.com` (target=_blank, arrow icon)
2. `B2B` → `https://www.navienhouse.com/b2b` (target=_blank, arrow icon)

### SNS list
1. Instagram → `https://www.instagram.com/kdnavien_official/` (title: 경동나비엔 인스타그램 (새창 열림))
2. YouTube → `https://www.youtube.com/user/KDNAVIEN/videos`
3. Naver Blog → `https://blog.naver.com/kd_navien`
All target="_blank" rel="noopener noreferrer"

### ISO marks
- `/images/common/img_mark_iso27001.svg` (alt: ISO27001 국제표준 인증 마크)
- `/images/common/img_mark_iso27701.svg` (alt: ISO27701 국제표준 인증 마크)

### Address & Copyright
- `경기도 평택시 서탄면 수월암길 95`
- `© KyungDong Navien. All Rights Reserved.`

## Assets
- `/images/common/img_footer_logo.svg`
- `/images/common/img_mark_iso27001.svg`
- `/images/common/img_mark_iso27701.svg`
- SNS icons from `@/components/icons` (InstagramIcon, YouTubeIcon, plus a custom NaverBlogIcon)

## Responsive Behavior
- **Desktop (≥ 768px):** layout as described (row-reverse bottom-area)
- **Mobile (≤ 767px):**
  - `.menu-area` becomes `display: block` (stacks utility list above arrow links)
  - `.bottom-area` becomes block, margin-top: 40px, padding-top: 40px, border-top
  - `.list-area` margin-bottom: 20px

## Implementation Notes
- Render `패밀리사이트` button with a `+` icon but no drawer behavior — clicks no-op.
- ISO mark buttons no-op (no tooltip needed).
- Use `<address>` semantic tag.
- Use `Image` from `next/image` for logo and ISO marks.
