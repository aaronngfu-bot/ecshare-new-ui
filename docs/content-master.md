# Content Master

Source scope: this document was originally based on the 12 files in `source-content`, then updated with the explicit answer files `c:\Temp\founder-responses.md` and `docs/backend-integration-answers.md`.

Source files read:

- `API_CONTRACT.md`
- `BRAND.md`
- `CHANGELOG.md`
- `COMPANY_ARCHITECTURE.md`
- `DASHBOARDS_SPEC.md`
- `PRODUCT_ROADMAP.md`
- `PROGRESS.md`
- `SHARE_ARCHITECTURE.md`
- `SUBSCRIPTION_TIERS.md`
- `WEB_TEAM_TASKS.md`
- `WEBSITE_CONTENT.md`
- `_WEBTEAM_README.md`

Additional answer files:

- `c:\Temp\founder-responses.md`
- `docs/backend-integration-answers.md`

## Decision Baseline From Answer Files

Current launch baseline:

- M1 focuses on a credible public website and direct Windows download.
- M2 connects account, email OTP, trial, license, Stripe Checkout, and Customer Portal flows.
- M3 covers browser sharing, live dashboard device lists, share-link workflows, and `ec-share://` open-in-app planning.
- Primary M1 conversion is `Download for Windows`.
- Secondary M1 conversions are `View pricing`, `Contact sales`, and optional newsletter/notify signup.
- M1 download must not be blocked behind signup.
- Trial activation should be desktop-led in M2 through email OTP and device fingerprint.
- Website-started trial is Phase 2 unless a clean flow is already implemented and tested.
- Public launch positioning is product-first: EC-Share, by EaseCity Technologies Limited.
- Primary launch audience is Android developers, QA engineers, small QA/dev teams, support teams, and team leads.
- Optimize the first public website for individual Pro users while keeping team language present.
- Business should be visible but secondary until M3 sharing workflows are real enough to sell confidently.
- Enterprise should provide credibility and lead capture without dominating the first screen.
- M1 can be static except optional contact/newsletter form integrations.
- M1 supports English + Traditional Chinese as formal MVP scope.
- M1 includes a Download page and primary Download CTA.
- Download implementation remains static/placeholder/external-link based for now.
- `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, and release file handling are backend/ops launch-readiness items, not UI style or wireframe blockers.
- Do not assume browser viewer, live device list, org admin, WorkOS/SSO, SIEM export, on-prem admin setup, multi-currency, CMS, or website-started trial as M1 requirements.

## 1. Project Overview

The website is the public and account-facing web presence for EaseCity and its first product, EC-Share. EaseCity is the umbrella company brand; EC-Share is product #1 under that umbrella.

EC-Share is positioned as a modern Android device mirroring and sharing product for developer, QA, and support teams. It combines multi-device Android mirroring, team-oriented sharing, subscription licensing, account management, and future Enterprise controls.

Primary website purposes:

- Explain EaseCity as a B2B developer-tools company and EC-Share as the launch flagship.
- Convert M1 visitors into direct Windows downloads, then support M2 trial/license/subscription conversion.
- Provide product education, pricing clarity, download access, docs, trust/security information, and legal pages.
- Support future account, billing, organization, device, share, and admin workflows.

Problems the website needs to solve:

- Visitors need to quickly understand what EC-Share does: Android device mirroring for teams.
- Dev/QA/support users need to know how EC-Share differs from scrcpy, Vysor, cloud device farms, QA automation tools, and remote IT tools.
- Buyers need confidence around pricing, security, billing, OS/device support, and team features.
- Future customers need self-service access to downloads, account management, billing, device management, and support.

Desired user actions:

- Download the Windows app, especially for M1.
- Start a 14-day EC-Share trial after installing the desktop app in M2.
- Compare pricing tiers and subscribe through Stripe Checkout once M2 billing is connected.
- Contact sales for Enterprise.
- Read docs or troubleshooting content.
- Log in to manage account, subscription, devices, shares, or organization settings.

Main value proposition:

> Android device mirroring for teams.

Expanded value proposition:

> EC-Share helps developer, QA, and support teams see and operate multiple Android devices in real time, share device access with teammates or clients, and pass team/security requirements as they grow.

## 2. Target Audience

| Audience | Priority | Needs | Pain Points | Source |
|---|---:|---|---|---|
| Android developers | Primary | Real-time device viewing/control, low latency, keyboard/mouse workflows, codec compatibility | scrcpy is powerful but not packaged as a polished team product; Vysor may feel single-device oriented | `BRAND.md`, `PRODUCT_ROADMAP.md`, `SUBSCRIPTION_TIERS.md` |
| QA teams | Primary | Multi-device grid, device status, screenshots/recording, auditability, reliable sharing | Hard to monitor many devices and share context with teammates or external clients | `BRAND.md`, `PRODUCT_ROADMAP.md`, `DASHBOARDS_SPEC.md` |
| Support teams | Primary | See/operate Android devices, share demos or troubleshooting sessions, use simple flows | Remote phone troubleshooting can be fragmented across screen recordings or ad hoc tools | `BRAND.md`, `SUBSCRIPTION_TIERS.md` |
| Small teams / team leads | Secondary | Pricing clarity, seat model, team sharing, billing management | Need professional features without Enterprise procurement | `SUBSCRIPTION_TIERS.md`, `DASHBOARDS_SPEC.md` |
| Enterprise IT/security buyers | Secondary | SSO, RBAC, audit logs, on-prem, SOC2 direction, security page | Purchase blocked by compliance, SSO, and data-handling concerns | `SUBSCRIPTION_TIERS.md`, `DASHBOARDS_SPEC.md`, `WEBSITE_CONTENT.md` |
| EaseCity staff | Internal | Staff admin for users, subscriptions, support tools, metrics, audits | Need secure internal operations without mixing user/org permissions | `DASHBOARDS_SPEC.md`, `WEB_TEAM_TASKS.md` |
| Web/backend team | Implementation audience | API contract, Stripe setup, dashboard specs, DNS/subdomain map | Needs clean separation from desktop client work | `_WEBTEAM_README.md`, `WEB_TEAM_TASKS.md`, `API_CONTRACT.md` |

Users entering the website need to understand quickly:

- EC-Share mirrors Android devices for teams.
- It supports multi-device workflows.
- It is a professional paid tool, not a free hobby wrapper.
- Windows is the initial download target.
- Trial is 14 days, email required, no credit card required.
- Pro/Business/Enterprise differ mainly by team sharing, seats, security, and compliance.

## 3. Brand / Tone / Personality

Brand hierarchy:

- EaseCity: corporate umbrella brand.
- EC-Share: first commercial product.
- `EaseCity > EC-Share` can appear where product-family context helps, but it is not required on every user-facing surface.

Brand personality:

- Professional developer-tool company.
- Confident, concrete, practical, and respectful of technical users' time.
- Modern and team-native, with a premium but not flashy feel.
- Security-aware and enterprise-capable without sounding like legacy enterprise software.

Tone rules from source:

- Confident without boasting.
- Concrete over abstract.
- Show, do not over-explain.
- Keep above-the-fold content concise.

Should feel:

- Trustworthy.
- Fast.
- Precise.
- Modern.
- Built for teams.
- Practical for real Android workflows.

Should not feel:

- Consumer game streaming.
- Remote IT desktop support.
- QA automation framework.
- Cloud device farm.
- Generic ADB wrapper.
- Overly playful or vague.

Content directions to avoid:

- Do not borrow language from Steam Link, AnyDesk, TeamViewer, Maestro, Appium, BrowserStack, Sauce Labs, or generic scrcpy GUI categories.
- Do not claim SOC2 before it is achieved.
- Do not overstate Enterprise capabilities before M4.
- Do not present unconfirmed backend/dashboard flows as already shipped.

## 4. Key Messages

Core messages:

- Android device mirroring for teams.
- EC-Share is a modern Android mirroring platform for developer, QA, and support teams.
- Built for workflows where one device is no longer enough.
- Mirror, grid, and share Android devices with team workflows in mind.
- Team sharing and Enterprise readiness are the upgrade path beyond individual mirroring.

Supporting messages:

- Watch up to 15 devices at once on Business; unlimited on Enterprise.
- Share a device with a teammate or client through native peer connection or future browser viewer.
- Use LAN mirroring in all tiers.
- Business adds cross-network invite sharing, team seats, role controls, and 30-day audit logs.
- Enterprise adds SSO, RBAC, on-prem, unlimited audit retention, SIEM export, and security review support.
- Email-only 14-day trial lowers friction in the M2 desktop-led activation flow.
- Stripe Checkout and Customer Portal handle billing.
- EaseCity does not store device screen content according to the security/privacy notes.

Reusable short statements from source:

- "Android device mirroring for teams."
- "Control multiple Android devices from one Windows app."
- "Control every test device from one desktop."
- "A faster way to manage Android device workflows."
- "Multi-device Android control for modern teams."

## 5. Products / Services / Features

| Product / Service / Feature | Purpose | User Value | How to Explain | Homepage Priority | Best Location | Source |
|---|---|---|---|---|---|---|
| EC-Share product | Flagship product | Android mirroring and sharing for teams | Main product card and product page | Must-have | Home, EC-Share page | `BRAND.md`, `WEBSITE_CONTENT.md` |
| Multi-device grid | Core product capability | Monitor multiple devices at once | Show as grid workflow, not as abstract feature | Must-have | Home, EC-Share page | `BRAND.md`, `SUBSCRIPTION_TIERS.md`, `PRODUCT_ROADMAP.md` |
| Focus mode | Core UX capability, though M0.5 scope changed | Work on one device in detail | Present as product feature when confirmed for launch; note M0.5 timeline changed | Should-have | EC-Share page, feature list | `SUBSCRIPTION_TIERS.md`, `PRODUCT_ROADMAP.md` |
| LAN mirroring / local share | Low-friction sharing on same network | Same-Wi-Fi peer access without cloud | Emphasize available in all tiers | Must-have | Product, Pricing, FAQ | `SUBSCRIPTION_TIERS.md`, `SHARE_ARCHITECTURE.md` |
| Native peer connection | Primary low-latency sharing path | Best experience for team members with app installed | Explain as "open in app" / native connection | Should-have | Product, Docs, Account dashboard | `SHARE_ARCHITECTURE.md`, `DASHBOARDS_SPEC.md` |
| Browser viewer | Zero-install fallback | External viewers can see device without installing | Future M3 capability; do not show as live in M1 | Should-have when shipped | Product, Business tier, Share page | `SHARE_ARCHITECTURE.md`, `SUBSCRIPTION_TIERS.md`, `founder-responses.md` |
| Invite share link | Business differentiator | Share across networks with clients/teammates | Future M3/Business-oriented workflow; keep secondary until real enough to sell confidently | Should-have for later Business messaging | Pricing, Product, FAQ | `SUBSCRIPTION_TIERS.md`, `SHARE_ARCHITECTURE.md`, `founder-responses.md` |
| Trial | Acquisition | Try Pro-level product for 14 days, no credit card | M2 desktop-led email OTP after install; website-started trial is Phase 2 | Should-have for M2 | Pricing, desktop activation, account | `SUBSCRIPTION_TIERS.md`, `API_CONTRACT.md`, `founder-responses.md` |
| Pro subscription | Individual paid tier | 5 devices, core features | Best for daily individual developers/QA | Must-have | Pricing | `SUBSCRIPTION_TIERS.md` |
| Business subscription | Team tier | 15 devices, 5 viewers, audit 30d, team seats | Best for sharing with colleagues/clients | Must-have | Pricing, Product | `SUBSCRIPTION_TIERS.md` |
| Enterprise | Compliance tier | SSO, full RBAC, on-prem, SIEM, SLA | Contact sales / security review | Should-have | Pricing, Enterprise blocks, Security | `SUBSCRIPTION_TIERS.md`, `DASHBOARDS_SPEC.md` |
| User Dashboard | Self-service account area | Manage subscriptions, billing, devices, shares | Cross-product account at `account.easecity.hk` | Not homepage feature; CTA via login | Account pages | `DASHBOARDS_SPEC.md` |
| Customer Org Admin | Team/org management | Members, seats, devices, audit, policies | Business+ admin surface | Not homepage feature; mention under Business/Enterprise | Account/org pages | `DASHBOARDS_SPEC.md` |
| EaseCity Staff Admin | Internal operations | Support, users, subscriptions, audits, metrics | Internal only, not marketing content | Exclude from public site except internal docs | Staff admin | `DASHBOARDS_SPEC.md` |
| Docs / Quickstart | Activation support | Helps users connect first device and troubleshoot | Prominent support path | Should-have | Docs | `WEBSITE_CONTENT.md` |
| Download / auto-update | Product access | Install Windows app and receive updates | Download for Windows first | Must-have | Download page | `WEBSITE_CONTENT.md`, `PRODUCT_ROADMAP.md` |

## 6. User Goals

User goals:

- Understand whether EC-Share solves their Android mirroring problem.
- Compare EC-Share against Vysor, scrcpy, and team workarounds.
- Learn supported OS/device requirements.
- Download first in M1; start a desktop-led trial in M2 without talking to sales.
- Download and install the Windows app.
- Understand pricing and upgrade triggers.
- Confirm security and privacy claims.
- Manage account, billing, devices, shares, and organization settings after signup.

Decision factors:

- Latency and reliability.
- Number of devices supported.
- Whether sharing works across networks.
- Whether teammates or clients need to install software.
- Pricing and seat model.
- Security review readiness.
- SSO/RBAC/audit/on-prem for Enterprise.
- Whether screen content is stored.
- Windows installer trust and code signing.

Likely user questions:

- Is this just scrcpy with a UI?
- How many Android devices can I connect?
- Does it support H.264/H.265?
- Can I share with someone outside my network?
- Does the viewer need an account or app?
- What happens after the trial ends?
- Can I manage subscriptions and devices myself?
- Does it store screen content?
- Is macOS or Linux supported?
- Is SSO available?

## 7. Business Goals

Website business goals:

- Launch EC-Share as a credible paid product under EaseCity.
- Convert M1 visitors to Windows downloads.
- Prepare M2 conversion from desktop-led trial activation to Pro subscription.
- Position Business as the team/cross-network sharing upgrade.
- Capture Enterprise demand through contact sales and security content.
- Provide enough docs and self-service to reduce support.
- Prepare for future EaseCity products through umbrella IA and shared account architecture.

Most important conversion actions:

- M1: Download for Windows.
- M1 secondary: View pricing, Contact sales, optional newsletter/notify signup.
- M2: Start 14-day trial through desktop-led email OTP and activate license.
- M2: Subscribe to Pro through Stripe Checkout.
- M3: Use Business sharing flows when browser/share infrastructure exists.

Secondary conversion actions:

- Join newsletter or notify list.
- Read docs / quickstart.
- View pricing.
- Log in to manage account.
- Contact support or sales.

Business information to emphasize:

- No free-forever tier.
- 14-day trial, no credit card.
- Pro $19/mo or $190/yr.
- Business $49/mo or $490/yr.
- Enterprise should primarily be presented as `Contact sales`; the $2,499/yr anchor should not be the main public above-the-fold message.
- Stripe is the billing provider; Stripe Tax planned.
- Legal entity: EaseCity Technologies Limited / 逸城科技有限公司.
- Jurisdiction: Hong Kong SAR.

## 8. Content Inventory

| Content Item | Type | Recommended Use | Source |
|---|---|---|---|
| EaseCity umbrella brand / EC-Share product hierarchy | Brand architecture | Header/footer, About, product breadcrumb | `BRAND.md`, `COMPANY_ARCHITECTURE.md` |
| Legal entity strings | Legal / footer | Footer, Privacy, ToS, invoices | `BRAND.md`, `WEB_TEAM_TASKS.md` |
| Primary tagline "Android device mirroring for teams." | Hero message | Home hero, product hero, metadata | `BRAND.md`, `WEBSITE_CONTENT.md` |
| Positioning statement | Messaging | Product page copy foundation | `BRAND.md`, `PRODUCT_ROADMAP.md` |
| Voice and tone rules | Brand content | Copy review checklist | `BRAND.md` |
| Confirmed visual anchor: primary brand/accent color `#00E5CC` | Brand direction | Only confirmed visual information for reference selection | latest founder decision |
| Site map with M1 Home, `/products/ec-share`, Pricing, Download, Docs/Quickstart, FAQ/Troubleshooting, Security, Privacy, Terms, Contact | Page requirements | M1 site architecture | `WEBSITE_CONTENT.md`, `COMPANY_ARCHITECTURE.md`, `founder-responses.md` |
| Homepage EC-Share/company weighting | Homepage strategy | Content hierarchy | `WEBSITE_CONTENT.md` |
| Product page deep-dive sections | Page content | Product page | `WEBSITE_CONTENT.md` |
| Pricing tier matrix | Pricing content | Pricing page | `SUBSCRIPTION_TIERS.md`, `WEBSITE_CONTENT.md` |
| Stripe Checkout CTA mapping | Conversion / backend | Pricing CTAs | `WEBSITE_CONTENT.md`, `WEB_TEAM_TASKS.md` |
| Download requirements | Page content | Download page | `WEBSITE_CONTENT.md` |
| Docs quickstart topics | Support content | Docs IA | `WEBSITE_CONTENT.md` |
| Blog launch topics | SEO content | Blog backlog | `WEBSITE_CONTENT.md` |
| About content | Corporate content | About page | `WEBSITE_CONTENT.md`, `BRAND.md` |
| Contact emails | Contact content | Contact page/footer | `WEBSITE_CONTENT.md`, `WEB_TEAM_TASKS.md` |
| Privacy/Terms required clauses | Legal content | Legal pages | `WEBSITE_CONTENT.md`, `API_CONTRACT.md` |
| Security page content | Trust content | Security page | `WEBSITE_CONTENT.md`, `SHARE_ARCHITECTURE.md` |
| CTA telemetry events | Analytics content | Analytics implementation notes | `WEBSITE_CONTENT.md` |
| Three dashboards model | Product/account IA | Account, admin, org planning | `DASHBOARDS_SPEC.md`, `COMPANY_ARCHITECTURE.md` |
| User Dashboard route tree | Account UX | Account IA | `DASHBOARDS_SPEC.md` |
| Org Admin roles and pages | B2B UX | Org admin IA | `DASHBOARDS_SPEC.md` |
| Staff Admin pages and security posture | Internal UX | Internal admin IA | `DASHBOARDS_SPEC.md` |
| API endpoint list | Backend dependency | Backend-aware page notes | `API_CONTRACT.md`, `WEB_TEAM_TASKS.md` |
| JWT shape and feature flags | Backend dependency | Auth/license state design | `API_CONTRACT.md`, `SUBSCRIPTION_TIERS.md` |
| Share architecture: native peer and browser viewer | Product feature | Product, docs, pricing, dashboard planning | `SHARE_ARCHITECTURE.md`, `DASHBOARDS_SPEC.md` |
| M0-M5 milestone plan | Launch sequencing | Page launch priorities | `PRODUCT_ROADMAP.md`, `PROGRESS.md` |
| i18n 7 locales | Localization requirement | IA/content planning | `PRODUCT_ROADMAP.md`, `WEB_TEAM_TASKS.md` |
| Founder/web-team blockers | Open questions | Launch risk list | `PROGRESS.md`, `_WEBTEAM_README.md`, `WEB_TEAM_TASKS.md` |

