# Site Structure

Source scope: this document was originally based on the 12 files in `source-content`, then updated with `c:\Temp\founder-responses.md` and `docs/backend-integration-answers.md`.

Backend dependency labels:

- None: static content page, no obvious backend need.
- Possible: could use dynamic data or backend support later, but source does not make it mandatory.
- Required: source clearly indicates login, submitted data, payment, booking, dashboard, account, database, or API.
- Needs confirmation: information is insufficient or source files conflict.

## Confirmed Planning Baseline

- M1 should ship a credible public website and direct Windows download.
- M1 primary CTA is `Download for Windows`.
- M1 should not require signup before download.
- M1 secondary CTAs are `View pricing`, `Contact sales`, and optional newsletter/notify.
- M1 locale scope is English + Traditional Chinese as formal MVP scope.
- M1 includes a Download page and primary Download CTA, but the frontend should plan this as static content with a placeholder or external download link for now.
- `dl.easecity.hk`, `latest.json`, artifact hosting, version metadata, and release file handling are backend/ops launch-readiness items. They are not UI style or wireframe blockers.
- M2 adds desktop-led trial activation, email OTP, license JWT, Stripe Checkout, Customer Portal, and account dashboard basics.
- M3 adds browser viewer, live dashboard device list, share-link workflows, and `ec-share://` planning.
- Canonical product page is `/products/ec-share`.
- Optional redirect: `ecshare.easecity.hk` -> `/products/ec-share`.
- M1 docs should live at `/docs` or `/docs/ec-share`; `docs.easecity.hk` is Phase 2.
- `account.easecity.hk` is desired architecture, but current old backend serves dashboard under `/dashboard` and does not require account subdomain for the first release.
- `admin.easecity.hk` is future/separate staff admin architecture; current old backend serves staff admin under `/admin`.
- M1 can be static except optional contact/newsletter integrations.
- Blog, press/media kit, customer logos, testimonials, product overview, full security whitepaper, dashboard previews, Staff Admin, Org Admin, browser viewer, live device list, share token APIs, and full Enterprise SSO/RBAC/audit are not M1 requirements.

## 1. Recommended Pages

