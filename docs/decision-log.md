# Decision Log

This log records confirmed planning decisions for the new EC-Share UI project. It consolidates decisions from `source-content`, `c:\Temp\founder-responses.md`, and `docs/backend-integration-answers.md`.

Status labels:

- Confirmed: use as current planning baseline.
- Phase 2: do not treat as M1 scope unless promoted later.
- Future / M3+ / M4+: plan-aware, but not M1 implementation scope.
- Needs confirmation: still open; do not build against it as final.

## Business Decisions

| ID | Decision | Status | Notes |
|---|---|---|---|
| BIZ-01 | M1 primary conversion is `Download for Windows`. | Confirmed | Direct public download is the core launch conversion. |
| BIZ-02 | M1 secondary conversions are `View pricing`, `Contact sales`, and optional newsletter/notify signup. | Confirmed | Newsletter/notify still needs provider decision if included. |
| BIZ-03 | Do not gate M1 download behind signup. | Confirmed | Download-first launch. |
| BIZ-04 | M2 primary conversion is desktop-led 14-day trial activation through email OTP and license activation. | Confirmed | Requires desktop device fingerprint. |
| BIZ-05 | Website-started trial is Phase 2 unless already cleanly implemented and tested. | Confirmed / Phase 2 | Current backend semantics do not support full web-only pre-install trial without new behavior. |
| BIZ-06 | Launch positioning is product-first: EC-Share, by EaseCity Technologies Limited. | Confirmed | EaseCity supports footer/legal/company context. |
| BIZ-07 | Pro is the first paid launch priority. | Confirmed | Optimize first public site for individual Pro users. |
| BIZ-08 | Business is visible but secondary until M3 sharing/live dashboard/browser viewer workflows are real. | Confirmed | Avoid overselling future sharing flows in M1. |
| BIZ-09 | Enterprise is present for credibility and lead capture, but does not dominate above the fold. | Confirmed | Use `Contact sales`. |
| BIZ-10 | Public Enterprise pricing should primarily say `Contact sales`. | Confirmed | Do not lead with `$2,499/yr` above the fold. |
| BIZ-11 | Annual pricing shows annual total first, monthly equivalent as supporting text. | Confirmed | Example: `$190/yr`, small text `$15.83/mo billed annually`. |
| BIZ-12 | M1 pricing currency is USD only. | Confirmed | Multi-currency is Phase 2. |
| BIZ-13 | Do not fabricate customer proof. | Confirmed | Omit logos/testimonials/press badges until real. |
| BIZ-14 | Blog and press/media kit are not M1 blockers. | Confirmed / Phase 2 | Blog can wait until M3. |
| BIZ-15 | M1 supports English + Traditional Chinese. | Confirmed | Formal MVP scope requirement. |
| BIZ-16 | M1 includes a Download page and primary Download CTA. | Confirmed | Download is part of MVP scope. |
| BIZ-17 | M1 Download implementation remains static/placeholder/external-link based for now. | Confirmed | Do not integrate artifact infrastructure during UI planning. |

## Audience Decisions

| ID | Decision | Status | Notes |
|---|---|---|---|
| AUD-01 | Primary homepage audience is Android developers, QA engineers, small QA/dev teams, support teams, and team leads. | Confirmed | Practitioner-first copy. |
| AUD-02 | First website optimizes for individual Pro users while retaining team language. | Confirmed | Avoid Enterprise-only feel. |
| AUD-03 | Enterprise buyers matter later but are not the main launch audience. | Confirmed | M1: show Enterprise exists, provide Contact sales, keep Security credible. |
| AUD-04 | Launch posture is global English-first, not HK-only. | Confirmed | Traditional Chinese remains high priority. |
| AUD-05 | Use practitioner language before corporate language. | Confirmed | Prefer "your Android devices" over heavy Enterprise jargon. |
| AUD-06 | Lead pain points are multi-device visibility/control, easy Windows install, low-latency native control, later team sharing, and trust. | Confirmed | Security supports conversion but is not hero-first. |
| AUD-07 | Visitors may know scrcpy/Vysor, but site should not require that context. | Confirmed | Full comparison is Phase 2. |
| AUD-08 | External share-link viewer page should be minimal and permission-clear. | Future / M3 | Not M1 scope. |

## Content Decisions