CTA inventory:

| CTA | Destination / Action | Backend Dependency | Source |
|---|---|---|---|
| Download for Windows | `/download` then installer URL | Required M1 CTA; can be static/CDN | `WEBSITE_CONTENT.md`, `founder-responses.md`, `backend-integration-answers.md` |
| Start 14-day trial | Desktop-led email OTP after install in M2; website-led trial is Phase 2 | Required for M2 auth/trial/license | `SUBSCRIPTION_TIERS.md`, `API_CONTRACT.md`, `founder-responses.md`, `backend-integration-answers.md` |
| Subscribe to Pro | Stripe Checkout in M2 | Required for paid conversion; not M1 blocker | `WEBSITE_CONTENT.md`, `SUBSCRIPTION_TIERS.md`, `founder-responses.md` |
| Subscribe to Business | Stripe Checkout in M2/M3 readiness context | Required later; Business remains secondary until M3 sharing is real | `WEBSITE_CONTENT.md`, `SUBSCRIPTION_TIERS.md`, `founder-responses.md` |
| Contact sales | `enterprise@easecity.hk` in M1; form/CRM Phase 2 | None if mailto; Required/Possible if CRM form | `WEBSITE_CONTENT.md`, `founder-responses.md` |
| Manage subscription | Stripe Customer Portal redirect | Required | `DASHBOARDS_SPEC.md`, `WEB_TEAM_TASKS.md` |
| Open in app | `ec-share://...` deep link with short-lived JWT | Required for M3 | `DASHBOARDS_SPEC.md`, `WEB_TEAM_TASKS.md` |
| Open in browser | `share.easecity.hk/v/<token>` | Required for M3 | `DASHBOARDS_SPEC.md`, `SHARE_ARCHITECTURE.md` |
| Revoke share | Signaling API | Required | `DASHBOARDS_SPEC.md`, `SHARE_ARCHITECTURE.md` |
| Rename/revoke device | Account API | Required | `API_CONTRACT.md`, `DASHBOARDS_SPEC.md` |
| Notify for macOS/Linux | Form | Possible | `WEBSITE_CONTENT.md` |

