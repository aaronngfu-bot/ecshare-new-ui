# UI Direction Notes

This was originally a non-final content-derived memo based on the 12 files in `source-content`. It has now been updated with explicit decisions from `c:\Temp\founder-responses.md` and backend reality notes from `docs/backend-integration-answers.md`.

## Confirmed UI Direction Baseline

These are current planning decisions after the latest update. The only confirmed visual anchor is the primary brand/accent color `#00E5CC`; broader style choices remain for `docs/ui-style-direction.md`.

- Primary brand/accent color is `#00E5CC`.
- Theme direction is light-first hybrid: most sections should be light/neutral, with selective dark surfaces only.
- `#00E5CC` can be primary Download CTA background with near-black text and contrast checks.
- Subtle glow/gradient is allowed only when it supports modernity, focus, or CTA hierarchy.
- Product tone is consumer-friendly with technical trust.
- Download page should feel like a product landing page first and documentation utility second.
- Use the wordmark `EC-Share`.
- Do not require `EaseCity > EC-Share` breadcrumb on every user-facing surface.
- Visual feel: product-led, technical but approachable, premium Windows desktop tool.
- M1 hero should use split text + product screenshot, or screenshot-led if that works better.
- Do not depend on a 10-15 second hero GIF/video unless the asset is already available.
- Public site can have independent marketing polish, but should feel related to the desktop app through product clarity, dense/productive layout, and technical trust.
- Pricing UI should use a hybrid of pricing cards plus lower feature comparison table.
- Enterprise and security pages should use calmer, more restrained treatment.
- Lucide icons and Inter are acceptable for launch; JetBrains Mono is suitable for code/technical labels.
- Use sanitized demo data only in screenshots.
- Do not show dashboard previews as if fully available before backend exists.
- For M1 marketing, design only states needed for visible pages/forms. Future dashboard states can be documented but should not be overbuilt before backend scope is final.
- M1 must support English + Traditional Chinese. Layouts need to tolerate bilingual text length differences.
- M1 Download page and Download CTA are required, but download implementation should be planned as static/placeholder/external-link based for now.
- `dl.easecity.hk`, `latest.json`, artifact pipeline, version metadata, and release file handling are launch/backend/ops readiness items, not UI style or wireframe blockers.

## 1. Content Implications for UI

The website should be a mixed type:

- Sales-led product website for EC-Share.
- Corporate umbrella site for EaseCity.
- Technical developer-tool site for credibility.
- SaaS conversion site for trial, pricing, signup, and checkout.
- Future platform/account site because dashboards, org roles, billing, devices, and shares are part of the roadmap.

Primary UI implications:

- The first screen must be very clear. The product is not widely known, so descriptive copy beats clever positioning.
- The product needs visual explanation. Multi-device grid, sharing, native peer path, and browser viewer are hard to understand through text alone.
- Pricing needs structured comparison. The tier model has many meaningful differences and upgrade triggers.
- Trust content matters. Security, privacy, legal entity, billing, and Enterprise readiness are repeated across the source files.
- Conversion needs strong but not noisy CTAs. M1 should prioritize Download for Windows, with View pricing and Contact sales as supporting actions.
- The product is technical, but the site should not feel like internal engineering docs.
- Dashboard/account features imply future authenticated states, but marketing pages can remain mostly static in the first planning phase.
- English + Traditional Chinese support affects line length, CTA wrapping, navigation density, and legal/footer content planning.

Content that needs strong visual presentation:

- Hero product demonstration: multi-device grid and native Windows app feel. Do not show focus/share/browser flows as live until implemented.
- Multi-device grid.
- Native peer vs browser viewer flow, only when clearly framed as M3/future where not shipped.
- Tier comparison.
- Dashboard live device list and open-in-app/browser actions.
- Account -> Organization -> Product subscription hierarchy.

Content that needs clear reading:

- Pricing details.
- Trial rules and post-trial behavior.
- Legal/privacy/security claims.
- System requirements and download instructions.
- Docs quickstart and troubleshooting.
- Dashboard role/permission explanations.
- English and Traditional Chinese versions of MVP content.

Content that needs trust-building:

- Legal entity: EaseCity Technologies Limited / 逸城科技有限公司.
- Hong Kong SAR jurisdiction.
- Stripe billing.
- No screen-content storage / signaling does not touch decrypted video.
- Security page with conservative claims.
- EV code-signing plan and installer trust, if made public carefully.
- Contact emails and support routes.

Content that needs conversion guidance:

- Homepage hero and final CTA.
- Product page download/trial CTA.
- Pricing per-tier CTA.
- Download page installer CTA.
- Docs CTA back to download/trial.
- Enterprise contact CTA.
- Bilingual CTA labels that remain clear and trustworthy in both English and Traditional Chinese.

Backend-driven UI areas:

- M2 signup/login and desktop-led trial activation.
- Trial days remaining.
- Subscription state and billing.
- Stripe Checkout and Customer Portal redirects.
- Device lists, aliases, reachability, last seen, codec/encoder tags.
- Share creation/revocation and viewer roles.
- Org admin members/seats/policies/audit logs.
- Staff admin KPIs/users/support tools.
- Download version/checksum areas if reserved for future launch readiness. M1 UI planning should not require live metadata.
- Blog/docs if a CMS is chosen.

State design likely needed later:

- Loading: login, dashboard data, live devices, checkout redirect, share token creation.
- Empty: no devices, no shares, no orgs, no invoices, no blog posts if skeleton exists.
- Error: OTP failed, checkout unavailable, download unavailable, share expired, API offline.
- Success: OTP verified, trial started, subscription active, device renamed, share revoked, message sent.
- Authenticated: account home, org admin, staff admin.
- Unauthorized/role-gated: org routes hidden/404, staff admin blocked, Enterprise-only policies hidden.
- Expired/locked: trial expired, license expired, offline grace exhausted.
- Download page states to reserve in design notes only: download unavailable, external link unavailable, version/checksum pending, and "coming soon" placeholder. Do not implement these states in this planning phase.

## 2. Visual Keywords

| Keyword | Why it comes from the content |
|---|---|
| Professional | Paid B2B developer tool, Enterprise path, legal/security emphasis. |
| Trustworthy | Security page, privacy commitments, Stripe billing, audit logs, legal entity. |
| Modern | Source references Linear/Raycast/Arc, product wants to feel consumer-grade rather than engineering-demo. |
| Technical | Target audience is developers/QA/support; content includes codec, JWT, WebRTC, device states, system requirements. |
| Clear | Brand voice explicitly says concrete over abstract and respect reader's time. |
| Team-native | Core differentiator is sharing, orgs, seats, roles, audit logs, and collaboration. |
| Premium | Paid-only model, EV code-signing, Enterprise readiness, no free-forever tier. |
| Calm | Security/trust content and complex pricing need controlled hierarchy, not hype. |
| Direct | Primary tagline and copy rules favor direct language. |
| Teal / Mint | `#00E5CC` is the confirmed primary brand/accent color. It should guide CTA, focus, and highlight decisions. |
| Dark / Light / Hybrid | Not confirmed. Needs selection in `docs/ui-style-direction.md`, with `#00E5CC` contrast tested against chosen surfaces. |
| Operational | Dashboards, device status, reachability, codec tags, audit logs imply status-rich product UI. |

Only `#00E5CC` is confirmed as visual anchor. Other keywords remain descriptive guidance for reference selection and later UI style direction.

## 3. Possible UI Styles to Explore Later

### 1. Clean Developer SaaS

Suitable because:

- EC-Share is a paid developer/QA tool with pricing, docs, signup, and account flows.
- The content needs clear sections, product screenshots, feature cards, and pricing tables.

Possible advantages:

- Easy to scan and convert.
- Familiar to technical buyers.
- Works well with docs, pricing, and dashboards.

Possible risks:

- Could look too generic if it copies common SaaS templates.
- May underplay the multi-device visual product moment.

Best for:

- Home, EC-Share product page, Pricing, Docs, Download.

Less suitable for:

- Highly emotional brand storytelling or bold launch campaign pages.

### 2. Premium Dark Product Site

Suitable because:

- Brand notes suggest dark-first surfaces.
- Product is screen/video/device oriented, where dark UI can make screenshots and grids feel focused.
- Paid-only positioning benefits from a premium tone.
- Founder answers now confirm dark-first, premium technical direction.