| ID | Decision | Status | Notes |
|---|---|---|---|
| CON-01 | Hero headline: "Android device mirroring for teams." | Confirmed | Primary public headline. |
| CON-02 | Subheadline direction: "Control multiple Android devices from one Windows app. Built for developers, QA teams, and support workflows." | Confirmed | Can be polished, but content direction is approved. |
| CON-03 | Allowed public slogan directions include "Control every test device from one desktop.", "A faster way to manage Android device workflows.", and "Multi-device Android control for modern teams." | Confirmed | Avoid unsupported superlatives. |
| CON-04 | Keep "Vysor was great for one device. EC-Share is what a team uses." internal for now. | Confirmed | Public wording should be softer. |
| CON-05 | Screenshots must use sanitized demo data only. | Confirmed | No private phone screens, serials, customer names, or personal content. |
| CON-06 | Hero should show multi-device grid and native Windows app feel. | Confirmed | Do not depend on GIF/video unless available. |
| CON-07 | Do not show account dashboard as fully live before M2 is connected. | Confirmed | Mark previews if used later. |
| CON-08 | Do not show browser sharing as shipped before M3. | Confirmed | Hide/avoid `Open in browser` until WebRTC/browser viewer ships. |
| CON-09 | Do not market focus mode as live until implemented in public build. | Confirmed | If mentioned early, mark as roadmap/coming next. |
| CON-10 | Do not publish hard latency claims until benchmark data exists. | Confirmed | Use "low-latency native control" style copy. |
| CON-11 | Public system requirements: Windows 10/11, x64, Android 7.0+ recommended, USB debugging enabled, USB or Wi-Fi ADB connection. | Confirmed | Avoid Android 5+ until verified. |
| CON-12 | Download vendor notice should mention Android platform tools, scrcpy-server, and included third-party notices. | Confirmed | Keep concise on Download page. |
| CON-13 | M1 release notes can be manual website content derived from `CHANGELOG.md`. | Confirmed | GitHub releases/CMS is Phase 2. |
| CON-14 | M1 docs scope is Quickstart, Install/Uninstall, USB debugging, first device, Host vs Connect, troubleshooting, SmartScreen/signing note, logs/bug report, pricing/trial FAQ. | Confirmed | Core launch support content. |
| CON-15 | Avoid SOC2 language on public M1 pages unless there is an actual program/timeline. | Confirmed | Use practical security claims only. |
| CON-16 | M1 content must be planned in English and Traditional Chinese. | Confirmed | Applies to MVP pages and core CTAs. |
| CON-17 | Download page content should support static planning for platform, requirements, trust/security note, and placeholder/external link behavior. | Confirmed | Version/release/checksum areas may be reserved but not live-data dependent. |

## Page Structure Decisions

| ID | Decision | Status | Notes |
|---|---|---|---|
| PAGE-01 | Canonical EC-Share product page is `/products/ec-share`. | Confirmed | `ecshare.easecity.hk` can redirect there. |
| PAGE-02 | M1 docs live at `/docs` or `/docs/ec-share`. | Confirmed with open choice | `docs.easecity.hk` is Phase 2. |
| PAGE-03 | M1 minimum page set: Home, Product, Pricing, Download, Quickstart docs, FAQ/Troubleshooting, Security, Privacy, Terms, Contact. | Confirmed | This is the launch planning baseline. |
| PAGE-04 | Homepage order: Hero, Problem, Product workflow, Features, Use cases, Pricing preview, Security/trust, Download CTA. | Confirmed | Product-first. |
| PAGE-05 | Show short pricing preview on Home; keep full Pricing page. | Confirmed | Helps decision without overloading Home. |
| PAGE-06 | Blog should not be in main nav unless real posts exist. | Confirmed | Footer-only/hidden route is acceptable. |
| PAGE-07 | Security should appear in footer at minimum and link from Pricing/Enterprise. | Confirmed | Main nav optional. |
| PAGE-08 | M1 Enterprise CTA routes to `enterprise@easecity.hk`. | Confirmed | Sales form/CRM is Phase 2. |
| PAGE-09 | Legal pages live at root paths `/privacy`, `/terms`, `/security`. | Confirmed | Shared across products. |
| PAGE-10 | Do not build `/products` as a major page at M1 while EC-Share is the only product. | Confirmed | Product overview is Phase 2. |
| PAGE-11 | Do not expose account links prominently until account backend is ready. | Confirmed | M2/dashboard readiness needed. |
| PAGE-12 | Dashboard planning now covers Account home, Billing, Devices. | Confirmed | Shares, Security settings, Org Admin, Staff Admin later. |
| PAGE-13 | Download page is an MVP page. | Confirmed | Must be included in M1 sitemap/navigation planning. |
| PAGE-14 | Download CTA appears in header, Home, Product, Pricing support context, Docs/Quickstart, and footer/product links. | Confirmed | Exact CTA wording per locale still needs content pass. |
| PAGE-15 | English + Traditional Chinese routing/content planning is required for M1. | Confirmed | Exact routing strategy is Needs confirmation. |
| PAGE-16 | Legal/footer links should be planned for bilingual presentation. | Confirmed | Final bilingual legal copy remains launch-readiness. |
| PAGE-17 | M1 uses a localized route model conceptually. | Confirmed | Use `[locale]/` and `[locale]/download` as placeholders until exact route names are finalized. |
| PAGE-18 | M1 language switcher is route-based and appears in navbar, mobile menu, and footer backup. | Confirmed | Exact implementation behavior comes later. |
| PAGE-19 | Default language is English. | Confirmed | Traditional Chinese remains required for M1. |