FAQ / objection content:

| FAQ Theme | Available Answer Basis | Source |
|---|---|---|
| Why no free forever tier? | Support/bandwidth cost; trial converts better | `SUBSCRIPTION_TIERS.md` |
| Why $19? | Professional tool price anchor, ROI vs dev/QA hour | `SUBSCRIPTION_TIERS.md` |
| Can I pay yearly? | Yes, annual default, 17% discount | `SUBSCRIPTION_TIERS.md`, `WEBSITE_CONTENT.md` |
| What if Business has 2 seats? | 3-seat minimum recommended | `SUBSCRIPTION_TIERS.md` |
| What if I lose internet? | 14 days full offline + 30 days read-only | `SUBSCRIPTION_TIERS.md` |
| Does EC-Share store screen content? | No; docs say signaling/TURN do not decrypt/store content | `WEBSITE_CONTENT.md`, `SHARE_ARCHITECTURE.md` |
| Is SSO available? | Enterprise / M4 | `SUBSCRIPTION_TIERS.md`, `PRODUCT_ROADMAP.md` |

## 9. Content Priority

| Priority | Content | Reason |
|---|---|---|
| Must-have | Product tagline and one-sentence EC-Share explanation | Needed for first-screen comprehension |
| Must-have | Download/pricing/contact CTAs for M1 | M1 primary conversion is direct Windows download; pricing and sales support evaluation |
| Must-have | Product feature summary: grid, focus, LAN mirroring, invite share, security tiers | Explains purchase reason |
| Must-have | Pricing tier matrix | Paid-only model needs clarity |
| Must-have | Download for Windows + system requirements | Product cannot activate without install |
| Must-have | Legal pages: Privacy and Terms | Source explicitly says do not launch without them |
| Must-have | Contact routes: support, sales, privacy, security | Required for trust and operations |
| Must-have | Backend dependency notes for signup, billing, account, dashboard | Future integration planning depends on these |
| Should-have | EC-Share product page deep-dive | Helps users compare and decide |
| Should-have | Docs quickstart/troubleshooting | Reduces support and helps activation |
| Should-have | Security page | Enterprise reassurance |
| Should-have | Account/login/dashboard IA | Required later for M2 paid self-service, not full M1 depth |
| Must-have | English + Traditional Chinese i18n planning | Confirmed MVP locale scope for M1 |
| Nice-to-have | Blog launch topics | Blog can be delayed until M3; do not show in main nav without real posts |
| Nice-to-have | Customer logos/testimonials | Source says skip until real permission/testimonials exist |
| Nice-to-have | Press kit/jobs | Useful for credibility, not first conversion blocker |
| Optional | Product #2 content | Architecture reserves future products but says do not build empty slots now |
| Optional | Short sharing domain | Post-M3 opportunity only |
| Optional | EU TURN region messaging | Infrastructure detail, not marketing unless customer need emerges |

