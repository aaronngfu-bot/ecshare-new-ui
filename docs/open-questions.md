# Open Questions

This file is reorganized from the previous question bank after incorporating:

- `c:\Temp\founder-responses.md`
- `docs/backend-integration-answers.md`

Use this file as the current decision/unknowns tracker. Older raw questions have been folded into the sections below.

## Answered Questions

### Business / Launch Scope

| Question Area | Answer |
|---|---|
| Primary M1 conversion | `Download for Windows`. |
| M1 secondary conversions | `View pricing`, `Contact sales`, optional newsletter/notify signup. |
| Download gating | Do not block M1 download behind signup. |
| Trial timing | M2 desktop-led trial activation after install through email OTP and device fingerprint. |
| Website-started trial | Phase 2 unless already cleanly implemented and tested. |
| Product/company positioning | Product-first: EC-Share, by EaseCity Technologies Limited. |
| Tier priority | Pro first, Business visible but secondary until M3 sharing is real, Enterprise present for credibility/lead capture. |
| Enterprise pricing | Public message should primarily be `Contact sales`; do not make `$2,499/yr` the main public above-the-fold message. |
| Annual pricing display | Show annual total first, with monthly equivalent as supporting text. |
| Currency | M1 uses USD only. Multi-currency is Phase 2. |
| M1 locale scope | M1 formally supports English + Traditional Chinese as MVP scope. Seven-locale target remains Phase 2/directional. |
| Download page | M1 includes a Download page. |
| Download CTA | M1 includes a primary Download CTA. |
| Download implementation | For now, M1 frontend should plan static content with a placeholder download link or external download link. |
| Download infrastructure | `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, and release file handling are backend/ops launch-readiness items, not UI style or wireframe blockers. |
| Social proof | Do not fabricate customer logos, testimonials, press mentions, Product Hunt/HN badges, or customer proof. |
| Blog | Can be delayed until M3. Do not put in main nav unless real posts exist. |
| Press/media kit | Phase 2. |

### Audience

| Question Area | Answer |
|---|---|
| Primary homepage audience | Android developers, QA engineers, small QA/dev teams, support teams, and team leads. |
| Individual vs team buyer | Optimize first version for individual Pro users while keeping team language present. |
| Enterprise priority | Important later, but not the main launch audience. M1 should show Enterprise exists and provide Contact sales. |
| Geographic posture | Global English-first. Traditional Chinese is high priority, but the site should not feel HK-only. |
| Copy voice | Practitioner language first: "your Android devices", "your test devices", "your team can share access". Avoid overly corporate Enterprise jargon on M1 pages. |
| Main pain points | Multi-device visibility/control, easy Windows install, low-latency native control, team sharing later, security/trust as support content. |
| Trust factors | No screen-content storage, legal entity, transparent pricing, security page, EV code signing when ready, support contact, clear docs/troubleshooting. |
| Competitor context | Visitors may know scrcpy/Vysor, but the site should not require that context. Soft SEO/docs comparison is OK; full comparison page is Phase 2. |
| Share-link viewers | M3 scope. Viewer page should be minimal, fast, permission-clear, and lightly branded. |

### Content

| Question Area | Answer |
|---|---|
| Hero headline | "Android device mirroring for teams." |
| Subheadline direction | "Control multiple Android devices from one Windows app. Built for developers, QA teams, and support workflows." |
| Allowed public slogan directions | "Control every test device from one desktop.", "A faster way to manage Android device workflows.", "Multi-device Android control for modern teams." |
| Vysor line | Keep "Vysor was great for one device. EC-Share is what a team uses." as internal positioning for now. |
| Screenshots | Use sanitized demo data only. No private content, customer data, personal serials, or real customer names. |
| Hero visual | Show multi-device grid and native Windows app feel. Do not depend on GIF/video unless available. |
| Dashboard/browser sharing visuals | Do not show account dashboard as fully live before M2. Do not show browser sharing as shipped before M3. |
| Focus mode | Do not market as live until implemented in the public build. If mentioned early, mark as coming/roadmap. |
| Performance claims | Do not publish hard numbers like `sub-100ms` until benchmark data exists. Use safer language like "low-latency native control". |
| System requirements | Windows 10/11, x64, Android 7.0+ recommended, USB debugging enabled, USB or Wi-Fi ADB connection. Avoid Android 5+ until verified. |
| Vendor binary notice | State that EC-Share includes Android platform tools and uses scrcpy-server; third-party notices are included with the download. |
| Release notes | M1 can use manual website content derived from `CHANGELOG.md`; GitHub releases/CMS can be Phase 2. |
| M1 docs | Quickstart, Install/Uninstall, Enable USB debugging, Connect first Android device, Host vs Connect mode, ADB/device troubleshooting, SmartScreen/signing note, logs/bug report guide, pricing/trial FAQ. |
| Pricing FAQ tone | Use `SUBSCRIPTION_TIERS.md` as source of truth, but rewrite for public tone and avoid internal monetization language. |
| SOC2 | Avoid SOC2 language on public M1 pages unless an actual program/timeline exists. |
| Founder bio/photo, Jobs, comparison table, CMS | Phase 2 / optional. |

### Page Structure

| Question Area | Answer |
|---|---|
| Canonical product URL | `/products/ec-share`. |
| Product subdomain | `ecshare.easecity.hk` can redirect to `/products/ec-share`. |
| Docs location | M1: `/docs` or `/docs/ec-share`. Phase 2: `docs.easecity.hk`. |
| Download page priority | Download is an MVP page and should appear in navigation, homepage CTA strategy, product page CTA strategy, pricing support CTA, docs links, and footer/product links. |
| Account subdomain | `account.easecity.hk` is desired if practical, but current backend uses `/dashboard`; do not expose account links prominently until ready. |
| Admin subdomain | `admin.easecity.hk` is separate staff admin scope, not M1 marketing UI. Current backend uses `/admin`. |
| Products overview | Do not build `/products` as a major M1 page while EC-Share is the only product. |
| Security nav | Footer link at minimum; also link from Pricing/Enterprise. Main nav optional. |
| Blog nav | No main-nav Blog unless real posts exist. |
| M1 minimum pages | Home, EC-Share product page, Pricing, Download, Quickstart docs, FAQ/Troubleshooting, Security, Privacy, Terms, Contact. |
| Homepage section order | Hero, Problem, Product workflow, Features, Use cases, Pricing preview, Security/trust, Download CTA. |
| Pricing preview | Show a short pricing preview on Home, with detailed Pricing page. |
| Enterprise CTA | M1 routes to `enterprise@easecity.hk`. Sales form/CRM is Phase 2. |
| Legal paths | `/privacy`, `/terms`, `/security` at root paths. |
| Dashboard planning | Plan Account home, Billing, Devices now. Shares, Security settings, Org Admin, Staff Admin later. |

### UI Direction

| Question Area | Answer |
|---|---|
| Theme | Light-first hybrid. |
| Accent color | Primary brand/accent color is `#00E5CC`. |
| Wordmark | `EC-Share`. |
| Breadcrumb | `EaseCity > EC-Share` is not required everywhere; use EaseCity mostly in footer, About, Legal, and product-family context. |
| Visual feel | Product-led, technical but approachable, premium Windows desktop tool. |
| Hero style | Split text + product screenshot preferred; screenshot-led is acceptable. |
| Marketing vs desktop look | Public site can be independently polished but should feel related to the desktop app through product clarity, dense/productive layout, and technical trust. |
| Pricing UI | Pricing cards for Pro/Business/Enterprise plus lower feature comparison table. |
| Enterprise/security treatment | Calmer, restrained, no hype. |
| Motion | Subtle fades/state transitions/informational motion only. Avoid bounce, springy motion, distracting loops. |
| Icons/fonts | Lucide icons acceptable for launch. Inter for UI/body. JetBrains Mono for code/technical labels. |
| States | M1 designs only visible page/form states. Future dashboard states can be documented but not overbuilt before backend scope is final. |
| Bilingual layout | English + Traditional Chinese affects text length, CTA wrapping, navigation density, mobile language access, and legal/footer planning. |
| Download UI | Download page should prioritize trust, clarity, platform visibility, requirements, vendor notice, and placeholders for version/release/checksum where appropriate. |
| `#00E5CC` CTA usage | Can be primary Download CTA background with near-black text and contrast checks. |
| Glow/gradient | Subtle only, used to support modernity/focus/CTA hierarchy. |
| Product tone | Consumer-friendly with technical trust. |
| Download page direction | Product landing first, documentation utility second. |