## UI Direction Decisions

| ID | Decision | Status | Notes |
|---|---|---|---|
| UI-01 | Theme direction is light-first hybrid. | Confirmed | Most content sections are light/neutral; dark surfaces are selective. |
| UI-02 | Primary brand/accent color is `#00E5CC`. | Confirmed | Use as the main visual anchor for reference selection and later style direction. |
| UI-03 | Wordmark is `EC-Share`. | Confirmed | Do not use `EC Share`, `ECShare`, or `EC·Share`. |
| UI-04 | `EaseCity > EC-Share` breadcrumb is not required everywhere. | Confirmed | Use EaseCity in footer, About, Legal, product family context. |
| UI-05 | Visual feel is product-led, technical but approachable, premium Windows desktop tool. | Confirmed | Avoid corporate stock-SaaS and cartoonish motion. |
| UI-06 | Hero is split text + product screenshot, or screenshot-led. | Confirmed | Do not depend on GIF/video unless available. |
| UI-07 | Public site may have independent marketing polish but should feel related to the desktop app. | Confirmed | Product clarity, dense/productive layout, technical trust. |
| UI-08 | Pricing UI uses cards plus a lower feature comparison table. | Confirmed | Pro/Business/Enterprise cards. |
| UI-09 | Enterprise/security pages use calmer, restrained visual treatment. | Confirmed | Avoid hype. |
| UI-10 | Motion should be subtle and informational only. | Confirmed | Avoid bounce, spring, distracting loops. |
| UI-11 | Lucide icons, Inter, and JetBrains Mono are acceptable launch defaults. | Confirmed | Custom icon system can be Phase 2. |
| UI-12 | Do not show dashboard previews as fully available before backend exists. | Confirmed | Mark previews if used. |
| UI-13 | English + Traditional Chinese layout requirements must be considered in wireframes. | Confirmed | Watch text expansion, CTA wrapping, nav density, and legal/footer layout. |
| UI-14 | Mobile navigation must reserve a language access pattern if language switcher is confirmed. | Needs confirmation detail | Language switcher need and placement remain open. |
| UI-15 | Download page UI should emphasize trust, clarity, platform visibility, requirements, and non-misleading CTA behavior. | Confirmed | Version/release/checksum can be reserved as static placeholders. |
| UI-16 | `#00E5CC` may be primary Download CTA background with near-black text and contrast checks. | Confirmed | Do not use white text unless contrast is verified. |
| UI-17 | Subtle glow/gradient is allowed only when it supports modernity, focus, or CTA hierarchy. | Confirmed | Avoid neon, gaming, crypto, and decorative effects. |
| UI-18 | Product tone is consumer-friendly with technical trust. | Confirmed | Main pages should not feel like developer-only documentation. |
| UI-19 | Download page direction is product landing first, documentation utility second. | Confirmed | Technical details go below the main CTA area. |

## Backend Integration Decisions