## 10. Repeated / Duplicate Content

| Repeated Content | Files | Recommended Merge |
|---|---|---|
| EaseCity umbrella + EC-Share first product | `BRAND.md`, `COMPANY_ARCHITECTURE.md`, `PRODUCT_ROADMAP.md`, `CHANGELOG.md` | Use `COMPANY_ARCHITECTURE.md` as structural source and `BRAND.md` as user-facing wording source. |
| Legal entity strings | `BRAND.md`, `WEB_TEAM_TASKS.md`, `WEBSITE_CONTENT.md` | Use exact strings from `WEB_TEAM_TASKS.md`; keep Chinese legal name where legal/footer needs it. |
| Pricing and tier model | `SUBSCRIPTION_TIERS.md`, `WEBSITE_CONTENT.md`, `WEB_TEAM_TASKS.md`, `PRODUCT_ROADMAP.md` | Use `SUBSCRIPTION_TIERS.md` as canonical business logic; use `WEBSITE_CONTENT.md` for page/CTA presentation. |
| Stripe ownership and Checkout/webhook tasks | `SUBSCRIPTION_TIERS.md`, `WEB_TEAM_TASKS.md`, `API_CONTRACT.md`, `PROGRESS.md`, `CHANGELOG.md` | Merge into one backend dependency note: web/backend team owns Stripe Checkout, Customer Portal, webhooks, price metadata. |
| Three dashboards model | `DASHBOARDS_SPEC.md`, `WEBSITE_CONTENT.md`, `COMPANY_ARCHITECTURE.md`, `PRODUCT_ROADMAP.md` | Use `DASHBOARDS_SPEC.md` for page details; use `COMPANY_ARCHITECTURE.md` for subdomain/location rules. |
| Native peer + browser viewer | `SHARE_ARCHITECTURE.md`, `DASHBOARDS_SPEC.md`, `WEB_TEAM_TASKS.md`, `PRODUCT_ROADMAP.md` | Use latest D-35 to D-49 decisions: native app primary, browser viewer fallback, single `host:port`. |
| Web team task/open questions | `_WEBTEAM_README.md`, `WEB_TEAM_TASKS.md`, `API_CONTRACT.md`, `PROGRESS.md` | Consolidate into backend integration questions and implementation dependency notes. |
| Launch milestones | `PRODUCT_ROADMAP.md`, `PROGRESS.md`, `CHANGELOG.md` | Treat `PROGRESS.md` as latest status and `PRODUCT_ROADMAP.md` as strategic plan. |