| Page | Purpose | Main User Task | Content Needed | Primary CTA | Secondary CTA | Source Content | Backend Dependency | Backend Notes |
|---|---|---|---|---|---|---|---|---|
| Home | Introduce EC-Share first, with EaseCity as company support | Understand product and download/evaluate | Hero, company/product framing, feature highlights, trust basics, download CTA | Download for Windows | View pricing | `WEBSITE_CONTENT.md`, `BRAND.md`, `founder-responses.md` | None / Possible | Static M1. Trial/signup CTA waits for M2 or appears secondary when ready. |
| EC-Share Product Page | Deep-dive product pitch | Understand features and differentiation | Product hero, how it works, features, compatibility, performance-safe claims, FAQ | Download for Windows | View pricing | `WEBSITE_CONTENT.md`, `BRAND.md`, `SUBSCRIPTION_TIERS.md`, `founder-responses.md` | None / Possible | Canonical path `/products/ec-share`. Product content static first; screenshots must use sanitized demo data. |
| Pricing | Explain tiers and support evaluation | Compare Trial, Pro, Business, Enterprise | Tier cards, annual totals with monthly equivalent, feature comparison table, FAQ | View/download path for M1; Subscribe when M2 ready | Contact sales | `SUBSCRIPTION_TIERS.md`, `WEBSITE_CONTENT.md`, `founder-responses.md` | Possible / Required | M1 display can be static. M2 Stripe Checkout requires confirmed Stripe Dashboard metadata/Tax/Portal/E2E. USD only for M1. |
| Download | Provide installer and install confidence | Download Windows app without signup gate | Download button, requirements, vendor notice, trust/security notes, placeholder/external link area | Download for Windows | Quickstart docs | `WEBSITE_CONTENT.md`, `PRODUCT_ROADMAP.md`, `founder-responses.md`, `backend-integration-answers.md` | None for UI / Launch-only ops | MVP page. Frontend plans static content and placeholder/external link. `dl.easecity.hk`, `latest.json`, artifact hosting, version metadata, and release file handling are backend/ops launch-readiness items, not UI wireframe blockers. |
| Docs | Help users activate and troubleshoot | Install, connect first device, use sharing | Quickstart, Android setup, multi-device setup, sharing, troubleshooting, FAQ | Download | Contact support | `WEBSITE_CONTENT.md` | None / Possible | Static docs acceptable; search/CMS/community PR flow may add backend later. |
| Blog | SEO and launch education | Discover product through technical content | Launch posts, technical learnings, use cases | Product page | Docs | `WEBSITE_CONTENT.md`, `PRODUCT_ROADMAP.md`, `founder-responses.md` | Possible | Phase 2 / can delay until M3. Do not put in main nav without real posts. |
| About | Build company trust | Understand EaseCity | Company overview and mission; founder bio/photo optional Phase 2 | Contact | View product | `WEBSITE_CONTENT.md`, `BRAND.md`, `founder-responses.md` | None / Possible | Mostly static. Jobs and press/media kit are Phase 2. |
| Contact | Route support, sales, privacy, security | Contact right channel | Support email, enterprise email, hello email, privacy/security aliases; no office address until confirmed | Mailto support/sales | Support docs | `WEBSITE_CONTENT.md`, `WEB_TEAM_TASKS.md`, `founder-responses.md`, `backend-integration-answers.md` | None / Possible | M1 mailto is acceptable. Old backend also has `POST /api/contact` with Postgres + optional Resend email. |
| Privacy | Legal compliance | Review data policy | Data controller, collected data, never-collected data, third parties, GDPR rights, cookies, jurisdiction | Contact privacy | Terms | `WEBSITE_CONTENT.md`, `API_CONTRACT.md` | None | Static once legally approved. Needs English + Traditional Chinese content planning for M1 unless founder confirms otherwise. |
| Terms | Legal compliance | Review service terms | Acceptable use, subscription/refund, IP ownership, warranty, liability, jurisdiction | Contact | Privacy | `WEBSITE_CONTENT.md`, `SUBSCRIPTION_TIERS.md` | None | Static once legally approved. Needs English + Traditional Chinese content planning for M1 unless founder confirms otherwise. |
| Security | Enterprise reassurance | Assess trust/security posture | Practical security statements, no screen-content storage, privacy/legal links, disclosure contact | Contact security / Enterprise sales | Privacy | `WEBSITE_CONTENT.md`, `SHARE_ARCHITECTURE.md`, `founder-responses.md` | None / Possible | Mostly static. Avoid SOC2 language on public M1 pages unless an actual program/timeline exists. |
| Login | Authenticate users | Sign in with email OTP / web auth | Email form, OTP verification, web login/register when needed | Continue | Download | `WEBSITE_CONTENT.md`, `API_CONTRACT.md`, `COMPANY_ARCHITECTURE.md`, `backend-integration-answers.md` | Required for M2 | Web NextAuth exists; native email OTP exists. Not needed for M1 direct download. |
| Signup | Create account / activate trial later | M2 desktop-led OTP activation | Trial explanation, email OTP, desktop device fingerprint requirement | Start trial in desktop | Download | `WEBSITE_CONTENT.md`, `SUBSCRIPTION_TIERS.md`, `API_CONTRACT.md`, `founder-responses.md`, `backend-integration-answers.md` | Required for M2 | Web-only pre-install trial is not supported by current backend semantics without new handoff behavior. |
| Account Dashboard | Self-service account home | Manage subscription/devices/basic account state | Email, current tier/trial, subscription status, billing portal link, activated devices, logout | Manage billing | Download | `DASHBOARDS_SPEC.md`, `API_CONTRACT.md`, `backend-integration-answers.md` | Required for M2 | Current backend has `/dashboard`; `GET /api/v1/account/me` returns account/subscription/trial/devices. |
| EC-Share Account Devices | Manage activated machines | Rename/revoke devices, view quota | Fingerprint/nickname/last seen, seat quota | Rename/Revoke | Download app | `DASHBOARDS_SPEC.md`, `API_CONTRACT.md`, `backend-integration-answers.md` | Required for M2 account | Implemented by account API for activated machines, not live Android device rows. |
| Account Shares | Manage active shares | Revoke/view share links | Active links, viewer counts, history | Revoke share | Docs | `DASHBOARDS_SPEC.md`, `SHARE_ARCHITECTURE.md`, `backend-integration-answers.md` | Required for M3 | Share APIs/browser viewer are planned/docs-only; hide for M1/M2 unless implemented. |
| Customer Org Admin | Manage team org | Members, seats, devices, audit, policies | Org home, members, seats, devices, shares, audit, billing, policies | Invite member / Manage seats | Audit log | `DASHBOARDS_SPEC.md`, `COMPANY_ARCHITECTURE.md`, `backend-integration-answers.md` | Needs confirmation / Later | Org membership table exists, but org admin APIs/full enforcement are not implemented. |
| Staff Admin | Internal EaseCity operations | Support users and operate business | KPIs, users, subscriptions, trials, support tools, health, audit | Internal actions | N/A | `DASHBOARDS_SPEC.md`, `WEB_TEAM_TASKS.md`, `backend-integration-answers.md` | Possible / Required if included | Current backend has `/admin` with `ADMIN` / `SUPER_ADMIN`; do not include in M1 marketing UI. |
| Browser Viewer / Share Page | Let external viewer see device in browser | Open shared device link | Token validation, video viewer, role indicator, expiry state | View device | Install app | `SHARE_ARCHITECTURE.md`, `DASHBOARDS_SPEC.md`, `founder-responses.md` | Required for M3 | Hide in M1/M2. M3 requires signaling, WebRTC, JWT share tokens. |
| Press / Media Kit | Provide media assets | Get logos/screenshots/boilerplate | Press kit, screenshots, spokesperson email | Contact press | Download assets | `WEBSITE_CONTENT.md`, `COMPANY_ARCHITECTURE.md`, `founder-responses.md` | Phase 2 | Not M1 scope. Omit unless real assets are ready. |
| Products Overview | Future umbrella product listing | Understand EaseCity product suite | Product grid with EC-Share now, future products later | View EC-Share | Contact | `COMPANY_ARCHITECTURE.md`, `founder-responses.md` | Phase 2 | Do not build as a major M1 page while EC-Share is the only product. |

