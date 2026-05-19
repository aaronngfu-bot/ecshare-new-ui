# Framework / App Foundation Proposal

## 1. Purpose

This is a proposal only. It does not initialize an app, install packages, create routes, create components, write styles, or modify any app/config/package files.

## 2. Current Workspace State

- No `package.json` found.
- No frontend framework files found.
- No `app/`, `pages/`, `src/`, `components/`, or `styles/` directories found.
- Framework/app foundation is not initialized.

## 3. Requirements From Approved Docs

- M1 Home and Download pages.
- Localized routes.
- Route-based language switcher.
- English default and Traditional Chinese support.
- Static/marketing landing page needs.
- Coming Soon download state if no real download exists.
- No backend required by default.
- No analytics for M1.
- No Notify Me.
- No fake metadata.
- Anti-legacy visual implementation.
- M2 account, trial, checkout, dashboard, payment, and authenticated surfaces are future extensibility considerations only and are not approved M1 scope.

## 4. Candidate Options

### 1. Next.js App Router

- Fit for localized routes: strong. App Router can model `[locale]/` and `[locale]/download` cleanly.
- Fit for static marketing pages: strong, especially if pages are mostly static.
- Fit for bilingual content: strong with locale route segments and content dictionaries.
- Deployment/build implications: works well on Vercel; static export may be possible depending on features used.
- Complexity: medium. More framework concepts than a plain React SPA.
- Risks: can introduce server/runtime assumptions if not kept static; easy to overbuild.
- Backend/server assumptions: optional, but must be avoided for M1 unless explicitly approved.
- Suitability for M1: high.

### 2. Vite + React

- Fit for localized routes: medium. Requires React Router or another routing solution.
- Fit for static marketing pages: strong for simple static SPA.
- Fit for bilingual content: medium. Locale routes and SEO need more manual handling.
- Deployment/build implications: simple static build and deploy.
- Complexity: low to medium.
- Risks: route-based i18n, metadata, and SEO need more manual setup.
- Backend/server assumptions: none by default.
- Suitability for M1: medium-high if SEO/localized routing is not complex.

### 3. Astro

- Fit for localized routes: strong for static localized content.
- Fit for static marketing pages: very strong.
- Fit for bilingual content: strong for content-first pages.
- Deployment/build implications: excellent for static output.
- Complexity: low to medium, but team familiarity may vary.
- Risks: interactive React-style components need islands; future app/dashboard expansion may require extra decisions.
- Backend/server assumptions: none by default.
- Suitability for M1: high for static marketing, lower if future React app integration is prioritized.

## 5. Recommendation

Approved framework direction: Next.js App Router.

Why it best fits:

- Localized route model maps naturally to `[locale]/` and `[locale]/download`.
- Home and Download can be implemented as static marketing pages.
- Route-based language switcher is straightforward.
- Future extensibility is stronger if later M2 account, trial, checkout, dashboard, payment, or authenticated surfaces are approved.
- It can remain static-first for M1 and avoid backend assumptions.
- It fits the approved design implementation needs while leaving room for later product growth.

Important constraint:

- Next.js should not be initialized until explicitly approved by the human reviewer.
- M2 account, trial, checkout, dashboard, payment, and authenticated surfaces remain future-only and are not approved M1 scope.

## 6. Proposed Initial App Structure

Intended structure only. Do not create files yet.

```text
app/
  layout.tsx
  [locale]/
    layout.tsx
    page.tsx
    download/
      page.tsx

content/
  en/
    home.ts
    download.ts
  zh-hk/
    home.ts
    download.ts

components/
  layout/
  navigation/
  sections/
  ui/

styles/
  globals.css
  tokens.css
```

Exact names remain TBD until app initialization is approved.

Localized shell note:

- `app/[locale]/layout.tsx` is intended to host the localized Navbar / Footer / LanguageSwitcher shell later.
- Do not implement the UI yet.

## 7. Package / Dependency Proposal

Proposed dependencies only. Do not install packages yet.

Required if Next.js is approved:

- `next`
- `react`
- `react-dom`
- `typescript`