Style differences to preserve:

- `BRAND.md` is user-facing and concise.
- `API_CONTRACT.md` and `WEB_TEAM_TASKS.md` are implementation-facing.
- `CHANGELOG.md` and `PROGRESS.md` include historical details; only extract current planning implications.

## 11. Conflicting Content

| Conflict / Tension | Files | Detail | Decision Needed |
|---|---|---|---|
| EC-Share page path | `WEBSITE_CONTENT.md`, `COMPANY_ARCHITECTURE.md`, `founder-responses.md` | Earlier docs differ. Founder answer confirms canonical product page `/products/ec-share`, with optional `ecshare.easecity.hk` redirect. | Resolved. Use `/products/ec-share` for planning. |
| Account/dashboard URL references | `WEBSITE_CONTENT.md`, `DASHBOARDS_SPEC.md`, `COMPANY_ARCHITECTURE.md`, `backend-integration-answers.md` | Architecture prefers `account.easecity.hk`; current old backend uses `/dashboard`. | Partially resolved. Desired architecture is `account.easecity.hk`, but first integration may use current `/dashboard` depending on domain/session strategy. |
| WebRTC native library | `SHARE_ARCHITECTURE.md`, `PRODUCT_ROADMAP.md` | `SHARE_ARCHITECTURE.md` confirms libdatachannel; `PRODUCT_ROADMAP.md` M3 table still says libwebrtc or mediasoup-client in one row and open questions mention re-evaluation. | Treat libdatachannel as latest confirmed for planning, but keep re-evaluation as technical open question. |
| Cloudflare tunnel in M0.5 | `SHARE_ARCHITECTURE.md`, `PRODUCT_ROADMAP.md`, `_WEBTEAM_README.md`, `CHANGELOG.md` | Earlier text says Cloudflare TCP tunnel; later D-39 says Cloudflare tunnel dropped from M0.5. | Use D-39/latest README for website planning: do not present Cloudflare tunnel as M0.5 launch feature. |
| Focus mode timing | `SUBSCRIPTION_TIERS.md`, `PRODUCT_ROADMAP.md`, `PROGRESS.md`, `CHANGELOG.md` | Feature is part of tiers/M1 product value, but D-34 cancelled M0.5 focus mode. | Website can mention focus mode only if it is confirmed for public launch; avoid presenting it as internal alpha capability. |
| API endpoint names | `API_CONTRACT.md`, `PRODUCT_ROADMAP.md`, `WEB_TEAM_TASKS.md` | API contract lists `/auth/email/request-otp`, `/auth/email/verify-otp`, `/license/refresh`; roadmap mentions older `/api/trial/start`, `/api/license/activate`, `/api/auth/email-otp`. | Treat `API_CONTRACT.md` as canonical, confirm any older names are deprecated. |
| Statement descriptor | `BRAND.md`, `WEB_TEAM_TASKS.md`, `PRODUCT_ROADMAP.md` | Brand table says `EASECITY` or `EC-SHARE`; later tasks/decision log confirm `EASECITY`. | Resolved for planning: use `EASECITY`; Stripe Dashboard still needs ops confirmation. |
| Launch locales | `PRODUCT_ROADMAP.md`, `CHANGELOG.md`, `WEB_TEAM_TASKS.md`, `founder-responses.md` | Earlier en + zh-HK was superseded by 7 locales, but founder answer says 7 locales should not block M1. | Resolved for planning: English + Traditional Chinese are M1 priority if timeline is tight; remaining locales can phase later. |

