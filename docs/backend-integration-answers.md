# Backend Integration Answers

Source: old backend repo `c:\Temp\easecity-clean2` actual code and settings.
Scope: answers for `docs/open-questions.md` section `6. Backend Integration Questions` only.
Generated: 2026-05-18.

Status labels:

- **Implemented**: present in old backend code.
- **Configured by env**: code supports it, actual production value must come from environment/ops.
- **Planned / docs only**: appears in docs or roadmap, not implemented in old backend route code.
- **Needs confirmation**: cannot be proven from repository code/settings.

## 6. Backend Integration Questions

1. **Will the new UI definitely connect to an existing old backend later, or is the backend described in the source files still to be built?**

   The new UI should plan to connect to an existing old backend later. The old backend is a real Next.js 14 App Router app with implemented API routes, Prisma/PostgreSQL schema, NextAuth, EC-Share license JWTs, Stripe checkout/webhook code, contact form, chat route, and admin routes. However, some roadmap items such as live host heartbeat, share-token creation, browser viewer/WebRTC, WorkOS SSO, and org admin are still planned/docs-only.

2. **If connecting to old backend, which old backend/API/database/auth details should be provided later?**

   Provide the deployed base URL/origin, the `/api/v1` desktop API prefix, standard response envelope, auth mode per surface, required environment variables, Stripe price IDs, and database-backed dashboard fields. Key backend details:

   - Framework: Next.js 14 App Router, TypeScript.
   - Database: PostgreSQL via Prisma, singleton client at `src/lib/db.ts`.
   - API envelope: most implemented routes return `{ success, data, meta }` or `{ success, error, meta }`.
   - Web auth: NextAuth JWT session.
   - Desktop/native auth: Bearer EC-Share license JWT.
   - Payments: Stripe Checkout/Billing Portal via server actions, Stripe webhook handler with database idempotency.
   - Email: Resend for OTP/contact email.
   - Rate limiting/JWT revocation: Upstash Redis when configured, in-memory fallback for local/dev.

3. **Is `API_CONTRACT.md` the canonical future API, or are there existing backend endpoints that differ?**

   `docs/API_CONTRACT.md` is the closest canonical contract for desktop-facing identity, licensing, account, download, and subscription APIs. Existing code mostly follows it for implemented `/api/v1/*` endpoints. Treat actual old backend code as final truth where docs and code differ. The contract also contains future/planned items that are not implemented yet.

4. **Should older endpoint names in `PRODUCT_ROADMAP.md` be treated as superseded by `API_CONTRACT.md`?**

   Yes for implemented desktop/backend integration. The active implemented prefix is `/api/v1/*`. Older or roadmap-only endpoint names should not be used unless they match code or are reconfirmed. For future share work, there is still naming drift in docs (`/api/v1/share/create`, `/api/v1/ec-share/share/create`, `share.easecity.hk/api/share/create`), so share endpoints need confirmation before UI implementation.

5. **Is there already an authentication system, or will email OTP be implemented fresh?**

   Authentication already exists.

   - Web app auth: NextAuth credentials + optional Google OAuth, JWT sessions.
   - Native EC-Share auth: implemented email OTP request/verify plus password register/login.
   - OTP tables and code exist: `EmailOtpChallenge`, `POST /api/v1/auth/email/request-otp`, `POST /api/v1/auth/email/verify-otp`.

