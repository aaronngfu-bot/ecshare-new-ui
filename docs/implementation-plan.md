# Implementation Plan

## 1. Purpose

This is a frontend implementation planning document only. It does not start UI implementation.

It does not:

- implement UI,
- modify app files,
- write production code,
- create components,
- add routes,
- add styling,
- add analytics,
- add backend behavior,
- add fake download links or fake metadata.

## 2. Approved Inputs

Approved design/planning inputs:

- `DESIGN.md`
- `docs/final-visual-spec.md`
- `docs/wireframe-review-decisions.md`
- `docs/visual-page-wireframes.md`
- `docs/page-wireframes.md`
- `docs/home-page-blueprint.md`
- `docs/download-page-blueprint.md`
- `docs/component-style-spec.md`
- `docs/ui-style-direction.md`
- `docs/design-reference-selection.md`

Current project structure findings:

- No frontend framework files were found in the workspace root.
- No `package.json` was found.
- No `next.config.*`, `vite.config.*`, `app/`, `pages/`, `src/`, `components/`, or `styles/` directories were found.
- Current workspace content is planning docs plus `source-content`.
- Therefore the app/framework has not been initialized in this workspace yet.

## 3. Current Project Structure Review

Framework / app structure:

- Not initialized yet. Needs confirmation before implementation.

Routing structure:

- No existing routes found.
- Planned conceptual routes: `[locale]/` and `[locale]/download`.
- Exact implementation route names remain TBD.

Localization-related files:

- None found.
- English + Traditional Chinese support must be planned from scratch.

Styling setup:

- No CSS, Tailwind, design token, or component styling setup found.
- Styling system must be created later according to `DESIGN.md`.

Existing components/pages:

- None found in current workspace.

Legacy UI risks:

- Current workspace does not contain legacy UI files.
- If old project files are introduced later, do not reuse old visual style, layout, CSS, components, spacing, color palette, or interaction patterns unless explicitly approved.

## 4. Framework / App Foundation Decision

- The current workspace does not contain an initialized frontend app.
- No framework is approved yet.
- Framework selection or app initialization is a separate human approval gate.
- Do not choose, initialize, or install a frontend framework until explicitly approved.
- Before UI implementation, the team must either confirm an existing app structure or approve initializing a new frontend app.
- If a frontend app is initialized later, it must follow `DESIGN.md`, anti-legacy rules, and the approved implementation plan.
- Do not modify package files, framework config, build config, or dependency setup until framework/app initialization is approved.

## 5. Implementation Scope

In scope for M1 implementation plan:

- M1 Home page.
- M1 Download page.
- Route-based language switcher.
- English + Traditional Chinese content support.
- Download CTA states.
- Windows primary card only if Windows support is confirmed.
- Coming Soon placeholder if no real download target exists.
- Responsive layout.
- Accessibility baseline.

Out of scope:

- Backend.
- Analytics.
- Notify Me.
- Sticky mobile CTA.
- Fake metadata.
- Unconfirmed Pricing page/nav item.
- Auto platform detection.
- Payment/subscription.
- Login/dashboard.
- `dl.easecity.hk` integration.
- `latest.json`.
- Artifact pipeline.

## 6. Routing Plan

Conceptual routes:

- Home: `[locale]/`
- Download: `[locale]/download`

Planning notes:

- Exact route names remain TBD.
- Root redirect / canonical behavior remains TBD.
- Route-based language switcher should switch between localized route equivalents.
- Unsupported locales should fall back to the default language or a safe not-found behavior; exact behavior TBD.

No routes should be implemented until route naming is approved.

## 7. Localization Plan

- Default language: English.
- Required second language: Traditional Chinese.
- Content source approach: plan for structured content by locale; exact storage format TBD.
- Language labels:
  - English
  - 繁體中文
- Language switcher: route-based.
- No flag-only UI.
- No automatic redirect unless later confirmed.
- Bilingual QA required for wrapping, nav width, card height, footer layout, and CTA labels.

## 8. Component Plan

