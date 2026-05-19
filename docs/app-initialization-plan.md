# App Initialization Plan

## 1. Purpose

This is a plan only. It does not initialize the app, install packages, create `package.json`, create config files, create routes, create components, or write styles.

## 2. Approved Foundation Decisions

- Framework: Next.js App Router.
- Package manager: npm, unless an existing project constraint is found before initialization.
- Styling direction: Tailwind CSS with CSS custom properties.
- Locale route direction:
  - `/en`
  - `/en/download`
  - `/zh-hk`
  - `/zh-hk/download`
- Unsupported locale behavior: not-found.
- Root `/` behavior: TBD and must not be implemented yet.
- M1 static-first.
- No backend.
- No analytics.
- No fake download metadata.
- No Notify Me.
- No Pricing page unless confirmed.

## 3. Proposed Initialization Command

Proposed command:

```bash
npx create-next-app@latest . --ts --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm
```

Command notes:

- `create-next-app` creates an App Router project when `--app` is used.
- It will likely create a default `app/page.tsx` sample page by default.
- Default sample UI files must be removed or replaced with approved placeholder-only route scaffold.
- Root `/` should be left unimplemented until root behavior is approved.
- `src/` will not be used because `--no-src-dir` is specified.
- TypeScript will be enabled via `--ts`.
- Tailwind will be enabled via `--tailwind`.
- ESLint will be enabled via `--eslint`.
- Turbopack will not be explicitly enabled. Do not pass a Turbopack flag unless separately approved.

Do not run this command yet.

## 4. Expected Files To Be Created

Expected generated files/directories from initialization may include:

- `package.json`
- `package-lock.json`
- `next.config.*`
- `tsconfig.json`
- ESLint config file, exact filename TBD by `create-next-app` version.
- PostCSS config file, exact filename TBD by `create-next-app` version.
- `app/layout.tsx`
- `app/page.tsx` default sample page, to be removed or avoided until root `/` behavior is approved.
- `app/globals.css` or equivalent global styles file.
- `public/`

Expected planned route/content scaffold after initialization approval:

- `app/[locale]/layout.tsx`
- `app/[locale]/page.tsx`
- `app/[locale]/download/page.tsx`
- `content/en/home.ts`
- `content/en/download.ts`
- `content/zh-hk/home.ts`
- `content/zh-hk/download.ts`
- Optional locale helper file, exact path TBD.

No files should be created until initialization is explicitly approved.

## 5. Files To Remove Or Avoid

- Remove or avoid default sample UI.
- Remove or avoid `app/page.tsx` until root `/` behavior is approved.
- Avoid middleware until root/canonical behavior is approved.
- Avoid final UI components.
- Avoid fake download metadata.
- Avoid analytics.
- Avoid backend/auth/payment packages.
- Avoid final routes beyond the approved placeholder scaffold.
- Avoid final styles beyond baseline scaffold.

## 6. Initial Route Scaffold Proposal

Placeholder-only routing:

- `/en` placeholder page.
- `/en/download` placeholder page.
- `/zh-hk` placeholder page.
- `/zh-hk/download` placeholder page.
- `app/[locale]/layout.tsx` as localized shell placeholder only.
- Unsupported locales should call not-found behavior.
- Root `/` should remain TBD and should not render a final page or redirect yet.

No routes should be implemented until initialization and scaffold are approved.

## 7. Initial Content Scaffold Proposal

Minimal placeholder dictionaries may be created after initialization approval:

- English home content placeholder.
- English download content placeholder.
- Traditional Chinese home content placeholder.
- Traditional Chinese download content placeholder.

Rules:

- Placeholder content must be obviously temporary.
- Placeholder content must not be treated as final marketing copy.
- No fake download links.
- No fake version numbers, file sizes, release dates, checksums, publisher claims, privacy claims, or security claims.
- Missing localized content must not silently ship mixed-language production pages.

## 8. Initial Styling Scaffold Proposal

Baseline styling setup only:

- Global styles file.
- CSS custom properties for key design tokens.
- Tailwind setup.
- Primary accent token for `#00E5CC`.
- Neutral background/text/border placeholders.
- Disabled/focus state placeholders.

Rules:

- No final visual implementation yet.
- No section-level UI yet.
- No final component styling yet.
- No final typography scale yet.

## 9. Dependencies

Expected dependencies if Next.js is approved:

- `next`
- `react`
- `react-dom`

Expected dev dependencies:

- `typescript`
- Tailwind-related packages only if required by the chosen Tailwind setup.
- ESLint-related packages only if explicitly part of the initialization command.

Do not include unless explicitly needed:

- `lucide-react`
- `clsx`
- analytics packages
- auth packages
- database clients
- Stripe/payment packages
- form/email providers
- download/update pipeline packages

Do not install packages yet.

## 10. Validation Plan

After initialization, safe validation commands may include:

- install completion check via npm output.
- lint, if configured.
- typecheck, if configured.
- build, if feasible.

Do not start UI implementation after validation.

## 11. Known Risks

- `create-next-app` default files may need cleanup.
- Root `/` behavior remains undecided.
- Static export remains TBD.
- Deployment target remains TBD.
- Content is not final.
- UI is not implemented yet.
- `create-next-app` generated file names may vary by version.

## 12. Human Approval Required

Initialization remains blocked until human approval for:

- exact command.
- package manager.
- dependencies.
- expected files.
- root `/` handling.
- route scaffold.
- styling scaffold.
- app initialization command.
- package/config creation.

No initialization should occur before approval.
