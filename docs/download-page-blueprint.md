# Download Page Blueprint

This blueprint defines Download page structure, content hierarchy, CTA behavior, placeholder policy, and launch-readiness needs. It does not implement UI, write code, create components, create wireframes, or reuse legacy UI.

## 1. Page Goal

Primary goal:

- Convert users through a clear, trustworthy Download CTA.

Secondary goals:

- Help users choose the right platform/version.
- Reassure users that the download is safe and compatible.
- Explain what happens after clicking Download.
- Provide quick help paths if install/download fails.

## 2. Target User Intent

Before clicking Download, users need to know:

- Which platform/version to choose.
- Whether the download is safe.
- Whether their OS and Android device are compatible.
- Whether the CTA downloads a real file, opens an external link, or is a placeholder.
- Where to find help if installation, security warning, or device connection fails.

## 3. Page Positioning

The Download page should feel like:

- Product landing page first.
- Utility/download documentation second.

Difference from Home:

- Home explains why EC-Share matters and drives users toward Download.
- Download confirms platform, safety, compatibility, next steps, and support so users feel confident clicking.

## 4. Recommended Page Structure

### 1. Navbar

- Section purpose: keep navigation and Download action available.
- Recommended content: EC-Share wordmark, Product, Pricing, Docs, Contact, language access, Download CTA.
- Primary CTA: Download for Windows.
- Secondary CTA: none, or Quickstart as a nav link if needed.
- Visual treatment: light/neutral, compact, bilingual-ready.
- English + Traditional Chinese notes: reserve language access without crowding nav.
- Avoid: Login prominence, Staff/Admin links, too many nav items.

### 2. Download Hero

- Section purpose: reassure and convert.
- Recommended content: headline, short subheadline, primary Download CTA, platform/version context, trust microcopy.
- Primary CTA: Download for Windows.
- Secondary CTA: View quickstart or System requirements.
- Visual treatment: product landing feel, light-first, with optional dark product/screenshot panel.
- English + Traditional Chinese notes: headline and CTA must stay short.
- Avoid: backend artifact language, unavailable live download claims, docs-only layout.

### 3. Platform Selector / Download Cards

- Section purpose: clarify which download applies.
- Recommended content: Windows primary card, optional other-platform unavailable/coming-later cards if confirmed.
- Primary CTA: Download for Windows or placeholder/external action.
- Secondary CTA: Notify me for other platforms only if that flow is confirmed.
- Visual treatment: clear platform cards with one primary/recommended state.
- English + Traditional Chinese notes: platform labels should be stable and short.
- Avoid: presenting unsupported platforms as available.

### 4. Trust and Safety Notes

- Section purpose: reduce anxiety around installing a desktop app.
- Recommended content: publisher/source, no screen-content storage, third-party notices included, security note, support contact.
- Primary CTA: none.
- Secondary CTA: Security page or Contact support.
- Visual treatment: compact trust card or strip near CTA.
- English + Traditional Chinese notes: keep claims plain and verifiable.
- Avoid: vague claims like "100% safe", SOC2 if not ready, exaggerated guarantees.

### 5. Compatibility / System Requirements

- Section purpose: confirm fit before download.
- Recommended content: Windows 10/11, x64, Android 7.0+ recommended, USB debugging, USB or Wi-Fi ADB.
- Primary CTA: none.
- Secondary CTA: Quickstart.
- Visual treatment: concise table or grouped cards.
- English + Traditional Chinese notes: avoid cramped technical rows on mobile.
- Avoid: unsupported Android 5+ claim, long troubleshooting text.

### 6. Installation Steps

- Section purpose: show what happens after download.
- Recommended content: Download, install/unzip/open, enable USB debugging, connect first device.
- Primary CTA: Download for Windows after steps if useful.
- Secondary CTA: Full quickstart.
- Visual treatment: numbered steps, light cards, no dense docs block.
- English + Traditional Chinese notes: short step titles, concise descriptions.
- Avoid: detailed ADB internals, backend/license flow, too many edge cases.