## 12. Missing Information

Information gaps that affect UI/content planning:

- Actual product screenshots, GIFs, and demo videos after M0.5 UI stabilizes.
- Customer logos, testimonials, and press links are not available yet and should be omitted rather than faked.
- Final Privacy Policy and Terms copy needs founder/legal review.
- Office address for contact page needs BR-registered or virtual address decision.
- Blog can be delayed until M3; do not put it in main navigation unless real posts exist.
- Analytics provider and consent banner approach need confirmation.
- Whether optional newsletter/macOS/Linux notify form is included in M1.
- Product comparison content versus Vysor/scrcpy is referenced but not fully drafted.
- Product performance claims need benchmark data before publication.
- Exact download artifact location/checksum/version-history automation is not finalized.

Information gaps that affect backend-aware planning:

- Production base URLs and domain split.
- CORS/session strategy if new UI is separate from old Next.js backend.
- Stripe account status, test/live keys, product/price IDs, Customer Portal configuration, Stripe Tax, canonical webhook endpoint, and full E2E result.
- Production JWT key rotation policy and desktop public-key handoff.
- Whether first account release uses desired `account.easecity.hk` or current `/dashboard`.
- Newsletter/notify provider if that form is included.
- CMS/headless content management decision only if docs/blog/FAQ/legal need non-repo editing before Phase 2.