### Backend Integration

| Question Area | Answer |
|---|---|
| Existing backend | New UI should plan to connect to an existing old backend later. |
| Backend reality | Next.js 14 App Router, TypeScript, Prisma/PostgreSQL, NextAuth JWT sessions, EC-Share license JWTs, Stripe Checkout/webhook code, contact form, chat route, admin routes, and implemented `/api/v1/*` desktop APIs. |
| API source of truth | `API_CONTRACT.md` is closest canonical contract, but actual old backend code is final truth where docs and code differ. |
| Active API prefix | `/api/v1/*`. |
| Web auth | NextAuth credentials with optional Google OAuth when env is configured. |
| Native auth | Email OTP request/verify plus password register/login; device fingerprint required for native trial/license. |
| 2FA / SSO | 2FA not implemented. WorkOS/SSO is M4/planned. |
| Current account/admin routes | `/dashboard` and `/admin` in old backend. |
| M1 static marketing | Marketing pages can be fully static before auth/payment is finished. |
| Contact | `POST /api/contact` exists, but M1 mailto links are acceptable. |
| Checkout implementation | Current backend uses server actions, not route-based `/checkout/*`. |
| Email provider | Resend. |
| JWT revocation / rate limiting | Upstash Redis when configured, local/dev fallback otherwise. |
| Hosting | Current web/backend target is Vercel. |
| Database | PostgreSQL through Prisma; exact provider needs ops confirmation if not fixed. |
| Download manifest | Existing backend can expose manifest discovery, but M1 frontend should not integrate `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, or release file handling now. Treat those as launch/backend/ops readiness. |
| Website-only trial | Not supported by current backend semantics without new behavior or handoff token. |
| M3/future backend | Live device list, host heartbeat, share token creation, browser viewer, org admin APIs, WorkOS/SSO, SIEM export, and on-prem admin setup are planned/docs-only. |

## Still Open Questions

### Production / Ops

1. What are the final production base URLs and domain split for `easecity.hk`, `api.easecity.hk`, `account.easecity.hk`, `dl.easecity.hk`, and any redirects?
2. If the new UI is separate from the old Next.js app, what is the CORS/session/cookie strategy?
3. Should first account integration use desired `account.easecity.hk` or current old-backend `/dashboard`?
4. Which Postgres provider is final if ops has not fixed it already?
5. Does production domain strategy affect locale routing?

### Stripe / Billing

1. What is the Stripe account/KYC status?
2. Are test/live Stripe keys available?
3. What are the final Stripe Price IDs?
4. Is Stripe Customer Portal configured?
5. Is Stripe Tax enabled/configured?
6. Which webhook endpoint is canonical in production: `/webhooks/stripe` or `/api/payment/webhook`?
7. Has the full checkout -> webhook -> subscription row -> license refresh E2E test passed?
8. Have refund, cancellation, and `past_due` states been validated?

### Security / License

1. What is the production JWT key rotation policy?
2. What is the public key + `kid=2026a` handoff flow to the desktop team?
3. Which EV code-signing vendor/channel is final, if this affects public installer trust copy?

### Content / Legal / Localization

1. What exact office address should appear on Contact/legal pages, or should M1 keep company + Hong Kong SAR only?
2. Is final Privacy/Terms copy ready and approved?
3. What is the primary default language: English or Traditional Chinese?
4. Is a language switcher required for M1?
5. What is the i18n routing strategy: `/en` and `/zh-hk`, browser locale detection, root default + localized path, or another approach?
6. Do Privacy / Terms / Security need full English + Traditional Chinese content at M1?
7. Are final product screenshots ready, and have they been sanitized?
8. Are any benchmark-backed performance claims available?
9. Is analytics/telemetry provider and consent-banner approach decided?

### Download

1. Which platform(s) should the M1 Download page show? Windows only, or Windows primary with other platforms marked unavailable/coming later?
2. Should the primary Download CTA link to a single Windows download target or a platform-selection section?
3. What should the Download button link to before launch artifact readiness: placeholder, external file link, disabled state, waitlist, or another target?
4. Should the Download page display a version number at M1?
5. Should the Download page display release notes at M1?
6. Should the Download page display checksum/security note at M1?
7. Should `latest.json` remain only a future backend/ops dependency until launch readiness?
8. Before launch, what are the final `dl.easecity.hk`, artifact hosting, `latest.json`, SHA256 checksum, artifact path, alpha/stable channel naming, and release notes path?

### Optional M1 / Phase 2 Forms

1. Should M1 include newsletter/macOS/Linux notify signup?
2. If yes, should it use a new DB table, Resend/a provider list, or a simple backend route?
3. Should Contact remain mailto-only in M1 or use `POST /api/contact`?

## Decisions Made

### Business Decisions

- M1 is download-first.
- M1 includes English + Traditional Chinese as MVP scope.
- M1 includes a Download page and primary Download CTA.
- M1 Download implementation remains static/placeholder/external-link based for now.
- M2 is trial/license/Stripe-first.
- M3 is browser sharing/live dashboard/share workflow.
- Pro is first paid priority.
- Business is visible but secondary until M3.
- Enterprise is lead-capture/trust, not above-the-fold dominant.
- M1 uses USD only.
- No fake social proof.

### Audience Decisions

- Primary audience is developers, QA engineers, small QA/dev teams, support teams, and team leads.
- First website optimizes for individual Pro users.
- Use practitioner language, not heavy Enterprise jargon.
- Global English-first, not HK-only.

### Content Decisions

- Approved hero headline and subheadline direction are set.
- Use sanitized product screenshots.
- Avoid unproven hard performance claims.
- Avoid SOC2 claims on M1 public pages.
- M1 docs scope is defined.
- Public pricing FAQ must be rewritten from internal source tone.

### Page Structure Decisions

- Product page canonical URL is `/products/ec-share`.
- M1 minimum page set is defined.
- Download page is an MVP page.
- Download CTA belongs in header, Home hero/final CTA, Product page, Pricing support CTA, Docs/Quickstart, and footer/product links.
- Blog, Press, Products Overview, customer proof, and dashboard previews are Phase 2.
- Security is footer/Enterprise-linked at minimum.
- M1 Enterprise CTA is `enterprise@easecity.hk`.
- Legal pages live at root.

### UI Direction Decisions

- Primary brand/accent color `#00E5CC`.
- Light/dark/hybrid style remains Needs confirmation.
- `EC-Share` wordmark.
- Split text + product screenshot hero.
- Hybrid pricing cards + comparison table.
- Calm security/Enterprise treatment.
- English + Traditional Chinese layout requirements must be considered in wireframes.
- Download page needs trust/clarity around platform, requirements, placeholder/external link behavior, and future version/security metadata.