### 7. Release Notes Preview

- Section purpose: show product freshness without clutter.
- Recommended content: version/date/short notes if available; otherwise "Release notes will appear here before launch."
- Primary CTA: none.
- Secondary CTA: View all release notes if available.
- Visual treatment: small preview card lower on page.
- English + Traditional Chinese notes: date/version labels can stay compact.
- Avoid: fake version numbers, fake dates, long changelog dump.

### 8. Troubleshooting / FAQ

- Section purpose: answer common download/install concerns.
- Recommended content: download failed, unsupported platform, security warning, install blocked, device not appearing, contact support.
- Primary CTA: none.
- Secondary CTA: Quickstart / Contact support.
- Visual treatment: simple FAQ list or accordion.
- English + Traditional Chinese notes: question labels should wrap gracefully.
- Avoid: full docs replacement or overly technical first-screen content.

### 9. Secondary Download CTA

- Section purpose: close after users have read trust/compatibility details.
- Recommended content: concise CTA, platform reminder, placeholder/external-link behavior if applicable.
- Primary CTA: Download for Windows.
- Secondary CTA: Contact support.
- Visual treatment: strong but not flashy CTA block; `#00E5CC` CTA with near-black text.
- English + Traditional Chinese notes: CTA and support copy should remain compact.
- Avoid: multiple primary buttons, misleading unavailable download.

### 10. Footer

- Section purpose: legal, trust, support, language access.
- Recommended content: Privacy, Terms, Security, Docs, Contact, company legal name, language access.
- Primary CTA: optional Download link.
- Secondary CTA: Contact support.
- Visual treatment: light neutral or restrained dark footer.
- English + Traditional Chinese notes: legal links and company names need careful bilingual layout.
- Avoid: cluttered sitemap and unsupported account/admin links.

Recommended order should stay as listed. Do not place detailed release notes or troubleshooting above the primary Download CTA.

## 5. Download Hero Direction

- Headline direction: direct action and platform clarity.
- Subheadline direction: explain compatibility and first step after download.
- Primary CTA: Download for Windows.
- Platform/version context: show Windows primary; version/date only if real or clearly placeholder.
- Trust microcopy: no signup gate, Windows 10/11, Android 7.0+ recommended, third-party notices included.
- Visual direction: product landing feel with app/screenshot/installer confidence, not a file directory.
- Desktop behavior: hero copy and CTA on left, platform/download card or visual on right.
- Mobile behavior: headline, CTA, trust microcopy, then platform card.
- What not to do: no fake release metadata, no heavy docs block, no old UI screenshots unless approved/sanitized.

## 6. Platform Choice Direction

- Recommended structure: one primary Windows card, optional secondary cards for future platforms only if confirmed.
- Platform labels: "Windows" / "Windows 10/11" / "Windows x64" as applicable.
- Primary state: Windows card marked Recommended or Primary if confirmed.
- Manual selection: user can choose platform only if more than one platform is shown.
- Auto-detect: optional future enhancement; do not implement now.
- Fallback: if platform detection is not implemented, default to visible Windows primary card.
- Avoid confusion: do not show macOS/Linux as downloadable unless real.
- Mobile behavior: stack cards, keep primary platform first.
- Bilingual text: keep platform names stable; translate explanatory text, not product/platform names unnecessarily.

## 7. Download CTA Behavior

- Primary CTA label direction: direct and platform-specific.
- Secondary CTA label direction: support/learning, not competing conversion.
- Disabled/placeholder state: must clearly say if real download is not available.
- External link behavior: if an external file link is used, make destination/source clear.
- Same-tab vs new-tab: same tab for first-party download page or file; new tab only for clearly external storage links if needed. Needs confirmation.
- Loading state concept: show progress/working state only when there is a real action.
- Error/fallback concept: offer support/quickstart if link is unavailable or fails.
- CTA color: `#00E5CC` background with near-black text if contrast passes.
- Hover/focus: subtle tone change, clear focus ring, no heavy glow.