| Component | Purpose | Pages used | Key states | Accessibility notes | New or existing | Legacy UI avoidance |
|---|---|---|---|---|---|---|
| SiteShell / Layout | Shared page shell | Home, Download | Locale context, page shell | Landmark structure | New | Do not use old layouts |
| Navbar | Main navigation | Home, Download | Current page, language, Download CTA | Keyboard nav, current state | New | No legacy nav |
| MobileMenu | Mobile navigation | Home, Download | Open/closed, language, Download CTA | Focus management later | New | No legacy drawer/menu |
| LanguageSwitcher | Locale switching | Home, Download, footer | Current locale, available locale | Text labels, no flags only | New | No legacy selector |
| Footer | Legal/contact/support | Home, Download | Language fallback, link groups | Grouped headings | New | No legacy footer |
| Button / CTA | Primary and secondary actions | Home, Download | Active, disabled, focus, hover | Clear labels, focus visible | New | No legacy buttons |
| Section | Reusable section wrapper | Home, Download | Light/dark variants | Semantic section later | New | No legacy panels |
| Hero | Main product intro | Home, Download | CTA state | H1 and readable order | New | No old hero patterns |
| TrustStrip | Compact trust facts | Home, Download | Static facts | Text labels | New | No fake claims |
| BenefitCard | Product benefits | Home | Default | Meaningful heading | New | Flexible bilingual height |
| HowItWorksSteps | Usage flow | Home, Download | Default | Ordered steps later | New | No dense docs style |
| FeatureHighlight | Product features | Home | Default | Text equivalent for visuals | New | No dashboard-heavy legacy visual |
| FAQPreview / FAQItem | FAQ preview | Home, Download | Open/closed if disclosure | Disclosure semantics later | New | No heavy docs wall |
| DownloadHero | Download intro | Download | Active/Coming Soon CTA | CTA state clarity | New | Product landing first |
| PlatformCard | Platform choice | Download | Recommended, disabled, active | State labels | New | No fake platforms |
| DownloadStateNotice | Coming Soon / external / active explanation | Download | Coming Soon, external, active | Screen reader clarity later | New | Honest state only |
| RequirementsList | Requirements | Download | Static/TBD metadata | Label/value pairs | New | No fake compatibility |
| InstallationSteps | Install flow | Download | Default | Ordered steps later | New | Keep concise |
| SecondaryCTASection | Closing CTA | Home, Download | Active/Coming Soon | Clear CTA state | New | No competing CTA |

## 9. Styling and Token Plan

Conceptual styling only:

- Primary accent: `#00E5CC`.
- Text on accent: near-black / very dark, pending contrast verification.
- Neutral backgrounds: white, off-white, warm light gray, pale cool gray.
- Cards: subtle borders, flexible height, light surfaces.
- Dark surfaces: selective only.
- Focus state: visible, likely accent-based or high contrast.
- Disabled state: muted and text-labeled.
- Responsive spacing: stack before shrinking content.
- Typography: clean, readable, bilingual-safe.
- Do not embed fake data in styling or visual states.

No final CSS should be written until implementation begins.

Package/config safeguard:

- Do not modify package files, framework config, build config, or dependency setup until framework/app initialization is approved.

## 10. Home Page Implementation Plan

### 1. Navbar

- Components: SiteShell, Navbar, LanguageSwitcher, Button.
- Content source: locale nav labels.
- CTA behavior: links to `[locale]/download`.
- Responsive: collapse when labels crowd.
- Accessibility: keyboard nav, visible focus.
- TBD: exact route names, Pricing nav inclusion.

### 2. Hero

- Components: Hero, CTA buttons, TrustStrip/Trust microcopy.
- Content source: localized copy from approved/draft content.
- CTA behavior: primary Download; secondary Quickstart/Docs, Pricing only if confirmed.
- Responsive: copy before visual on mobile.
- Accessibility: H1, CTA before visual.
- TBD: final screenshot/visual asset.

### 3. Trust / Compatibility Strip

- Components: TrustStrip.
- Content source: verified trust/compatibility copy only.
- CTA behavior: optional Security/Docs link.
- Responsive: horizontal desktop, stacked mobile.
- Accessibility: no icon-only claims.
- TBD: verified wording and compatibility claims.

### 4. Key Benefits

- Components: BenefitCard.
- Content source: localized benefits.
- CTA behavior: none.
- Responsive: 3/2/1 columns.
- Accessibility: card headings.
- TBD: final copy.

### 5. How It Works

