# Wireframe Blocker Decisions

## 1. Purpose

This document records wireframe-critical decisions required before visual page wireframes / low-fidelity mockups.

Clarifications:

- This is a decision/spec document.
- This is not implementation.
- This is not code.
- This is not final visual design.
- This should reduce assumptions in the next wireframe step.

## 2. Decision Status Legend

- Confirmed: approved and should be used as the planning baseline.
- Recommended: safest M1 recommendation, but still needs human confirmation before implementation.
- Needs confirmation: unresolved; use placeholders or assumptions only.
- Not in M1 scope: explicitly excluded from M1 planning.

## 3. Routing Decision

Recommended M1 routing:

- Home route: `[locale]/`
- Download route: `[locale]/download`
- Language approach: localized routes are recommended for clarity, SEO, and shareable URLs.
- Localized routes in M1: recommended for English + Traditional Chinese, but Needs confirmation.
- Navbar links: point to the same locale version when possible.
- Download CTA links: point to `[locale]/download` from Home and navbar.
- Placeholder behavior: if routes are not implemented yet, wireframes should show route placeholders, not final URLs.
- SEO: localized routes are clearer than hidden state-only language switching.
- Accessibility/usability: URL-visible language state helps users understand context and share links.

Recommended decision:

- Use route placeholders in wireframes: `[locale]/` and `[locale]/download`.
- Recommend localized routes for M1, such as `/en/...` and `/zh-hk/...`, but mark exact routing as Needs confirmation.

Needs confirmation:

- Final route format.
- Whether root `/` redirects to default locale.
- Whether product route remains `/products/ec-share` or maps into locale routes.
- Canonical URL strategy.

## 4. Language Switcher Decision

Supported languages:

- English
- Traditional Chinese

Default language recommendation:

- English as working/default assumption because source copy and planning docs are English-first.

Switcher placement:

- Desktop: navbar right side near Download CTA, but lower priority than Download.
- Mobile: inside menu, visible before footer-only links.
- Footer: include language access as backup.

Switcher behavior:

- Recommended: route-based language switcher.
- State-only switcher: not recommended as primary because it is less shareable and less SEO-clear.
- Persistence: not required for M1 wireframes; optional future enhancement.

Accessibility label direction:

- Use clear labels such as "Language" / "語言".
- Do not rely on flags only.

Bilingual layout impact:

- Reserve nav space.
- Allow CTA and headings to wrap.
- Avoid fixed-height cards.

Recommended decision:

- Use a visible language switcher in navbar and mobile menu, with footer backup.
- Recommend route-based behavior, exact routes Needs confirmation.

Needs confirmation:

- Default language.
- Exact route format.
- Whether language preference should persist.

## 5. Download Target / Placeholder Behavior Decision

When real download links exist:

- Primary Download CTA should point to the real confirmed download target.
- Same-tab is recommended for first-party download or first-party download page.
- New-tab only if linking to clearly external temporary storage.

When real download links do not exist:

- Placeholder CTA must not pretend to download.
- Preferred M1 wireframe state: CTA visible but labeled as coming soon / placeholder if no real target exists.
- If a safe external link exists, label it clearly as external.
- Notify Me is optional and Needs confirmation.
- Platform card CTAs can be active independently only if that platform has a real target.

Error/fallback concept:

- If link unavailable, offer Quickstart / Contact support / "Download link coming soon" message.

Required user-facing placeholder copy:

- English: "Download link coming soon."
- Traditional Chinese: "下載連結即將提供。"

Required documentation markers:

- Mark placeholder links as Needs confirmation.
- Do not use fake file names, fake checksums, fake version numbers, or fake dates.

Launch-readiness replacement checklist:

- Real URL.
- File name.
- Version.
- Release date if shown.
- File size if shown.
- Checksum/signature if shown.
- Link test.
- Bilingual copy test.
- Accessibility test.

Recommended decision:

- Wireframes should show active visual hierarchy for Download CTA, but include placeholder/coming-soon state if the real target is not available.

Needs confirmation:

- Final target behavior.
- Whether temporary external link exists.
- Whether Notify Me is included.

## 6. Platform Display Decision

Known / assumed:

- Windows is the primary platform assumption, but still Needs confirmation for final UI.

If platform list is unknown:

- Show one primary Windows platform card in wireframes.
- Do not show macOS/Linux as downloadable.
- Optional future platform cards may be omitted unless approved.

Recommended/default platform state:

- Windows card marked "Recommended" / "M1 recommended".

Unsupported platform state:

- If shown, label clearly as "Coming later" or "Not available".

Auto-detect platform:

- Not in M1 scope.

Manual platform selection:

- Only needed if more than one platform appears.

Compatibility metadata fields:

- Windows 10/11.
- x64.
- Android 7.0+ recommended.
- USB debugging.
- USB or Wi-Fi ADB.

Version/date/file size:

- Show only if real; otherwise omit or show placeholder copy.

Mobile:

- Stack platform cards.
- Primary platform first.

Bilingual:

- Keep platform names stable.
- Localize supporting text.

Recommended decision:

- Wireframes should show Windows as the primary/recommended card, with all other platform display marked Needs confirmation or omitted.

Needs confirmation:

- Whether Windows-only display is final.
- Whether future platforms should appear as coming later.
- Whether version/date/file size appear on the card.

## 7. Sticky Mobile CTA Decision

When sticky CTA is appropriate:

- Long Download page.
- User scrolls past primary CTA.
- Real or clearly labeled placeholder target exists.

When sticky CTA should not appear:

- If it feels aggressive.
- If placeholder state is unclear.
- If it hides content or language switcher.
- If page is short.

Home mobile recommendation:

- Do not use sticky CTA in first low-fidelity wireframes. Keep Download early in nav and hero.

Download mobile recommendation:

- Optional sticky CTA can be explored only after placeholder/real download behavior is confirmed.

Placeholder behavior:

- Sticky placeholder CTA must clearly say coming soon or be omitted.

Scroll behavior:

- If used later, appear after hero or platform card, not immediately on page load.

Safe area:

- Reserve bottom spacing conceptually for mobile devices.

Accessibility:

- Must not trap focus or obscure content.

Recommended decision:

- Do not include sticky mobile CTA in first visual wireframes.
- Keep as optional later enhancement.

Needs confirmation:

- Whether sticky CTA is desired after low-fidelity review.

## 8. Decision Summary Table

| Topic | Status | Recommended decision | Impact on wireframes | Needs confirmation |
|---|---|---|---|---|
| Routing | Recommended | Use `[locale]/` and `[locale]/download` placeholders; recommend localized routes. | Wireframes can show localized route placeholders. | Exact route format and canonical strategy. |
| Language switcher | Recommended | Navbar + mobile menu + footer backup; route-based recommended. | Reserve switcher space. | Default language, route format, persistence. |
| Download target | Needs confirmation | Use placeholder/external behavior until real target exists. | CTA states must show real vs placeholder clearly. | Final URL/action. |
| Placeholder behavior | Recommended | Coming-soon/disabled/external-labeled; never fake download. | Placeholder state must be visible. | Exact copy/action. |
| Platform display | Recommended | Windows primary card only unless more platforms confirmed. | Platform selector starts simple. | Final platform list. |
| Auto-detect platform | Not in M1 scope | Do not include in M1 wireframes. | No auto-detect UI required. | Future only. |
| Notify Me | Needs confirmation | Optional; omit from first wireframes unless requested. | Avoid adding form complexity. | Whether included in M1. |
| Sticky mobile CTA | Recommended | Omit in first wireframes; revisit later. | Mobile stays less aggressive. | Whether desired after review. |
| Release metadata | Needs confirmation | Reserve optional area or omit; never fake data. | Release notes section may be placeholder/omitted. | Version/date/file size/checksum availability. |
| Analytics/event tracking | Needs confirmation | Do not define event names yet. | No wireframe impact beyond CTA identification. | Event naming/requirements. |

## 9. Wireframe Impact Notes

- Navbar layout: reserve language switcher area and Download CTA.
- CTA placement: Download remains primary in navbar, Home hero, Download hero, platform card, and lower CTA block.
- Download page structure: Windows card should appear near top; detailed docs below.
- Platform selector: one primary Windows card by default; no fake multi-platform availability.
- Mobile layout: Download CTA early; no sticky CTA in first wireframes.
- Bilingual layout: allow label wrapping and flexible heights.
- Placeholder state: visible, explicit, and non-deceptive.

## 10. Open Questions for Human Confirmation

1. What are the final routes?
2. Should language use localized routes or switcher state?
3. What is the default language?
4. Are real download links available now?
5. If not, should CTA be disabled, Coming Soon, Notify Me, or contact/support?
6. Which platforms are supported in M1?
7. Is auto-detect platform in M1?
8. Should mobile use sticky Download CTA?
9. Is Notify Me in M1?
10. Are analytics events required?

## 11. Recommended Next Step

Recommended next step:

- Proceed to visual page wireframes / low-fidelity mockups using the recommended decisions above.

Why:

- The remaining blockers can be carried as labeled assumptions in low-fidelity mockups.
- Routing and language decisions affect labels and structure, but placeholders are sufficient for first visual wireframes.
- Implementation plan should wait until routing, language switcher behavior, and Download target behavior are confirmed.
- `/DESIGN.md` should wait until after visual direction and low-fidelity mockups are accepted.