Recommended launch interpretation:

- Public M1 marketing should start with Home, EC-Share, Pricing, Download, Docs/Quickstart, FAQ/Troubleshooting, Security, Privacy, Terms, Contact.
- M1 MVP content should be planned in English and Traditional Chinese.
- Authenticated dashboard pages are required for the full paid product, but can be planned separately from initial static marketing.
- Blog is Phase 2 / can wait until M3.
- Staff Admin is internal, not part of public navigation.
- Products Overview and Press are possible but should not create fake breadth before product #2 or real assets exist.

## 2. Homepage Structure

| Section | Purpose | Suggested Content | User Must Understand | Source Copy / Basis | Priority | Backend Data |
|---|---|---|---|---|---|---|
| Hero | Immediate comprehension and conversion | Approved headline, approved subheadline direction, product screenshot, download CTA | EC-Share mirrors Android devices for teams from one Windows app | `BRAND.md`, `WEBSITE_CONTENT.md`, `founder-responses.md` | Must-have | None |
| Company/Product Context | Explain EaseCity umbrella without diluting EC-Share | "EaseCity builds B2B developer tools; EC-Share is the flagship" | EaseCity is parent, EC-Share is product #1 | `BRAND.md`, `COMPANY_ARCHITECTURE.md` | Must-have | None |
| Problem | State target user pain | Multi-device Android workflows are hard to monitor, operate, and share with teams | This is for dev/QA/support teams, not consumers | `BRAND.md`, `PRODUCT_ROADMAP.md` | Should-have | None |
| Solution | Connect problem to product | Grid, focus, share, low-latency native path, future browser fallback | EC-Share gives team-native Android mirroring | `BRAND.md`, `SHARE_ARCHITECTURE.md` | Must-have | Possible |
| Key Features | Show value quickly | Multi-device grid, LAN mirroring, invite share, codec support, screenshots/recording, team controls | Which capabilities matter | `SUBSCRIPTION_TIERS.md`, `WEBSITE_CONTENT.md` | Must-have | Possible |
| How It Works | Reduce uncertainty | Connect Android device, see grid, share/open link or peer connection | Basic flow from install to sharing | `WEBSITE_CONTENT.md`, `SHARE_ARCHITECTURE.md` | Should-have | Possible |
| Pricing Preview | Qualify buyers | Pro-first, Business secondary, Enterprise contact sales; USD only | Paid model and upgrade path | `SUBSCRIPTION_TIERS.md`, `founder-responses.md` | Should-have | None for static; Required for live checkout |
| Trust / Security | Reassure technical and enterprise visitors | No screen-content storage, TLS/encryption basics, privacy/legal links, support/security contact | It is serious about security but not overclaiming | `WEBSITE_CONTENT.md`, `SHARE_ARCHITECTURE.md`, `founder-responses.md` | Should-have | None / Possible |
| Docs / Support Path | Help evaluators continue | Quickstart, troubleshooting, contact support | They can get started without sales | `WEBSITE_CONTENT.md` | Nice-to-have | None |
| Testimonials / Logos | Social proof | Real customer logos/quotes only after permission | Proof exists only when real | `WEBSITE_CONTENT.md` | Optional | Possible |
| Blog / Learn | SEO and education | Launch topics, technical posts | Product has technical credibility | `WEBSITE_CONTENT.md`, `founder-responses.md` | Optional / Phase 2 | Possible |
| Final CTA | Conversion close | Download for Windows / View pricing | Clear M1 next action | `WEBSITE_CONTENT.md`, `founder-responses.md` | Must-have | None for UI; launch-only download target |
| Footer | Legal and navigation | Legal entity, nav, contact emails, privacy/terms/security, language access if confirmed | Company is legitimate and reachable | `WEB_TEAM_TASKS.md`, `WEBSITE_CONTENT.md` | Must-have | None |

