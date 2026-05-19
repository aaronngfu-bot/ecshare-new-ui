# Home Page Blueprint

This blueprint defines Home page structure, narrative, content hierarchy, CTA hierarchy, and visual rhythm. It does not define final UI, create wireframes, implement components, or reuse any legacy UI.

## 1. Page Goal

Primary goal:

- Help first-time visitors understand EC-Share quickly and click the primary Download CTA.

Secondary goals:

- Build trust around platform, security, legal/company presence, and support.
- Explain the product enough for developers, QA engineers, support teams, and team leads.
- Support English + Traditional Chinese from the start.
- Establish a fresh UI direction that does not continue the old project UI.

## 2. Target User Intent

Within the first 5 seconds, users should understand:

- EC-Share is for Android device mirroring.
- It is built for teams and professional workflows.
- It runs as a Windows desktop app for M1 planning.
- Download is the main next step.
- The product is credible, not a generic scrcpy wrapper or unsafe download.

## 3. Narrative Flow

Recommended story from top to bottom:

1. Clear product promise and primary Download CTA.
2. Immediate trust and compatibility reassurance.
3. Key benefits: multi-device visibility, native control, team-ready workflow.
4. Simple usage flow: connect, view/control, share later.
5. Feature highlights with restrained technical credibility.
6. Strong repeated Download CTA with trust-supporting copy.
7. FAQ preview to reduce hesitation.
8. Footer with product, legal, contact, and language access planning.

## 4. Section-by-Section Structure

### 1. Navbar

- Section purpose: orient users and keep Download always accessible.
- Recommended content: EC-Share wordmark, Product, Pricing, Docs, Contact, language access, Download CTA.
- Primary CTA: Download for Windows.
- Secondary CTA: none in navbar, or Pricing as a nav link.
- Visual treatment: light/neutral, compact, precise, sticky optional. Download CTA can use `#00E5CC`.
- English + Traditional Chinese notes: reserve space for language switcher and avoid long nav labels.
- Avoid: crowded nav, Login prominence before M2, legacy nav patterns, too many top-level links.

### 2. Hero

- Section purpose: communicate product value and drive Download CTA.
- Recommended content: headline, subheadline, Download CTA, secondary pricing/docs link, trust microcopy, product screenshot area.
- Primary CTA: Download for Windows.
- Secondary CTA: View pricing or Read quickstart.
- Visual treatment: light-first with strong product visual; optional controlled dark screenshot frame.
- English + Traditional Chinese notes: headline must remain short; subheadline should wrap cleanly.
- Avoid: claiming browser sharing is live, showing dashboards as live, heavy neon, abstract slogans without product clarity.

### 3. Trust / Compatibility Strip

- Section purpose: reduce download anxiety.
- Recommended content: Windows 10/11, Android 7.0+ recommended, USB debugging, no screen-content storage, support contact.
- Primary CTA: none.
- Secondary CTA: Link to Security or Quickstart if needed.
- Visual treatment: compact row or cards; light neutral with subtle `#00E5CC` accents.
- English + Traditional Chinese notes: keep each item short; avoid paragraph-length labels.
- Avoid: overclaiming EV signing, SOC2, or unsupported compatibility.

### 4. Key Benefits

- Section purpose: explain why EC-Share matters.
- Recommended content: "See multiple devices", "Control from one desktop", "Built for team workflows".
- Primary CTA: none.
- Secondary CTA: Download link can appear after benefits on mobile if needed.
- Visual treatment: 3-card or 3-column layout; clean, readable, low decoration.
- English + Traditional Chinese notes: headings should be short enough for equal-height cards.
- Avoid: too many benefits, overly technical jargon, identical card wall.

### 5. How It Works / Simple Usage Flow

- Section purpose: make the product feel easy to start.
- Recommended content: 1. Install on Windows, 2. Connect Android device, 3. View/control devices.
- Primary CTA: Download for Windows after flow if section is long.
- Secondary CTA: Quickstart.
- Visual treatment: simple stepped flow, subtle line or numbered cards.
- English + Traditional Chinese notes: step labels should be compact.
- Avoid: detailed backend/API flow, account/license flow, M3 browser share details.

### 6. Feature Highlights