- Components: HowItWorksSteps.
- Content source: localized steps.
- CTA behavior: optional Download text link.
- Responsive: horizontal desktop, stacked mobile.
- Accessibility: ordered steps later.
- TBD: exact step labels.

### 6. Feature Highlights

- Components: FeatureHighlight, FeatureCard.
- Content source: confirmed features only.
- CTA behavior: Docs link; Pricing only if confirmed.
- Responsive: stacked on smaller screens.
- Accessibility: visual text alternatives later.
- TBD: final feature list and assets.

### 7. Download CTA Section

- Components: SecondaryCTASection, Button, Trust note.
- Content source: localized CTA copy.
- CTA behavior: same active/Coming Soon rules as Download page.
- Responsive: centered all sizes.
- Accessibility: explicit CTA label.
- TBD: real vs placeholder download state.

### 8. FAQ Preview

- Components: FAQPreview / FAQItem.
- Content source: localized FAQ preview.
- CTA behavior: Docs/Quickstart link.
- Responsive: stacked.
- Accessibility: disclosure semantics if accordion.
- TBD: final FAQ copy.

### 9. Footer

- Components: Footer, LanguageSwitcher.
- Content source: link groups and verified legal/company text only.
- CTA behavior: optional low-emphasis Download link.
- Responsive: stacked on mobile.
- Accessibility: grouped link headings.
- TBD: final legal/company wording.

## 11. Download Page Implementation Plan

### 1. Navbar

- Components: SiteShell, Navbar.
- Content source: shared nav.
- CTA behavior: current page / Download route.
- Responsive: same as Home.
- TBD: exact routes.

### 2. Download Hero

- Components: DownloadHero, Button, DownloadStateNotice.
- Content source: localized Download copy.
- CTA behavior: active real download only if target exists; otherwise Coming Soon disabled CTA.
- Real download state: active CTA.
- Coming Soon state: disabled CTA + explanation.
- Responsive: copy first on mobile.
- Accessibility: CTA state clarity.
- TBD: real download target.

### 3. Windows Primary Platform Card

- Components: PlatformCard.
- Content source: platform data only if confirmed.
- CTA behavior: active only with real link; otherwise Coming Soon.
- Real download state: active card CTA.
- Coming Soon state: disabled card CTA.
- Responsive: card near top, stacks on mobile.
- Accessibility: recommended/disabled text labels.
- TBD: Windows support confirmation and compatibility metadata.

Fallback:

- If Windows support remains unconfirmed at implementation time, do not render a Windows-specific active or recommended card.
- Use a generic Coming Soon / availability placeholder instead, unless Windows support is explicitly confirmed.

### 4. Coming Soon / Unavailable State

- Components: DownloadStateNotice, disabled CTA.
- Content source: localized placeholder copy.
- CTA behavior: no real download.
- Responsive: near primary CTA.
- Accessibility: disabled semantics and explanation.
- TBD: exact placeholder wording.

### 5. Trust and Safety Notes

- Components: TrustStrip / Trust note.
- Content source: verified wording only.
- CTA behavior: optional support/security link.
- Responsive: compact cards.
- Accessibility: no icon-only claims.
- TBD: approved trust/privacy/security copy.

### 6. Compatibility / System Requirements

- Components: RequirementsList.
- Content source: confirmed compatibility only.
- CTA behavior: none.
- Responsive: cards or label/value rows.
- Accessibility: label/value pairs.
- TBD: final compatibility details.

### 7. Installation Steps

- Components: InstallationSteps.
- Content source: localized install steps.
- CTA behavior: optional Quickstart link.
- Responsive: stacked on mobile.
- Accessibility: ordered steps later.
- TBD: final step copy.

### 8. Troubleshooting / FAQ

- Components: FAQItem / Disclosure.
- Content source: localized troubleshooting FAQ.
- CTA behavior: support/docs link.
- Responsive: stacked.
- Accessibility: disclosure semantics.
- TBD: final FAQ copy.

### 9. Secondary CTA Area

- Components: SecondaryCTASection.
- Content source: localized CTA copy.
- CTA behavior: mirrors primary active/Coming Soon state.
- Responsive: centered.
- Accessibility: avoid duplicate unclear labels.
- TBD: download state.

### 10. Footer

