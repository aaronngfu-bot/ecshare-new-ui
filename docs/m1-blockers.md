# M1 Blockers

This file classifies blockers after the latest confirmed M1 decisions:

- M1 supports English + Traditional Chinese.
- M1 includes a Download page.
- M1 includes a primary Download CTA.
- Download implementation remains static/placeholder/external-link based for now.
- `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, and release file handling are backend/ops launch-readiness items, not UI style or wireframe blockers.

## Blocks MVP Scope

No blocker from the latest two decisions.

MVP scope is now clear enough to proceed with `docs/mvp-scope.md` using these assumptions:

- English + Traditional Chinese are required for M1.
- Download page is required for M1.
- Download CTA is required for M1.
- Download page can be static content with placeholder/external link planning.

## Blocks UI Wireframe

These should be answered before finalizing wireframes, but they do not block starting `docs/mvp-scope.md`:

- Primary default language: English or Traditional Chinese. Needs confirmation.
- Whether M1 requires a language switcher. Needs confirmation.
- Language switcher placement: header, footer, mobile nav, or all three. Needs confirmation.
- i18n routing strategy: `/en`, `/zh-hk`, root default plus localized route, browser locale detection, or another model. Needs confirmation.
- Download CTA behavior: single Windows download action or platform-selection section. Needs confirmation.
- Download page platform presentation: Windows only, or Windows primary with other platforms marked unavailable/coming later. Needs confirmation.

## Blocks Implementation

These block implementation details, but not UI direction or wireframe:

- Final i18n routing strategy.
- Final bilingual content source structure.
- Final language switcher behavior.
- Final temporary Download button target: placeholder, external link, disabled/coming-soon state, or another target.
- Whether Privacy / Terms / Security require full English + Traditional Chinese pages in M1.
- Contact/newsletter form provider if those forms are included.

## Blocks Launch Only

These are backend/ops/legal/readiness items. They should be resolved before public launch, but do not block UI style or wireframe:

- `dl.easecity.hk` artifact hosting.
- `latest.json`.
- Artifact pipeline.
- Version metadata.
- Release file handling.
- SHA256 checksum value and verification copy.
- Final release notes path/content.
- Final Download artifact path.
- Alpha/stable channel naming.
- Final Privacy / Terms approval.
- Bilingual legal copy approval.
- Production domain and locale routing interaction.
- Stripe live/test account status, Customer Portal, Stripe Tax, webhook endpoint, and E2E checkout/license validation.
- Production JWT key rotation and public key handoff.

## Can Proceed With Default Assumption

The next planning step can proceed with these defaults:

- M1 has two required locales: English and Traditional Chinese.
- English can be used as the working source language until default language is confirmed. Needs confirmation.
- Download is the primary CTA.
- Download page is an MVP page.
- Download page is static-content-first.
- Download button can be represented as a placeholder/external-link target in planning.
- No `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, or release file handling is implemented during UI planning.
- Windows is the primary download platform unless founder confirms platform selector requirements.
- UI can reserve optional areas for version, release notes, checksum, and security note without requiring live data.

## Recommended Next Step

Proceed to `docs/mvp-scope.md`.

Use these assumptions:

- M1 MVP includes English + Traditional Chinese.
- M1 MVP includes Home, `/products/ec-share`, Pricing, Download, Docs/Quickstart, FAQ/Troubleshooting, Security, Privacy, Terms, Contact.
- M1 primary CTA is Download for Windows.
- Download page is static/placeholder/external-link based for now.
- Download infrastructure is launch/backend/ops readiness, not UI/wireframe scope.
- Default language, language switcher, i18n routing, Download platform behavior, Download button target, version/release/checksum display, and bilingual legal copy remain Needs confirmation.