Possible advantages:

- Strong product feel.
- Makes screenshots/GIFs stand out.
- Aligns with developer-tool aesthetics.

Possible risks:

- Dense technical content can become harder to read if contrast and spacing are not handled carefully.
- Legal/docs/pricing pages may need lighter or mixed surfaces for readability.

Best for:

- Hero, product demo, feature showcases, share-flow visuals.

Less suitable for:

- Long docs, legal pages, and dense FAQ unless balanced with high readability.

### 3. Calm Trust-Based Service Style

Suitable because:

- Enterprise/security/legal trust appears repeatedly.
- The product asks users to install a Windows binary and eventually handle device viewing/control.

Possible advantages:

- Supports security, privacy, and Enterprise conversion.
- Avoids over-hyped startup visuals.
- Good for Contact, Security, Legal, Pricing, Enterprise sections.

Possible risks:

- Could feel too corporate and not exciting enough for developer early adopters.
- Product differentiation may not feel vivid without strong visuals.

Best for:

- Security, About, Contact, Enterprise messaging, footer/legal.

Less suitable for:

- Product launch hero if it becomes too restrained.

### 4. Technical Editorial

Suitable because:

- Blog/docs/technical comparison and architecture explainers are part of the content plan.
- Audience may trust precise technical writing.

Possible advantages:

- Strong SEO and technical credibility.
- Good for comparison, "how it works", docs, launch essays.

Possible risks:

- Could become too text-heavy for conversion pages.
- May overexpose internal implementation details on public pages.

Best for:

- Docs, Blog, Security, technical comparison pages.

Less suitable for:

- Home hero and pricing conversion if not simplified.

### 5. Bold Product-Led Landing

Suitable because:

- The product has a strong visual hook: many Android screens in one grid and sharing one device.
- Earlier source asks for a 10-15 second hero GIF/video, but founder answers say not to depend on it unless already available.

Possible advantages:

- Fast comprehension.
- Strong launch impression.
- Good for Product Hunt/HN/referral traffic.

Possible risks:

- If visuals are not ready, the design may overpromise.
- Can bury pricing/security details if too campaign-like.
- Hero should not depend on GIF/video unless that asset is already available.

Best for:

- Homepage top, EC-Share hero, launch campaign.

Less suitable for:

- Account dashboard, legal, docs, and detailed pricing.

## 4. Layout Considerations

Content density:

- Homepage should be moderate density: clear hero, concise feature blocks, strong Download CTA, but not a full documentation dump.
- Product page can be higher density with sections, screenshots, comparison table, FAQ.
- Pricing page should use structured density through tables/cards.
- Docs/legal pages should prioritize readability over visual novelty.

Cards:

- Useful for feature blocks, pricing tiers, trust blocks, dashboard previews, role summaries, and blog posts.
- Avoid using cards for every paragraph; repeated cards could make dense SaaS content feel generic.

CTA strength:

- Strong CTAs are needed on Home, Product, Pricing, Download, and Docs.
- CTA hierarchy should be consistent:
  - M1 primary: Download for Windows.
  - M1 secondary: View pricing, Contact sales, optional notify/newsletter.
  - M2: Start 14-day trial once account/license flow is ready.
- CTA labels must be checked in English and Traditional Chinese. Traditional Chinese may need more horizontal space or a shorter equivalent label.

Testimonials / trust blocks:

- Trust blocks are needed, but testimonials/logos should only appear when real and permitted.
- Early trust can come from legal entity, security commitments, Stripe, docs, and transparent system requirements.

Comparison tables:

- Pricing tier table is required.
- EC-Share vs Vysor vs scrcpy is referenced but needs final content before design.
- Native peer vs browser viewer can be a useful product education table.

Flow sections:

- "How it works" should likely use a 3-step flow: connect -> grid -> share.
- Trial/license lifecycle may be better in docs/account onboarding than homepage.
- Share architecture can use simplified public flow; avoid exposing internal protocol details unless in docs/security.

Dashboard / product preview:

- Source strongly implies future dashboard UI: account home, device list, org admin, staff admin.
- Marketing pages may show a conceptual product/dashboard preview later, but should not present unavailable authenticated flows as live.
- Any preview must be labeled or limited to confirmed product behavior.

Media blocks:

- Product screenshot is the preferred M1 hero asset.
- GIF/video can be used only if already available; do not make it a design dependency.
- Icons can help feature scanning.
- Illustrations may help empty states and onboarding.

Forms:

- Signup/login forms require M2 backend/account readiness.
- M1 contact can use mailto; optional form can use the existing backend route or wait for Phase 2.
- Notify/newsletter form needs a new storage/provider decision.
- Pricing checkout buttons require M2 Stripe readiness.

Language / mobile navigation:

- M1 requires English + Traditional Chinese content.
- A language switcher is likely needed, but exact placement is Needs confirmation.
- Mobile navigation must reserve space for a language switcher or language access pattern.
- Locale route strategy is Needs confirmation; do not assume `/en` and `/zh-hk` until confirmed.
- Footer/legal language access should be planned because Privacy, Terms, and Security are M1 pages.

Download page UI notes:

- Download page should feel clear and trustworthy, not like a hidden technical artifact page.
- It should communicate platform, basic requirements, vendor/third-party notice, and security/release-note placeholders as static content.
- The main Download CTA should be visually prominent but should not imply a live artifact pipeline before launch readiness is confirmed.
- Platform selection is Needs confirmation. Until then, assume Windows is primary and other platforms are not shown as available.
- Version number, release notes, checksum, and security note display are content/launch readiness decisions. The UI can reserve space, but should not depend on live `latest.json`.

Authenticated states:

- Required later for account, org admin, staff admin, billing, devices, shares.
- Marketing pages should not require auth except CTA destinations.

Dynamic lists:

- Device list, live shares, invoices, members, audit logs, staff metrics, release history, blog posts if CMS-managed.

Reserved states:

- Loading, empty, error, success, expired, unauthorized, role-gated, offline/read-only.

## 5. Asset Usage Notes

Do not use assets in this phase. These notes only identify likely asset needs later.

Most useful asset types:

- Product screenshots of grid, device card, mode selection, and native Windows app workflows, using sanitized demo data.
- Demo GIF/video only if already available; do not make M1 design dependent on it.
- Icons for features and tiers.
- Diagrams for account/org/product hierarchy and share flow.
- Installer/download screenshots.
- Security/trust badges only when accurate.

Sections likely needing images/video:

- Home hero: product screenshot first; GIF/video only if available.
- EC-Share hero: wordmark + screenshot.
- How it works: illustrated 3-step flow.
- Feature blocks: icons and screenshots.
- Download: install experience screenshot/GIF.
- Docs: annotated screenshots.
- Blog: technical diagrams or product screenshots.

Sections likely needing icons:

- Features.
- Pricing feature rows if simplified.
- Security/trust blocks.
- Contact categories.
- Docs categories.
- Dashboard empty states.

Sections likely needing product screenshots:

- Hero.
- Product page.
- Docs quickstart.
- Dashboard/account previews only when confirmed or clearly marked as preview.
- Download/install page.

Sections likely needing people/scenes/brand imagery:

- About/founder bio, optional.
- Testimonials, only post-launch and with permission.
- Enterprise trust content may use restrained brand visuals rather than stock people.

Sections likely needing video/demo/animation:

- Hero demo, only if available.
- Share workflow later, once M3 scope is ready.
- Product docs/tutorials.
- Blog launch post media.

Sections that should not over-rely on images:

- Pricing.
- Legal.
- Privacy.
- Security claims.
- System requirements.
- FAQ.
- Docs troubleshooting.

Assets that may need backend/dynamic coordination:

- Latest installer download asset and checksum.
- Release notes/version history.
- User-specific dashboard screenshots/previews should not expose real user data.
- CMS-managed blog/docs images.
- Customer logos/testimonials require permission metadata.

## 6. Design Risks

Content and IA risks:

- Homepage could become cluttered if it tries to explain company, product, pricing, docs, dashboard, Enterprise, and architecture at once.
- CTA paths could split attention between Download, Pricing, Subscribe, Contact sales, Login, and future trial flows.
- Public pages could accidentally expose internal implementation details from API/backend docs.
- Product #2 architecture could lead to empty or confusing "suite" pages before there is a second product; `/products` overview is Phase 2.
- Blog/docs/security/legal could compete for launch scope before core conversion pages are ready.