Approved styling direction:

- Tailwind CSS with CSS custom properties for key design tokens.

Optional dependencies:

- `lucide-react` for icons, if icon usage is approved.
- A class utility such as `clsx`, if needed.

Optional dependency constraint:

- Optional dependencies such as `lucide-react` and `clsx` are not approved for installation yet unless required by the initialization step and explicitly reported.

Dependencies not needed for M1:

- Analytics packages.
- Backend/database clients.
- Authentication packages.
- Form/email providers.
- Payment/Stripe packages.
- Download/update pipeline packages.

## 8. Routing Proposal

Proposed conceptual route structure:

```text
/en
/en/download
/zh-hk
/zh-hk/download
```

Default English route behavior:

- `/en` is the approved planning route segment for English.
- Root `/` behavior remains TBD. Do not implement root redirect, direct English root rendering, language selector, middleware, or canonical behavior until explicitly approved.

Traditional Chinese route behavior:

- `/zh-hk` and `/zh-hk/download` are the approved planning route segments for Traditional Chinese.

Unsupported locale behavior:

- Unsupported locale behavior should be not-found, not silent fallback to English.

Route-based language switcher behavior:

- Switching language should navigate to the equivalent route in the target locale.
- No automatic redirect unless later approved.

Do not implement routes yet.

## 9. Localization Proposal

Content storage approach:

- Store page content separately by locale.
- Keep English as source language.
- Store Traditional Chinese content in parallel files.

Locale dictionary approach:

- Use simple per-locale content dictionaries/modules for M1.
- Avoid introducing a complex i18n framework unless needed.

Language labels:

- English
- 繁體中文

Fallback behavior:

- Missing localized content must not silently ship mixed-language production pages.
- If a localized string is missing, the implementation plan must define an explicit safe behavior before launch.

Bilingual QA notes:

- Test navigation label length.
- Test CTA wrapping.
- Test card height.
- Test mobile menu.
- Test footer/legal links.

No automatic redirect unless approved.

## 10. Styling Proposal

Approved direction for this project:

- Tailwind CSS with CSS custom properties for key design tokens.

Design token approach:

- Define conceptual tokens for background, text, muted text, borders, card surfaces, focus, disabled, and primary accent.
- Primary accent: `#00E5CC`.
- CTA text on `#00E5CC`: near-black / dark text after contrast verification.
- Disabled/focus states must include text/semantic indicators, not color only.

Responsive strategy:

- Mobile-first or responsive utility approach.
- Stack cards before shrinking text.
- Preserve bilingual wrapping.

Accessibility/contrast checks:

- Verify contrast for all CTA states.
- Verify focus visibility.
- Avoid white text on `#00E5CC` unless contrast is verified.

Do not write styling yet.

## 11. Build / Deployment Notes

If Next.js is approved:

- Expected dev command: TBD, likely package-manager-specific `dev`.
- Expected build command: TBD, likely package-manager-specific `build`.
- Static export possibility: possible if M1 stays static; needs confirmation after framework setup.
- Deployment assumptions: Vercel is a likely fit for Next.js, but deployment target remains TBD.
- Unknowns: package manager, deployment target, static export requirement, root redirect behavior.

## 12. Risks / Tradeoffs

- Framework complexity: Next.js App Router is more complex than Vite or Astro.
- Localized routing complexity: route-based i18n needs clear route/canonical decisions.
- Static export concerns: some Next.js features may affect static export viability.
- Future download pipeline uncertainty: download links, metadata, and pipeline must remain decoupled from M1 UI until confirmed.
- Content approval dependency: English and Traditional Chinese content must be reviewed before launch.

## 13. Decisions Needed Before Initialization

Human decisions required:

- Approved package manager.
- Approved root redirect/canonical behavior.
- Approved initial dependencies.
- Approved app initialization command.
- Approved deployment target, if relevant.
- Approval to install optional dependencies, if any.

## 14. Non-Goals

- No UI implementation.
- No backend.
- No analytics.
- No Notify Me.
- No download pipeline.
- No fake download metadata.
- No Pricing page unless confirmed.