### Backend Integration Decisions

- Plan for old backend integration later.
- Respect current old backend route reality: `/api/v1/*`, `/dashboard`, `/admin`, NextAuth sessions, server-action checkout.
- M1 marketing can be static.
- Download infrastructure is launch/backend/ops readiness; do not integrate `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, or release file handling during UI planning.
- M2 account dashboard basics: email, tier/trial/subscription status, billing portal link, activated devices, logout.
- Live device list, share routes, browser viewer, org admin, SSO, SIEM, on-prem admin setup are future/planned.

## Needs Confirmation Later

These should not block M1 unless explicitly promoted:

- Website-started trial before desktop install.
- Full multi-currency pricing display.
- Remaining 5 non-MVP locales beyond English + Traditional Chinese.
- Newsletter/macOS/Linux notify flow.
- Blog/CMS system.
- Press/media kit.
- Customer logos/testimonials.
- Product Hunt/HN badges.
- Full EC-Share vs Vysor vs scrcpy comparison page.
- Founder bio/photo and Jobs links.
- Dashboard previews in marketing pages.
- `account.easecity.hk` migration timing if current `/dashboard` remains first integration route.
- `admin.easecity.hk` separation if current `/admin` remains first staff route.
- M3 share endpoint naming and payloads.
- `ec-share://` production deep-link implementation.
- Browser viewer and `Open in browser`.
- Live host heartbeat and live device list.
- Org Admin APIs and org-role enforcement.
- WorkOS/SSO.
- SIEM export and audit-retention policy.
- On-prem admin/setup UI.