Important:

- If real links are unavailable, CTA must not pretend to download.
- Placeholder CTA should be visibly labeled as placeholder, coming soon, or external preview based on actual state.

## 8. Placeholder Link Policy

Rules for unfinished download links:

- Label placeholders explicitly: "Download link coming soon" or "External download link pending".
- Prefer disabled or coming-soon state if no safe target exists.
- If pointing to an external temporary link, label it as external and show source context.
- User-facing copy should say the download link will be updated before launch.
- Do not use fake file names, fake versions, fake checksums, or fake release dates.
- Mark placeholder links in docs/planning as Needs confirmation.

Launch-readiness checklist to replace placeholders:

- Real download URL confirmed.
- File name confirmed.
- Version confirmed.
- File size confirmed if displayed.
- Release date confirmed if displayed.
- Checksum/signature confirmed if displayed.
- Link tested on desktop and mobile.
- Bilingual copy updated.

## 9. Trust / Security Direction

- Safety copy: specific, verifiable, calm.
- Verification/checksum: reserve area if planned, but do not show fake checksum.
- Publisher/source clarity: show EaseCity Technologies Limited where useful.
- Release/version clarity: show only real version/date values or clearly mark placeholder.
- Privacy reassurance: mention screen content is not stored on EaseCity servers if approved.
- Avoid vague claims: no "100% safe", no unsupported SOC2, no exaggerated security promises.

## 10. Compatibility / System Requirements

Recommended hierarchy:

1. Platform / OS.
2. Android requirement.
3. Connection requirement.
4. Optional notes / links.

Fields:

- OS/platform: Windows 10/11.
- Architecture: x64.
- Android: Android 7.0+ recommended.
- Connection: USB debugging, USB or Wi-Fi ADB.
- File size/version/date: show only if real or clearly placeholder.
- Unsupported platforms: mark as not available/coming later only if approved.
- Bilingual layout: keep technical labels short and allow row wrapping.

## 11. Installation Steps Direction

- Use simple step-by-step format.
- Recommended steps: Download, open/install, enable USB debugging, connect first device.
- Platform variants: only show if more platforms are confirmed.
- Visual treatment: numbered cards or clean vertical steps.
- Detail level: enough to reduce anxiety, not full docs.
- Link-out: link to full quickstart/troubleshooting for detailed setup.

## 12. Release Notes Direction

- Release notes should be a preview or link, not a full changelog.
- Fields: version, date, channel, 2-3 highlights, link to full notes if available.
- Version/date format: keep compact and consistent.
- Avoid clutter: keep lower on page.
- Before real releases: show placeholder copy or omit the section. Do not invent releases.

## 13. Troubleshooting / FAQ Direction

Recommended topics:

- Download failed.
- Unsupported platform.
- Browser/security warning.
- Installation blocked.
- Device not appearing.
- Where to get help.

Keep troubleshooting short. Download page should point to docs for detailed fixes.

## 14. Bilingual Content Rules

- English + Traditional Chinese CTA labels should be short and direct.
- Platform labels can stay as platform names; explanatory text should be localized.
- Technical terms can use English plus Traditional Chinese explanation when clarity needs it.
- Allow text expansion and wrapping.
- Avoid fixed-height cards that break with Traditional Chinese.
- Use localized adaptation rather than rigid direct translation when it improves clarity.

## 15. Draft Content

Draft copy only. Needs review before implementation.