- Section purpose: add product substance after the simple story.
- Recommended content: multi-device grid, low-latency native control, LAN mirroring, screenshots/recording if confirmed, Business/Enterprise readiness as future/secondary.
- Primary CTA: none.
- Secondary CTA: View pricing or Docs.
- Visual treatment: mix cards and product screenshot fragments; selective dark panels allowed.
- English + Traditional Chinese notes: avoid cramped feature matrices on mobile.
- Avoid: marketing future features as live, overly dashboard-heavy visuals.

### 7. Download CTA Section

- Section purpose: close the page with conversion.
- Recommended content: Download for Windows, no signup gate, compatibility note, placeholder/external-link caveat if needed before launch.
- Primary CTA: Download for Windows.
- Secondary CTA: Read quickstart or Contact support.
- Visual treatment: strong CTA block. `#00E5CC` CTA with near-black text; dark surface optional if contrast is strong.
- English + Traditional Chinese notes: CTA and support copy must stay concise.
- Avoid: making CTA look disabled, showing `latest.json`/artifact details as live, multiple competing primary buttons.

### 8. FAQ Preview

- Section purpose: answer hesitation without turning Home into docs.
- Recommended content: "Is signup required?", "Which platforms are supported?", "Does EC-Share store screen content?", "Is this just scrcpy?"
- Primary CTA: none.
- Secondary CTA: View all docs / Quickstart.
- Visual treatment: simple list or accordion style; light neutral.
- English + Traditional Chinese notes: question labels should wrap gracefully.
- Avoid: long technical answers, legal copy, full troubleshooting docs.

### 9. Footer

- Section purpose: trust, navigation, legal/contact access.
- Recommended content: product links, Download, Docs, Privacy, Terms, Security, Contact emails, company legal name, language access.
- Primary CTA: optional Download link.
- Secondary CTA: Contact support.
- Visual treatment: light neutral or restrained dark footer.
- English + Traditional Chinese notes: legal/company names need careful bilingual layout.
- Avoid: cluttered sitemap, unsupported account/admin links, fake social proof.

Section order is recommended as above. Do not add Blog, press, testimonials, or dashboard preview to M1 Home unless real content and approval exist.

## 5. Hero Direction

- Hero headline direction: direct product promise.
- Subheadline direction: one sentence explaining Windows app + audience.
- Primary CTA: Download for Windows.
- Secondary CTA: View pricing or Read quickstart.
- Supporting trust copy: no signup gate, Windows 10/11, Android 7.0+ recommended, no screen-content storage.
- Visual direction: product screenshot or screenshot-style frame showing multi-device grid. Keep it sanitized and not legacy-styled.
- Desktop behavior: split text and visual, with CTA near copy.
- Mobile behavior: headline, subheadline, CTA, trust microcopy, then visual.
- What not to do: no abstract hero, no old UI visual reference, no browser sharing as live, no overloaded technical badges.

## 6. CTA Hierarchy

- Primary Download CTA: strongest button on the page.
- Secondary CTA: View pricing, Quickstart, or Contact sales depending on section.
- Repeated placement: navbar, hero, after key flow on mobile if useful, final CTA section, footer link.
- CTA copy direction: short and literal.
- CTA color usage: `#00E5CC` background with near-black text if contrast passes.
- Contrast guidance: avoid white text on `#00E5CC` unless verified.
- Hover/focus direction: subtle shade change, clear focus ring, restrained glow only if helpful.
- Mistakes to avoid: multiple primary CTAs, weak Download button, neon glow, disabled-looking CTA, misleading live download infrastructure.

## 7. Navigation Direction

- Recommended nav items: Product, Pricing, Docs, Contact, language access, Download CTA.
- Language switcher behavior: Needs confirmation. Reserve space in desktop and mobile.
- Download CTA placement: far right on desktop; prominent first or last action in mobile menu.
- Mobile nav behavior: compact, no account/admin prominence, Download visible without scrolling if possible.
- Avoid clutter: no Blog in main nav without real posts, no Staff Admin, no Org Admin, no Product Overview while EC-Share is the only product.

## 8. Visual Rhythm