6. **Are Google OAuth, 2FA, SSO, and WorkOS in scope for launch or later milestones only?**

   - Google OAuth: implemented for web NextAuth when `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are configured. Native Google OAuth callback is docs-only/deferred.
   - 2FA: not implemented in old backend.
   - SSO/WorkOS: planned for Enterprise/M4 only; not implemented.

7. **Are user roles already implemented anywhere: user, org_owner, org_admin, org_operator, org_viewer, org_auditor, staff roles?**

   Partially.

   - Staff/global roles are implemented as `User.role`: `SUPER_ADMIN`, `ADMIN`, `MEMBER`.
   - Permission helpers exist in `src/lib/permissions.ts`.
   - Admin APIs enforce `ADMIN` / `SUPER_ADMIN`.
   - Organization membership table exists with string roles such as `org_owner`, `org_admin`, `org_operator`, `org_viewer`, `org_auditor`.
   - Org admin APIs and full org role enforcement are not implemented in the discovered route set.

8. **Is `account.easecity.hk` required for the first UI release?**

   Not required by current implemented backend routes. The old app currently serves dashboard pages under `/dashboard` and admin under `/admin` on the same Next.js app. `account.easecity.hk` is a documented future/cross-product architecture decision, but not enforced by current backend code.

9. **Which dashboard surfaces are launch-critical: User Dashboard, Staff Admin, Org Admin?**

   Based on implemented backend:

   - User Dashboard: partially implemented and relevant for launch; account/device/subscription data is available via `GET /api/v1/account/me`, and web dashboard pages exist.
   - Staff Admin: implemented enough for internal use: stats and user update APIs exist.
   - Org Admin: not implemented as a backend surface yet; should be later milestone/planned.

10. **Can marketing pages be fully static before auth/payment backend is ready?**

   Yes. Marketing pages can be static. Dynamic integrations currently needed only for contact form, auth/dashboard, Stripe checkout/portal, chat, download manifest discovery, and account/license APIs.

11. **Which CTAs should work immediately, and which can be placeholder/static links?**

   Immediately workable if backend/env is deployed:

   - Contact form: `POST /api/contact`.
   - Login/register web routes: NextAuth + `/api/auth/register`.
   - Pricing checkout buttons: server actions in `src/actions/stripe.ts` if Stripe env and price IDs are set.
   - Billing portal: server action if user has `stripeCustomerId`.
   - Download manifest: `GET /api/v1/download/latest-manifest`.

   Placeholder/static until future work:

   - Share link creation.
   - Open in browser/WebRTC.
   - Live device list.
   - Org admin.
   - WorkOS/Enterprise SSO.
   - SIEM export/on-prem admin setup.

12. **What is the Stripe account status?**

   Needs confirmation from ops/founder. The old backend has Stripe integration code and required env checks, but repository code does not prove whether the live Stripe account is fully configured.

13. **Are Stripe test-mode keys available to the web team?**

   Needs confirmation. The code expects `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, and `STRIPE_WEBHOOK_SECRET`, but actual key availability is not visible in committed files.

14. **Have Stripe products/prices been created?**

   Needs confirmation from Stripe Dashboard or env. Code expects Price IDs and includes a verification script, but committed code does not contain actual `price_...` values.

15. **What are the final Stripe price IDs for Pro/Business/Enterprise?**

   The final values are configured by environment variables, not hardcoded in the repo:

   - `NEXT_PUBLIC_STRIPE_PRO_MONTHLY_PRICE_ID`
   - `NEXT_PUBLIC_STRIPE_PRO_ANNUAL_PRICE_ID`
   - `NEXT_PUBLIC_STRIPE_BUSINESS_MONTHLY_PRICE_ID`
   - `NEXT_PUBLIC_STRIPE_BUSINESS_ANNUAL_PRICE_ID`
   - `NEXT_PUBLIC_STRIPE_ENTERPRISE_ANNUAL_PRICE_ID`

   Legacy fallback env names are still accepted temporarily: `NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID`, `NEXT_PUBLIC_STRIPE_PRO_PRICE_ID`, `NEXT_PUBLIC_STRIPE_BIZ_PRICE_ID`.

16. **Is Stripe Customer Portal configured?**

   Code supports Customer Portal via `stripe.billingPortal.sessions.create`, but actual Stripe Dashboard portal configuration needs confirmation.

17. **What is the Stripe webhook endpoint and signing secret strategy?**

   Implemented webhook handler validates the raw body with `STRIPE_WEBHOOK_SECRET`. There are two POST entrypoints calling the same handler:

   - `/api/payment/webhook`
   - `/webhooks/stripe`

   Pick one canonical production endpoint and configure Stripe to send there. Webhook idempotency is stored in the `StripeWebhookEvent` table by Stripe event ID.

18. **Will Checkout routes be `/checkout/pro`, `/checkout/pro-annual`, `/checkout/business`, `/checkout/business-annual`, or something else?**

   Current old backend does not implement route-based checkout URLs. Checkout is triggered by server actions (`createCheckoutSession`, `getCheckoutSessionUrl`) that accept a Stripe Price ID and redirect/return the Stripe Checkout URL. The deprecated REST route `/api/payment/create-session` returns `410`.

19. **Which provider will send OTP emails: SendGrid, Postmark, SES, or another?**

   Resend is implemented. The backend uses `RESEND_API_KEY` and `AUTH_EMAIL_FROM`. In non-production without `RESEND_API_KEY`, OTP request may return `dev_otp`; production should configure Resend.

20. **What is the JWT key rotation schedule?**

   Docs mention annual rotation and the current/default key ID is `2026a`, but code does not enforce a rotation schedule. The signing key is `LICENSE_JWT_PRIVATE_KEY_PEM`; public JWKS is exposed at `GET /api/v1/license/jwks`.

21. **Where will revoked JWT deny-list data live: Redis, Postgres, or another store?**

   Upstash Redis. Revoked JWTs are stored as SHA-256 token digest keys with TTL until JWT expiry. If Upstash env is missing, revocation is a no-op in local/dev.