| ID | Decision | Status | Notes |
|---|---|---|---|
| BE-01 | New UI should plan to connect to existing old backend later. | Confirmed | Do not read old project in this phase. |
| BE-02 | Current backend reality is Next.js 14 App Router, TypeScript, Prisma/PostgreSQL, NextAuth, EC-Share license JWTs, Stripe code, contact form, admin routes, and `/api/v1/*`. | Confirmed | From `docs/backend-integration-answers.md`. |
| BE-03 | `API_CONTRACT.md` is closest canonical contract, but actual backend code wins where docs differ. | Confirmed | Use for future integration planning. |
| BE-04 | Active desktop/native API prefix is `/api/v1/*`. | Confirmed | Older roadmap endpoint names are superseded unless code/founder reconfirms. |
| BE-05 | Web auth uses NextAuth; native auth uses email OTP/password with device fingerprint for license/trial. | Confirmed | Google OAuth exists for web when env configured; native Google OAuth deferred. |
| BE-06 | 2FA is not implemented; WorkOS/SSO is M4/planned. | Confirmed | Do not design as M1/M2 live. |
| BE-07 | Current old backend routes are `/dashboard` and `/admin`; `account.easecity.hk` / `admin.easecity.hk` are desired architecture. | Confirmed | Domain/session strategy remains open. |
| BE-08 | M1 marketing pages can be static. | Confirmed | Optional contact/newsletter forms are the only possible M1 dynamic extras. |
| BE-09 | Contact route exists as `POST /api/contact`, but M1 mailto is acceptable. | Confirmed | No HubSpot/Plain/Crisp implemented. |
| BE-10 | Checkout is server-action based, not route-based `/checkout/*`. | Confirmed | Stripe ops status still open. |
| BE-11 | Email provider is Resend. | Confirmed | Production env must configure it. |
| BE-12 | JWT revocation and rate limiting use Upstash Redis when configured. | Confirmed | Local/dev fallback exists. |
| BE-13 | Expected current deployment target is Vercel. | Confirmed | Future share infra may use Fly.io/DO separately. |
| BE-14 | Download manifest discovery exists at `GET /api/v1/download/latest-manifest`; artifact manifest is on `dl.easecity.hk`. | Confirmed | Exact hosting still open. |
| BE-15 | Web-only pre-install trial is not currently supported without new backend behavior/handoff token. | Confirmed | M2 desktop-led trial is baseline. |
| BE-16 | Do not integrate `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, or release file handling during M1 UI planning. | Confirmed | These are backend/ops launch-readiness items. |
| BE-17 | Download infrastructure does not block UI style or wireframe. | Confirmed | Use static/placeholder/external link planning. |
| BE-18 | M1 has no backend planned by default. | Confirmed | Backend/API work only if explicitly required later. |
| BE-19 | Analytics is not decided or implemented during visual spec phase. | Confirmed | No event names or tracking behavior in visual spec. |

## MVP / Phase 2 Decisions

| ID | Decision | Status | Notes |
|---|---|---|---|
| MVP-01 | M1 scope is static marketing + download-first pages. | Confirmed | Home, Product, Pricing, Download, Docs/FAQ, Security, Privacy, Terms, Contact. |
| MVP-02 | M2 scope is auth/trial/license/Stripe/account basics. | Confirmed | Email OTP, license refresh, checkout, Customer Portal, account dashboard basics. |
| MVP-03 | M3 scope is share/browser/live-device workflows. | Confirmed | Browser viewer, live device list, share token workflows, `ec-share://`. |
| MVP-04 | Blog, press/media kit, product overview, full security whitepaper, dashboard previews, customer proof, full CMS are Phase 2. | Confirmed | Do not block M1. |
| MVP-05 | Org Admin, Staff Admin redesign, WorkOS/SSO, SIEM export, on-prem admin setup are later. | Confirmed | Some staff admin exists in old backend but not M1 marketing UI. |
| MVP-06 | Multi-currency and localized checkout display are Phase 2. | Confirmed | M1 USD only. |
| MVP-07 | English + Traditional Chinese are MVP locale scope. | Confirmed | Remaining locales are Phase 2/directional. |
| MVP-08 | Download page and Download CTA are MVP scope, but live artifact infrastructure is not UI scope. | Confirmed | Infrastructure blocks launch readiness, not wireframe/style. |
| MVP-09 | Download target behavior uses real links only if confirmed; otherwise honest Coming Soon placeholder. | Confirmed | Placeholder CTA must not behave like a real download. |
| MVP-10 | Notify Me is deferred from M1. | Confirmed | Avoids form/backend/privacy scope. |
| MVP-11 | Sticky mobile CTA is omitted in first final visual mockups. | Confirmed | Revisit only after behavior is confirmed. |
| MVP-12 | Release metadata is omitted unless real data exists. | Confirmed | Do not invent version, file size, release date, or checksum. |