## 13. Future Backend Integration Considerations

The current phase should stay content/planning only. The items below are backend-aware notes, not implementation instructions.

Backend reality from `docs/backend-integration-answers.md`:

- The new UI should plan to connect to an existing old backend later.
- The old backend is a Next.js 14 App Router app with TypeScript, Prisma/PostgreSQL, NextAuth, EC-Share license JWTs, Stripe Checkout/webhook code, contact form, admin routes, and implemented `/api/v1/*` desktop APIs.
- Web auth uses NextAuth JWT sessions.
- Desktop/native auth uses Bearer EC-Share license JWT.
- Email provider implemented in code is Resend.
- Rate limiting and JWT revocation use Upstash Redis when configured, with local/dev fallback behavior.
- Expected current deployment target for the web/backend app is Vercel.
- Database is PostgreSQL through Prisma; provider still needs ops confirmation if not fixed.
- Current old app dashboard routes are `/dashboard` and staff admin `/admin`; `account.easecity.hk` remains desired architecture but is not required by current code.
- `API_CONTRACT.md` remains the closest canonical future contract, but actual old backend code should be final truth where docs and code differ.

| Area | Possible / Required Backend Support | Status | Notes / Source |
|---|---|---|---|
| Signup / trial start | Required for M2 | Confirmed; desktop-led | Email OTP and device fingerprint in desktop/native auth. Website-started trial is Phase 2. |
| Login | Required for M2 | Implemented partially | Web NextAuth exists; native email OTP exists. Google OAuth web support exists when env is configured; native Google OAuth is deferred. |
| License refresh | Required for M2 | Implemented | Implemented under `/api/v1/*`; JWT uses `kid=2026a` and JWKS endpoint exists. |
| Pricing Checkout | Required for M2 checkout | Implemented in code; ops confirmation needed | Checkout server actions exist, but Stripe Dashboard metadata/Tax/Portal/E2E still need confirmation. |
| Stripe Customer Portal | Required | Confirmed by source | Billing/subscription management redirects. `DASHBOARDS_SPEC.md`, `WEB_TEAM_TASKS.md` |
| Download page | Required for M1 | Confirmed static/placeholder/external-link planning | Direct public download intent, no signup gate. Do not integrate `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, or release file handling during UI planning; those are backend/ops launch-readiness items. |
| Version history | Possible | Needs confirmation | Could be static from changelog or auto-generated from GitHub releases. |
| Contact form | Possible | Implemented backend route exists, but mailto acceptable for M1 | `POST /api/contact` writes to Postgres and can email via Resend. M1 can still use mailto only. |
| Newsletter / notify list | Possible | Needs new decision | No newsletter/notify table/provider found in old backend. |
| Docs | None / Possible | Static M1 | Repo-managed static docs are enough for M1; CMS/Docusaurus/MkDocs can be Phase 2. |
| Blog | Possible | Phase 2 | Blog can be delayed until M3; no CMS exists in old backend. |
| Account dashboard | Required for M2 | Partially implemented | First release should show email, tier/trial/subscription status, billing portal link, activated devices, logout. |
| Device list / device management | Required for M2 account | Implemented for activated machines | `GET /api/v1/account/me`, device rename/delete by fingerprint. |
| Live dashboard device list | Required for M3 | Planned/docs-only | `POST /api/v1/host/heartbeat` and `GET /api/v1/account/devices/live` not implemented; current heartbeat only updates licensed machine last seen. |
| Share link creation/revoke | Required for M3 | Planned/docs-only | Route naming still conflicts across docs and must be confirmed before implementation. |
| Browser viewer | Required for M3 | Confirmed future | Static viewer plus signaling WebSocket/token validation. |
| Org admin | Required later | Planned/docs-only | Org membership table exists, but org admin APIs/full enforcement are not implemented. |
| Staff admin | Required for internal ops if in scope | Partially implemented | Current old backend has `/admin` and role checks for `ADMIN` / `SUPER_ADMIN`; separate `admin.easecity.hk` remains future architecture. |
| Security page | Mostly static first | Possible dynamic later | SOC2 status/audit details must not be claimed before achieved. |
| Legal pages | Static first | Possible CMS later | Legal copy needs founder/legal review. |
| Localization | Required for M1 | Confirmed MVP scope | M1 supports English + Traditional Chinese. Additional locales remain Phase 2/directional. Routing/default language/language switcher remain Needs confirmation. |

Content currently safe to treat as static:

- Brand positioning and tagline.
- High-level product explanation.
- Pricing matrix before live checkout integration, as long as values are confirmed.
- About, Security overview, Contact details, Legal pages once approved.
- Docs and FAQ as static documentation.
- Blog skeleton or static posts.
- Trust placeholders only when not claiming unavailable proof.

Content likely dynamic later:

- Authenticated account data.
- Trial days remaining.
- Subscription status and invoices.
- Device list, aliases, last seen, codec/encoder, share status.
- Organization members, seats, policies, audit logs.
- Staff KPIs and support tools.
- Download version, checksum, release notes.
- Pricing/currency/tax display if localized checkout is active.
- Blog/docs if managed by CMS.

Backend information still needed later:

- Production base URLs and domain split.
- CORS/session strategy if new UI is separate from old Next.js app.
- Stripe live/test account status, keys, price IDs, Customer Portal configuration, canonical webhook URL, and full checkout -> webhook -> subscription -> license refresh E2E result.
- Production JWT key rotation policy and public key handoff flow to desktop team.
- Provider confirmation for Postgres if ops has not fixed it, though backend uses Prisma/PostgreSQL.
- Org admin endpoint and org role enforcement details for later milestones.
- Dashboard launch scope beyond account home/billing/devices.
- CMS/static content decision only if Phase 2 content requires it.
- Analytics and telemetry provider.