22. **How will rate limiting be stored: in-process, Redis, Cloudflare, or another provider?**

   Upstash Redis when `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are configured; otherwise in-process memory Map. Production should use Redis because in-memory limits are per instance.

23. **Which hosting stack is expected: Fly.io, Railway, Vercel, AWS, or other?**

   The implemented backend is a Next.js app and docs/settings indicate Vercel is the expected web/backend deployment target. Roadmap docs separately mention Fly.io for future `share.easecity.hk` signaling and DigitalOcean for coturn, but those are future share infrastructure, not current implemented backend routes.

24. **Which database provider is expected: Supabase, Neon, RDS, or other Postgres?**

   The code requires PostgreSQL through Prisma using `DATABASE_URL` and `DIRECT_URL`. The specific provider is not fixed in code. Docs mention options such as Supabase/Render/Neon-style Postgres; provider choice needs confirmation.

25. **Does the new UI have technical stack limits because of future old-backend integration?**

   The new UI should be able to call JSON HTTP APIs, preserve cookie/session support for NextAuth web flows if sharing origin/session, and support server-side Stripe actions or an equivalent backend bridge. If the new UI is a separate app/origin, CORS/session/domain strategy must be confirmed before implementing authenticated dashboard flows.

26. **Is there a required URL structure that must match old backend routes?**

   For integration, yes:

   - Desktop/native API: `/api/v1/*`.
   - Web auth: `/api/auth/*`, `/login`, `/register` in the old app.
   - Current old app dashboard: `/dashboard`.
   - Current old app staff admin: `/admin`.
   - Future architecture docs prefer `account.easecity.hk` for user/org dashboard and `api.easecity.hk` for API, but current code is not structured as a separate account app.

27. **Which pages need dynamic database content on day one?**

   If included in first release:

   - Account/dashboard page showing user license/subscription/trial/devices.
   - Dashboard settings/billing portal entry.
   - Staff admin stats/users if staff admin is in scope.
   - Contact submissions/admin contacts if staff workflows are in scope.

   Marketing, pricing display, docs, legal, about, security, and static download page can be static except for CTA integrations.

28. **Which pages can be static prototypes?**

   Home, product/EC-Share overview, pricing layout, docs, legal, about, security, blog/press, comparison pages, Enterprise/on-prem/SSO messaging, org admin previews, live device list previews, and browser viewer previews can be static prototypes until backend endpoints are confirmed.

29. **Does Contact need to submit to HubSpot, Plain, Crisp, email, or custom backend?**

   Current old backend uses a custom backend route: `POST /api/contact`. It writes to `ContactSubmission` in Postgres and optionally sends email via Resend to `CONTACT_EMAIL_TO` or fallback `hello@easecity.com`. No HubSpot/Plain/Crisp integration is implemented.

30. **Does Newsletter / macOS/Linux notify need a provider or database table?**

   No newsletter or notify table/provider was found in the implemented Prisma schema/routes. This needs a new decision and likely a new table or external provider.

31. **Does Blog/Docs need a CMS, static MDX, MkDocs, Docusaurus, or another system?**

   No backend CMS exists in the old project. Treat Blog/Docs as static content unless a CMS is chosen later.

32. **Does Download need signed URLs, direct CDN links, checksum API, or update manifest integration?**

   Current backend exposes update manifest discovery, not signed URLs. `GET /api/v1/download/latest-manifest` returns:

   - `manifest_url`
   - `platform: "windows"`
   - `channel`
   - schema note saying the actual manifest JSON is hosted at `manifest_url`

   Default manifest URL is `https://dl.easecity.hk/ec-share/windows/stable/latest.json`. The desktop updater owns version/checksum/installer fields inside that opaque manifest.

33. **Does signup require device fingerprint from the desktop app, the browser, or both?**

   Native `/api/v1/auth/*` signup/login/OTP requires a 64-character SHA-256 `device_fingerprint`, so desktop app signup requires device fingerprint. Browser `/api/auth/register` does not require device fingerprint and creates a web account without issuing an EC-Share license JWT.

34. **How should trial signup from website connect to first app launch?**

   Current implemented code starts a trial when a native auth flow issues an EC-Share license for a device fingerprint. Website-only registration does not start a device-bound trial in the same way. Best current integration path: website CTA can create/sign in the account, but first app launch should complete native OTP/login/register with `device_fingerprint` to issue `license_jwt` and start/resolve the trial.

35. **Will users be able to start trial entirely on web before installing desktop?**

   Not with the current implemented backend semantics. Trial entitlement is tied to user plus device fingerprint through native auth/license issuance. A web-only pre-install trial would require new backend behavior or a handoff token.

36. **What data does Account Dashboard need to show in the first release?**

   Implemented `GET /api/v1/account/me` returns:

   - `user_id`
   - `email`
   - `tier`
   - `seats`
   - `subscription`: Stripe subscription ID, status, cancel-at-period-end, current period end
   - `trial`: started/expires timestamps
   - `devices`: fingerprint, nickname, last seen timestamp

   Current backend also supports device rename and delete by fingerprint.

37. **Does live device list require `POST /v1/host/heartbeat` and `GET /v1/account/devices/live` at launch, or only M3?**

   Only M3/planned. Current implemented route is `POST /api/v1/license/heartbeat`, which only updates licensed machine `lastSeenAt`. It does not publish live reachable endpoints or Android device rows. `POST /api/v1/host/heartbeat` and `GET /api/v1/account/devices/live` are docs-only/planned.

38. **Are `ec-share://` protocol links confirmed for web dashboard design?**

   Confirmed in roadmap/docs as a future M3 decision, but not implemented in old backend routes. It is acceptable to design as a planned state, but not as launch-critical backend behavior.

39. **Should "Open in browser" be hidden until WebRTC/browser viewer ships?**

   Yes. Browser viewer/WebRTC is M3/planned and no implemented backend/share route was found. Hide or mark disabled until share token creation and `share.easecity.hk` viewer exist.

40. **Does share token creation use `/api/share/create`, `/v1/share/create`, `/ec-share/share/create`, or another canonical path?**

   Not implemented. Docs disagree across files. `API_CONTRACT.md` says product-specific endpoints should use `/api/v1/ec-share/*`; `WEB_TEAM_TASKS.md` mentions `/api/v1/share/create`, `/api/v1/share/create-native`, and older `/api/share/create`; `SHARE_ARCHITECTURE.md` mentions `share.easecity.hk/api/share/create`. This must be confirmed before implementation.

41. **Does Staff Admin need to be designed in the same UI project or separate isolated app as source recommends?**

   Current old backend serves staff admin under `/admin` in the same Next.js app and protects it with NextAuth role checks. Future docs mention `admin.easecity.hk`, but code does not require a separate app today. For the new UI, staff admin can be designed separately or deferred; if implemented now, it must preserve `ADMIN` / `SUPER_ADMIN` protection.

42. **Are audit log retention and SIEM export backend details known?**

   Partially. `AuditLog` table exists and user update admin action writes audit logs. Business/Enterprise retention and SIEM export are docs/planned only; no SIEM integration route was found.

43. **Is on-prem Enterprise deployment only a sales/security page topic for now, or does UI need admin setup screens?**

   Sales/security page topic for now. Old backend has no on-prem admin setup APIs/screens in the discovered implemented routes.

44. **Are there any existing backend constraints around localization, currency, tax, or subscriptions?**

   Constraints from current backend:

   - Currency: Stripe/order currency defaults to USD in `Order`; pricing code is Stripe Price ID driven.
   - Tax: no implemented Stripe Tax UI/API behavior found, though roadmap docs mention Stripe Tax.
   - Subscriptions: current active product is `ec_share`; tiers map to `pro`, `business`, `enterprise`; `Subscription` stores `stripePriceId`, `tier`, `seats`, status, trial/current period dates.
   - Localization: backend responses are English-coded; frontend i18n is separate.

45. **Which backend integrations must wait for old backend information before design or development?**

   Must wait or be confirmed before development:

   - Production base URLs and domain split (`easecity.hk`, `api.easecity.hk`, `account.easecity.hk`).
   - CORS/session strategy if new UI is separate from the old Next.js app.
   - Actual Stripe account status, test/live keys, price IDs, portal setup, webhook canonical URL.
   - Share token endpoint names and payloads.
   - Live device list/host heartbeat endpoints.
   - Org admin endpoints and org role enforcement.
   - WorkOS/SSO.
   - SIEM export/audit retention.
   - Newsletter/notify provider.
   - CMS choice for Blog/Docs, if needed.

46. **Which backend-backed features should be explicitly marked "Possible / Needs confirmation" in public planning until confirmed?**

   Mark these as possible/needs confirmation:

   - `account.easecity.hk` launch requirement.
   - Web-only trial start before desktop install.
   - Browser viewer / "Open in browser".
   - Live device list in web dashboard.
   - `ec-share://` one-click open from dashboard.
   - Share token creation route and invite-share flow.
   - Org admin dashboard.
   - WorkOS/SSO.
   - Enterprise SIEM export.
   - On-prem admin setup.
   - Multi-currency/HKD/EUR/GBP pricing and tax handling.
   - Newsletter/macOS/Linux notify.
   - CMS-backed Blog/Docs.
   - Any claim that Stripe products/prices/portal/webhooks are production-ready before ops confirms Stripe Dashboard setup.