## Blocker Classification

### Blocks MVP Scope

- None from the two new decisions. English + Traditional Chinese and Download page/CTA are now inside MVP scope.

### Blocks UI Wireframe

- Primary default language: English or Traditional Chinese.
- Whether a language switcher is needed and where it appears, especially in mobile navigation.
- i18n routing strategy if it changes navigation or URL structure.
- Whether Download CTA points to a single Windows action or a platform-selection section.

### Blocks Implementation

- i18n routing implementation strategy.
- Final bilingual content files/copy for English + Traditional Chinese.
- Final temporary Download CTA target: placeholder, external link, disabled state, or another agreed target.

### Blocks Launch Only

- `dl.easecity.hk` readiness.
- `latest.json`.
- Artifact hosting and release file handling.
- Version metadata and checksum values.
- Final release notes path/content.
- Final Privacy / Terms approval and bilingual legal content.
- Production domain/locale routing interaction.

### Can Proceed With Default Assumption

- UI style/wireframe can proceed assuming English + Traditional Chinese are required.
- UI style/wireframe can proceed assuming Windows is the primary download platform.
- UI style/wireframe can proceed assuming Download page uses static content and a placeholder/external link area.
- UI style/wireframe can reserve optional spaces for version, release notes, checksum, and security notes without requiring live data.
- UI style/wireframe can mark all unconfirmed routing/link targets as Needs confirmation.

## Next Step Recommendation

Yes, the project can proceed to `docs/mvp-scope.md`.

Recommended assumptions for `docs/mvp-scope.md`:

- M1 MVP includes English + Traditional Chinese.
- M1 MVP includes Home, `/products/ec-share`, Pricing, Download, Docs/Quickstart, FAQ/Troubleshooting, Security, Privacy, Terms, Contact.
- M1 primary CTA is Download for Windows.
- Download page is static-content-first and uses a placeholder or external download link until launch readiness is confirmed.
- Do not integrate `dl.easecity.hk`, `latest.json`, artifact hosting, version metadata, or release file handling in MVP UI planning.
- Windows is the primary platform unless founder confirms additional platform presentation.
- Locale routing, default language, language switcher placement, Download CTA final target, and bilingual legal copy are Needs confirmation.