Brand risks:

- Tone could drift between technical engineering notes and polished marketing.
- A generic blue SaaS look may not differentiate EC-Share.
- A very dark UI could harm readability on pricing/docs/legal pages.
- Overly playful visuals would conflict with paid B2B/security positioning.
- Overly corporate visuals would weaken developer-tool energy.

Product truth risks:

- Do not claim SOC2 before achieved.
- Do not imply browser viewer is available before M3.
- Do not imply Enterprise SSO/on-prem is available before confirmed milestone.
- Do not use customer logos/testimonials before permission.
- Do not publish performance stats before benchmarks exist.
- Do not show dashboard/device flows as live if backend is not ready.

Backend-aware risks:

- Designing share/live-device/org-admin flows without confirmed API details could cause rework.
- The new UI should plan for old backend integration, but current route reality must be respected: `/api/v1/*`, `/dashboard`, `/admin`, NextAuth sessions, server-action checkout, and planned future `account.easecity.hk`.
- Mixing marketing pages and authenticated product/dashboard flows could blur scope.
- Building UI that assumes two ports, Cloudflare tunnel, or old endpoint names may conflict with latest source decisions.
- Complex dynamic states may be ignored if static marketing design dominates.

## 7. Backend-Aware UI Notes

UI blocks likely to need API:

- M2 signup/login and desktop-led trial activation.
- Trial creation and verification.
- License refresh and entitlement display.
- Account home.
- Device list, rename, revoke, live device status.
- Share creation, revoke, viewer role, token expiry.
- Org admin members, roles, seats, policies, billing, audit logs.
- Staff admin users, subscriptions, trials, support tools, system health, audit log.
- Download latest version/checksum if automated in the future. M1 UI planning should not require `latest.json` or artifact metadata.

UI blocks likely to need database-driven content:

- Users, trials, subscriptions, licenses, devices, organizations, org members, audit log.
- Contact form submissions if not handled entirely by third-party form provider.
- Blog/docs if CMS-backed.
- Release/version history if not static.

UI blocks likely to need CMS management:

- Blog.
- Docs.
- FAQ.
- Legal copy if legal needs non-developer editing.
- Marketing copy and translations.
- Press kit assets.

UI blocks likely to need authentication state:

- Login/signup.
- Account dashboard.
- Billing/subscription.
- Devices and shares.
- Org admin.
- Staff admin.
- Download gating if adopted.

UI blocks likely to need user role / permission:

- Org Admin routes: org_owner, org_admin, org_operator, org_viewer, org_auditor.
- Enterprise policies, SSO, SIEM export.
- Staff Admin roles: SuperAdmin, Support, Billing, Engineer, ReadOnly.
- Share viewer role: viewer vs operator.

UI blocks likely to need form validation / submission state:

- Email OTP request/verify.
- Contact form.
- Enterprise sales form.
- Newsletter/notify form.
- Device rename.
- Org invite member.
- Role assignment.
- Billing portal redirect.
- Share create/revoke.
- Staff support actions.

UI blocks to plan as static first:

- Home marketing content.
- Product overview.
- Pricing table display before active checkout.
- Download requirements and vendor notice.
- Download placeholder/external-link area.
- Docs and FAQ.
- About.
- Privacy and Terms after legal approval.
- Security overview with conservative claims.

UI blocks needing backend confirmation before detailed design:

- Production base URLs and domain/session split between new UI and old Next.js backend.
- Stripe Dashboard metadata, Tax, Portal, webhook canonical URL, and full E2E status.
- Account dashboard IA beyond email/tier/subscription/billing/devices/logout.
- Org Admin launch scope.
- Staff Admin launch scope.
- Share creation UI and exact API/token flow.
- Live device row fields and states.
- Contact/sales form destination.
- CMS/static content choice.
- Analytics/telemetry event naming and consent flow.
- Final Download artifact hosting, `latest.json`, version metadata, and release file handling before launch. These do not block UI style/wireframe.