- Components: Footer.
- Content source: shared footer content.
- CTA behavior: optional low-emphasis Download link.
- Responsive: stacked mobile.
- TBD: final legal/company text.

## 12. Download State Implementation Rules

Conceptual state:

- `realDownloadAvailable`: true only when a real download target is confirmed.
- `downloadUrl`: TBD; never invent.
- `platformConfirmed`: true only when platform support is confirmed.
- Metadata fields: show only if real.
- Coming Soon fallback: default safe fallback if no real target exists.

Allowed states:

1. Active real download.
2. Disabled Coming Soon.

No other state should behave like a download unless confirmed.

## 13. Platform Display Implementation Rules

- Show Windows card only if Windows support is confirmed.
- Hide unconfirmed platforms.
- No platform auto-detection.
- No fake metadata.
- Compatibility fields remain TBD unless confirmed.
- If Windows support remains unconfirmed at implementation time, do not render a Windows-specific active or recommended card.
- Use a generic Coming Soon / availability placeholder instead, unless Windows support is explicitly confirmed.

## 14. Accessibility Plan

- Semantic landmarks: header, nav, main, sections, footer.
- Heading hierarchy: one H1 per page, logical H2/H3s.
- Keyboard navigation: all links/buttons reachable.
- Focus states: visible.
- Language switcher labels: text labels, no flags only.
- Disabled CTA explanation: visible text.
- FAQ disclosure behavior: semantic disclosure later.
- Reduced motion: no required motion.
- Contrast checks: especially near-black text on `#00E5CC`.
- Touch targets: mobile-friendly.

## 15. Responsive QA Plan

- Desktop: full nav, split hero, card grids.
- Tablet: reduced columns, nav collapse if needed.
- Mobile: single column, Download CTA early, no sticky CTA.
- Bilingual wrapping: test English + Traditional Chinese.
- Navbar collapse: test long labels.
- CTA visibility: always obvious.
- Card stacking: no fixed-height text clipping.

## 16. Content and Data Plan

- Draft copy source: current docs and blueprints.
- Translation source: Traditional Chinese copy to be reviewed.
- No fake metadata.
- No fake legal/privacy/security claims.
- No fake publisher claims.
- No Pricing unless confirmed.
- Real download link remains TBD unless provided.

## 17. Anti-Legacy Safeguards

Files/components/styles to avoid:

- Any old project UI/CSS/components if introduced later.
- Any legacy layout, panel, spacing, color palette, or interaction pattern unless explicitly approved.

Safeguards:

- Build new components according to `DESIGN.md`.
- Do not copy reference brand identity.
- Use Vercel/Linear/Resend/Mintlify/Raycast only as conceptual influence.

## 18. Testing / QA Checklist

- Routes work once route strategy is implemented.
- Language switching works once routing is implemented.
- Responsive layout works on desktop/tablet/mobile.
- CTA state behavior is honest.
- Coming Soon CTA has no fake download behavior.
- Accessibility basics pass.
- Contrast checks pass.
- No fake metadata appears.
- No console/runtime issues.
- No backend added.
- No analytics added.
- No package/framework/build config changes without approval.

## 19. Implementation Sequence

Proposed order, after approval:

0. Confirm framework/app structure decision.
1. Initialize frontend app only if explicitly approved.
2. Create route/content scaffolding.
3. Create shared layout/navigation/footer.
4. Create design primitives.
5. Implement Home sections.
6. Implement Download sections.
7. Add localization switching.
8. Add responsive/accessibility pass.
9. QA and cleanup.

No implementation should begin yet.

## 20. Remaining Blockers / TBD

- Framework / app structure decision.
- Package initialization approval if needed.
- Exact locale route segments.
- Root redirect/canonical behavior.
- Final content copy.
- Final Traditional Chinese copy.
- Real download URL.
- Windows support confirmation.
- Compatibility details.
- Release metadata.
- Final nav links.
- Pricing decision.
- Analytics decision.
- Legal/privacy/security claims if any.

## 21. Approval Gate Before UI Implementation

UI implementation should not begin until:

- implementation plan is reviewed,
- framework / app structure approved,
- package initialization approved if needed,
- exact route strategy or implementation-safe route placeholder approved,
- default Download state approved,
- Windows card vs generic Coming Soon fallback approved,
- content placeholders are approved,
- anti-legacy approach is accepted.