- Light-first hybrid application: most sections light/neutral; dark surfaces used sparingly.
- Dark surfaces may appear in hero visual frame, feature highlight band, Download CTA block, or footer.
- Section spacing: generous but not sparse; Home should feel clear, not empty.
- Card density: use cards for benefits/features/FAQ, but vary layout to avoid uniform card walls.
- Subtle gradient/glow: allowed only around CTA focus or product screenshot depth.
- Avoid old UI feel: no legacy spacing, color palette, component styling, or interaction assumptions.

## 9. Bilingual Content Rules

- English and Traditional Chinese content must be planned together.
- Expect different line lengths and rhythm; do not force identical line breaks.
- CTA labels should be short in both languages.
- Section headings should be direct, not clever.
- Avoid layout breakage by allowing multi-line headings, flexible card height, and non-fixed nav widths.
- Content should be localized adaptation, not rigid word-for-word translation, when clarity improves.

## 10. Content Draft Direction

Draft copy only. Needs review before implementation.

| Content | English draft | Traditional Chinese draft |
|---|---|---|
| Hero headline | Android device mirroring for teams. | 團隊專用的 Android 裝置鏡像工具。 |
| Hero subheadline | Control multiple Android devices from one Windows app. Built for developers, QA teams, and support workflows. | 用一個 Windows 應用程式管理多部 Android 裝置，為開發、QA 和支援流程而設。 |
| Primary CTA | Download for Windows | 下載 Windows 版本 |
| Secondary CTA | View pricing | 查看方案 |
| Trust strip | Windows 10/11 · Android 7.0+ recommended · No screen content stored on EaseCity servers | Windows 10/11 · 建議 Android 7.0+ · EaseCity 伺服器不儲存畫面內容 |
| Benefit heading 1 | See every test device clearly | 清楚查看每部測試裝置 |
| Benefit heading 2 | Control Android devices from one desktop | 從同一部電腦控制 Android 裝置 |
| Benefit heading 3 | Built for real team workflows | 為真實團隊流程而設 |
| Download CTA section | Start with the Windows app. Connect your first Android device in minutes. | 先下載 Windows 應用程式，幾分鐘內連接第一部 Android 裝置。 |
| FAQ preview 1 | Do I need to sign up before downloading? | 下載前需要先註冊嗎？ |
| FAQ preview 2 | Which devices are supported? | 支援哪些裝置？ |
| FAQ preview 3 | Does EC-Share store my screen content? | EC-Share 會儲存我的畫面內容嗎？ |

## 11. Responsive Behavior

- Desktop layout: split hero, clear nav, visible Download CTA, 2-3 column benefit sections.
- Tablet layout: reduce column count, keep CTA near top, avoid cramped bilingual cards.
- Mobile layout: single column, Download CTA early, short nav labels, language access visible.
- Mobile CTA priority: Download should appear before secondary links.
- Mobile bilingual considerations: allow wrapped nav/CTA labels; avoid fixed-width buttons that break Traditional Chinese.

## 12. Accessibility / Usability Notes

- Contrast: verify near-black text on `#00E5CC`; do not assume white text works.
- Focus states: visible keyboard focus, likely using `#00E5CC` outline or ring.
- CTA clarity: primary action must be unmistakable.
- Readability: body copy should use comfortable line height in both languages.
- Touch targets: mobile buttons and nav items should meet practical touch size.
- Reduced motion: gradients/glow should not require motion; provide reduced motion behavior later.

## 13. Anti-Patterns

- Legacy UI resemblance.
- Overly developer-docs feel.
- Weak Download CTA.
- Too many competing CTAs.
- Heavy neon/glow.
- Overusing `#00E5CC`.
- White text on `#00E5CC` without contrast verification.
- Brand cloning from Vercel, Linear, Resend, Mintlify, or Raycast.
- Copy that is too technical for first-time users.
- Showing unavailable backend, dashboard, browser viewer, or artifact pipeline as live.
- Using old project UI/CSS/components as reference.

## 14. Open Questions / Needs Confirmation

- Default locale: English or Traditional Chinese.
- Final i18n routing strategy.
- Language switcher placement and behavior.
- Final Download button target.
- Platform selection: Windows-only or selector.
- Whether version, release notes, checksum, or security note appear on Home.
- Final bilingual Privacy / Terms copy.
- Final product screenshots and sanitized visual assets.
- Whether Contact appears in main nav or footer-only for M1.