Homepage content weighting from source:

- At launch: approximately 60% EC-Share product and 40% corporate EaseCity trust.
- After product #2 ships: rebalance toward company-level positioning.

## 3. Navigation Structure

### Header Navigation

Recommended public header:

| Item | Destination | Rationale | Backend Dependency | Notes |
|---|---|---|---|---|
| EC-Share | `/products/ec-share` | Product is flagship | None / Possible | Canonical path confirmed. |
| Pricing | Pricing page | Major decision point | Required for live checkout CTAs | Static comparison can exist before checkout. |
| Docs | Docs page | Reduces activation friction | None / Possible | Static docs acceptable. |
| Blog | Blog | Optional SEO path | Possible | Footer-only/hidden until real posts exist. |
| About | About page | Company trust | None | Optional in compact header, useful in footer. |
| Contact | Contact page | Sales/support routing | None / Possible | M1 mailto is acceptable; contact form can use existing `POST /api/contact` or wait for Phase 2. |
| Login | Account login / current backend dashboard | Account access | Required for M2 | Do not expose prominently until backend/account flow is ready. |
| Download | Download page | Core activation path | None for UI / Launch-only ops | MVP page. Use static/placeholder/external link planning first. |
| Download for Windows | Download page | M1 primary CTA | None for UI / Launch-only ops | Header button for M1. Link target can be placeholder/external until launch-readiness is confirmed. |

Header items to avoid for launch:

- Do not show empty future products.
- Do not expose Staff Admin publicly.
- Do not overemphasize dashboard pages before auth/backend exists.

### Footer Navigation

Recommended footer groups:

| Group | Links | Source |
|---|---|---|
| Product | EC-Share, Pricing, Download, Docs, Security | `WEBSITE_CONTENT.md` |
| Company | About, Contact, Blog, Press/Media Kit if available | `WEBSITE_CONTENT.md`, `COMPANY_ARCHITECTURE.md` |
| Legal | Privacy, Terms, Security, Responsible Disclosure email | `WEBSITE_CONTENT.md`, `WEB_TEAM_TASKS.md` |
| Account | Login, Account, Billing if authenticated routing exists | `DASHBOARDS_SPEC.md` |
| Contact | `support@easecity.hk`, `enterprise@easecity.hk`, `hello@easecity.hk`, `privacy@easecity.hk`, `security@easecity.hk` | `WEBSITE_CONTENT.md`, `WEB_TEAM_TASKS.md` |

Footer bilingual note:

- M1 needs English + Traditional Chinese content planning.
- Legal/footer links should be available in both languages if those pages are included in M1.
- Exact language switcher placement and locale routing remain Needs confirmation.

### Important Links / CTA Buttons