| Content | English draft | Traditional Chinese draft |
|---|---|---|
| Hero headline | Download EC-Share for Windows | 下載 EC-Share Windows 版本 |
| Hero subheadline | Start with the Windows app, connect your Android device, and begin mirroring in minutes. | 先下載 Windows 應用程式，連接 Android 裝置，幾分鐘內開始鏡像。 |
| Primary CTA | Download for Windows | 下載 Windows 版本 |
| Secondary CTA | Read quickstart | 閱讀快速開始 |
| Platform card label | Windows 10/11 · x64 | Windows 10/11 · x64 |
| Platform card state | Recommended for M1 | M1 建議版本 |
| Trust note | Published by EaseCity Technologies Limited. Third-party notices are included with the download. | 由 EaseCity Technologies Limited 發佈。下載內容包含第三方授權說明。 |
| Security note | EC-Share does not store your device screen content on EaseCity servers. | EC-Share 不會將你的裝置畫面內容儲存在 EaseCity 伺服器。 |
| Compatibility | Windows 10/11, x64, Android 7.0+ recommended, USB debugging enabled. | Windows 10/11、x64、建議 Android 7.0+，需啟用 USB 偵錯。 |
| Installation step 1 | Download the Windows app. | 下載 Windows 應用程式。 |
| Installation step 2 | Open EC-Share and connect your Android device. | 開啟 EC-Share，連接 Android 裝置。 |
| Installation step 3 | Follow the quickstart if your device does not appear. | 如果裝置沒有出現，請參考快速開始。 |
| Release notes preview | Release notes will appear here before launch. | 正式推出前，版本資訊會顯示在這裡。 |
| FAQ item 1 | What if the download link is not ready? | 如果下載連結尚未準備好怎麼辦？ |
| FAQ item 2 | Why does Windows show a security warning? | 為什麼 Windows 會顯示安全提示？ |
| Placeholder copy | Download link coming soon. This button will be connected before launch. | 下載連結即將提供。此按鈕會在正式推出前完成連接。 |

## 16. Responsive Behavior

- Desktop: hero with CTA and platform/download card side-by-side.
- Tablet: stack hero and platform card if width is tight.
- Mobile: single column, primary CTA near top, platform card first, details below.
- Mobile CTA priority: Download CTA appears before secondary links.
- Platform cards: stack vertically.
- Sticky CTA: optional on mobile after scroll; Needs confirmation.
- Mobile bilingual: allow multi-line CTA/support text and avoid cramped button groups.

## 17. Accessibility / Usability Notes

- Contrast: verify near-black text on `#00E5CC`.
- Focus states: visible and keyboard-friendly.
- Disabled CTA semantics: disabled placeholder must not act like a real download.
- Touch targets: keep buttons large enough for mobile.
- Screen reader clarity: label placeholder, external, disabled, and real download states clearly.
- Reduced motion: no required animation; subtle motion only.
- Avoid color-only status: use text labels such as Recommended, Coming soon, External link.

## 18. Launch Readiness Checklist

- Real download URLs confirmed.
- File names confirmed.
- Version numbers confirmed if shown.
- Release date confirmed if shown.
- File size confirmed if shown.
- Platform compatibility confirmed.
- Checksum/signature confirmed if shown.
- Privacy/security copy verified.
- Placeholder links removed or clearly updated.
- CTA tested.
- Analytics/event tracking confirmed if applicable.
- Broken link checks completed.
- English + Traditional Chinese QA completed.
- Mobile QA completed.
- Accessibility QA completed.

## 19. Anti-Patterns

- Placeholder CTA pretending to download.
- Weak or unclear Download CTA.
- Too many competing CTAs.
- Overly docs-like first screen.
- Heavy technical detail above primary CTA.
- Unsupported platform confusion.
- Vague trust claims.
- Overusing `#00E5CC`.
- White text on `#00E5CC` without contrast verification.
- Legacy UI resemblance.
- Brand cloning from references.
- Fake real download links, file names, checksums, dates, or versions.

## 20. Open Questions / Needs Confirmation

- Final Download target URL.
- Whether CTA points to a single Windows download or platform selector.
- Whether non-Windows platforms appear as unavailable/coming later.
- Whether version, release notes, checksum, file size, or release date appear at M1.
- Whether security warning / SmartScreen copy should appear on page or docs only.
- Whether Download CTA opens same tab or new tab for temporary external links.
- Whether sticky mobile CTA is desired.
- Final bilingual legal/security copy.
- Final analytics event names for Download clicks.