| Context | Primary CTA | Secondary CTA | Source |
|---|---|---|---|
| Home | Download for Windows | View pricing | `WEBSITE_CONTENT.md`, `founder-responses.md` |
| Product | Download for Windows | Pricing | `WEBSITE_CONTENT.md`, `founder-responses.md` |
| Pricing Trial | Download for Windows | See features | `WEBSITE_CONTENT.md`, `SUBSCRIPTION_TIERS.md`, `founder-responses.md` |
| Pricing Pro | M1: Download / M2: Subscribe to Pro | Trial details | `WEBSITE_CONTENT.md`, `founder-responses.md` |
| Pricing Business | M1: View details / M2-M3: Subscribe when ready | Compare tiers | `WEBSITE_CONTENT.md`, `founder-responses.md` |
| Pricing Enterprise | Contact sales | Security page | `WEBSITE_CONTENT.md`, `SUBSCRIPTION_TIERS.md` |
| Download | Download for Windows | Quickstart | `WEBSITE_CONTENT.md` |
| Docs | Download | Contact support | `WEBSITE_CONTENT.md` |
| Security | Contact sales / security | Privacy | `WEBSITE_CONTENT.md` |

Download CTA placement:

- Header: primary `Download for Windows`.
- Home hero: primary `Download for Windows`.
- Home final CTA: `Download for Windows`.
- Product page hero and final CTA: `Download for Windows`.
- Pricing page: M1 should include download-oriented CTA while checkout is not ready.
- Docs/Quickstart: CTA back to Download.
- Security/Contact can include secondary download links only when contextually useful.

### Most Likely Browsing Paths

1. Visitor from SEO/ProductHunt/HN lands on Home, reads hero, checks product features, goes to Pricing or downloads for Windows.
2. Technical buyer lands on EC-Share page, checks compatibility/features, reads Docs, downloads.
3. Team lead compares Pricing and contacts sales or waits for M2/M3 checkout/sharing readiness depending on tier.
4. Enterprise visitor checks Pricing, Security, About, then Contact sales.
5. Existing user goes to Login, Account Dashboard, Billing, Devices, or Shares.

Updated journey assumptions:

- M1 is download-first.
- M2 trial starts after install inside the desktop app through email OTP.
- Website-started trial is Phase 2.
- Header primary CTA should be Download for Windows for M1.
- Product page path is `/products/ec-share`.

## 4. User Journey

### Main Visitor to Trial Journey

1. Entry: user arrives via search, launch post, referral, product comparison, or direct domain.
2. First screen: user must see "Android device mirroring for teams" and a product visual or clear feature summary.
3. Initial proof: user needs to understand grid, sharing, and team relevance.
4. Decision support: user compares tier/pricing and confirms Windows/device compatibility.
5. Conversion moment: Download for Windows in M1.
6. M2 backend point: installed desktop app requests email OTP, sends device fingerprint, starts/resolves trial, receives license JWT.
7. Activation: download/install, connect first Android device, read quickstart if stuck.

Backend-supported actions:

- M2 email OTP signup/verification.
- M2 trial creation from desktop app with device fingerprint.
- M2 license JWT issue/refresh.
- Download telemetry if implemented.

### Pro Purchase Journey

1. User understands daily-use value during or before trial.
2. Pricing page explains Pro price and annual/monthly choice.
3. M1 user can view pricing and download; M2 user can click Subscribe to Pro.
4. Backend/payment point in M2: Stripe Checkout, webhook, subscription row, license refresh to Pro.
5. User manages billing through Account Dashboard / Stripe Customer Portal.

### Business Upgrade Journey

1. User needs to share a device with a colleague/client on another network.
2. Product/pricing explains Business unlocks invite sharing, more devices, seats, role controls, and audit log.
3. User subscribes to Business.
4. Backend point: Stripe subscription, org/team model where applicable, share token creation, signaling/browser/native paths in M3.

### Enterprise Journey

1. Visitor or buyer needs SSO, RBAC, audit retention, on-prem, SLA, or security review.
2. They read Pricing, Security, and possibly Docs.
3. CTA: Contact sales.
4. Backend point: contact form/CRM possible; eventual Enterprise org admin, WorkOS SSO, policy, SIEM, on-prem workflows required.

### Existing User Dashboard Journey

1. User logs in through the current account/dashboard route; `account.easecity.hk` remains desired architecture, while current old backend uses `/dashboard`.
2. Account home shows subscription/trial state and devices.
3. User manages billing through Stripe Portal or devices through account APIs.
4. If Business/Enterprise, shares and org admin become available based on role/tier.
5. Backend point: all account dashboard content is dynamic and authenticated.

### Share Journey

Native peer path:

1. Alice opens EC-Share app and hosts devices.
2. Bob opens app or dashboard "Open in app" later.
3. Host string/deep link launches native connection.
4. Backend needs are none for M0.5 manual host copy; required for M3 JWT/deep link flow.

Browser viewer path:

1. Alice creates share link.
2. Bob opens `share.easecity.hk/v/<token>`.
3. Browser viewer validates token and connects through signaling/WebRTC.
4. Backend required: share token, signaling server, WebRTC/TURN, session logs.

## 5. Information Architecture Notes

### Content to Combine

- Combine EaseCity umbrella explanation with EC-Share hero in a concise way; do not create a separate corporate-heavy homepage at launch.
- Combine trial and Pro messaging where trial is "Pro-level for 14 days".
- Merge repeated pricing details into one canonical pricing table.
- Merge security/privacy claims across Security, Privacy, and FAQ with consistent wording.
- Merge "web team owns backend" details into internal docs only; public pages should not expose implementation ownership.

### Content to Split Into Pages

- Product pitch and feature deep-dive should live on EC-Share page, not overload Home.
- Pricing needs its own page because tier logic is detailed.
- Download needs its own page because requirements, checksum, and version history are practical content.
- Docs need a separate structure for quickstart/troubleshooting.
- Security deserves a separate page for Enterprise reassurance.
- Account, Org Admin, and Staff Admin must remain separate because their audiences and permissions differ.

### Content Suited to Cards

- Feature blocks: grid, focus, share, enterprise, codec, screenshot/record.
- Product showcase card for EC-Share under EaseCity.
- Pricing tier cards.
- Dashboard device rows/cards.
- Org admin role cards.
- Security/trust claims.
- Launch blog topics.

### Content Suited to Comparison Tables

- Trial / Pro / Business / Enterprise tier matrix.
- EC-Share vs Vysor vs scrcpy comparison, once source content is completed.
- Native peer vs browser viewer path.
- Browser/TURN region or infrastructure comparison should be internal unless needed for Enterprise docs.
- EV vs OV code-signing is likely internal, not public marketing.

### Content Suited to Flow Diagrams

- How EC-Share works: connect -> grid -> share.
- Trial/license lifecycle.
- Share session lifecycle.
- Dashboard device open-in-app flow.
- Account -> Organization -> Product subscription hierarchy.

### Content Suited to FAQ

- Pricing objections.
- No free-forever tier.
- Offline usage.
- Trial rules.
- Business seat floor.
- Security/no screen-content storage.
- Windows/macOS/Linux availability.
- Difference from scrcpy/Vysor/cloud farms.
- SSO/on-prem availability.

### Content Suited to Footer

- Legal entity and copyright.
- Privacy, Terms, Security.
- Contact aliases.
- About, Blog, Docs.
- Product and Download links.

### Content Likely Dynamic

- Pricing checkout and currency/tax display.
- Download latest version/checksum is launch/backend/ops readiness, not M1 UI wireframe scope.
- Account subscription/trial/device/share state.
- Org member/seat/policy/audit data.
- Staff admin KPIs and support data.
- Browser viewer share token state.
- Blog/docs if CMS-managed.

### Content to Keep Static Initially

- Brand positioning.
- Marketing overview pages.
- Pricing text before live payment connection, if clearly not interactive.
- Download page content, including placeholder/external download link planning.
- Docs/FAQ.
- Legal pages after review.
- Security page with conservative claims.
- About page.

### Specific IA Decisions Needing Confirmation

- Whether M1 docs use `/docs` or `/docs/ec-share`.
- Primary default language: English or Traditional Chinese.
- Whether language switcher is required in header, footer, mobile nav, or all three.
- i18n routing strategy: `/en`, `/zh-hk`, domain/subdomain, cookie/user preference, or another approach.
- Whether Privacy / Terms / Security must all launch in both English and Traditional Chinese.
- Whether Download CTA links to a single Windows download target or a platform-selection section.
- Final pre-launch Download button destination: placeholder page section, external file link, `dl.easecity.hk`, or another temporary target.
- Final production domain split and whether new UI shares old Next.js session/origin or runs separately.
- Whether `account.easecity.hk` is introduced in the first account release or current `/dashboard` route remains for integration.
- Stripe Dashboard readiness: metadata, Tax, Portal, webhook canonical endpoint, and E2E result.
