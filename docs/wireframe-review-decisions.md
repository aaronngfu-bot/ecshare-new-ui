# Wireframe Review Decisions

## 1. Purpose

This document converts low-fidelity wireframe assumptions into explicit human review decisions.

Clarifications:

- This is a review and decision document.
- This is not implementation.
- This is not final visual design.
- This is not `/DESIGN.md`.
- This must be reviewed before moving forward.

## 2. Current Status Summary

- Low-fidelity wireframes are complete.
- Home and Download layouts exist conceptually.
- CTA states are represented.
- Language switcher variants exist.
- Platform display variants exist.
- Several blockers remain unresolved before implementation planning.

## 3. Decision Table

| Decision area | Current status | Options | Recommended M1 choice | Why | Impact if delayed | Final human decision | Status |
|---|---|---|---|---|---|---|---|
| Routing model | Confirmed for M1 concept | Simple routes / localized routes / single-page anchors | Localized route model using `[locale]/` and `[locale]/download` placeholders | Supports English + Traditional Chinese, SEO, sharing | Exact route names can be finalized later | Localized conceptual placeholders accepted | Confirmed |
| Home route | Conceptual placeholder confirmed | `/`, `/en`, `/zh-hk`, `[locale]/` | `[locale]/` placeholder | Keeps route flexible until implementation | Exact route name still needed later | `[locale]/` conceptual placeholder accepted | Confirmed |
| Download route | Conceptual placeholder confirmed | `/download`, `/en/download`, `/zh-hk/download`, `[locale]/download` | `[locale]/download` placeholder | Keeps locale model consistent | Exact route name still needed later | `[locale]/download` conceptual placeholder accepted | Confirmed |
| Language switcher behavior | Confirmed | UI state / route-based / browser detect | Route-based switcher | Better shareability and SEO | Implementation detail can wait | Route-based language switcher accepted | Confirmed |
| Default language | Confirmed | English / Traditional Chinese | English | Source docs and draft copy are English-first | Content QA can still include Traditional Chinese | English accepted | Confirmed |
| Download target behavior | Confirmed policy | Real link / coming soon / notify / external link | Real links only if confirmed; otherwise honest Coming Soon placeholder | Preserves user trust | Real target still needed before launch | Policy accepted | Confirmed |
| Placeholder download behavior | Confirmed | Disabled / coming soon / notify / contact | Disabled / coming-soon CTA with clear explanation | Safest if no real file exists | Exact final copy can refine later | Disabled / coming-soon accepted | Confirmed |
| Supported platform display | Confirmed policy | Windows only / generic / coming soon platforms / hidden | Show Windows primary card only if Windows support is confirmed; hide unconfirmed platforms | Avoids fake platform availability | Windows support still must be confirmed before launch | Policy accepted | Confirmed |
| Platform auto-detection | Not planned | Include / exclude | Exclude | Reduces scope and complexity | None for M1 | Excluded | Not in M1 scope |
| Coming Soon state | Confirmed if no real link | Disabled / info panel / notify | Disabled CTA + clear explanation | Honest and accessible | Required if no real target | Accepted | Confirmed |
| Notify Me scope | Confirmed deferred | Include / exclude / defer | Defer from M1 | Avoids form/backend dependency | No email capture | Deferred | Confirmed |
| Sticky mobile CTA | Confirmed omitted first version | Use if real link / omit / notify only | Omit in first final visual mockups | Avoids aggressive conversion UX | Can revisit later | Omit first version | Confirmed |
| Release metadata source | Confirmed policy | Static / external release source / custom API | Omit unless real data exists | Avoids fake version data | Metadata can be added when real | Omit unless real | Confirmed |
| Analytics scope | Confirmed deferred | None / third-party / custom backend | Do not decide or implement during visual spec phase | Avoids premature tracking decisions | Event names undefined | Deferred | Confirmed |
| Final content approval | Unresolved | Approve now / approve after mockups | Approve after low-fi review | Copy may change with layout | Implementation content blocked | TBD | Needs confirmation |

## 4. Routing Decision

### Option A: Simple routes

- Home: `/`
- Download: `/download`

Pros:

- Simple and fast.
- Easy to explain.
- Good if language switching is state-based.

Cons:

- Less clear for bilingual SEO.
- Harder to share a specific language version.
- Language state may depend on browser/session behavior.

Wireframe impact:

- Routes appear as simple page names.

Implementation impact:

- Simpler route setup.

SEO/shareability impact:

- Weaker for distinct English and Traditional Chinese pages.

M1 recommendation:

- Not preferred if M1 truly supports two locales.

What must be confirmed:

- Whether language is state-only and whether SEO matters for both locales.

### Option B: Localized routes

- English Home: `[en]/`
- Traditional Chinese Home: `[zh-hk]/`
- English Download: `[en]/download`
- Traditional Chinese Download: `[zh-hk]/download`

Pros:

- Clear for sharing.
- Better for SEO.
- Easier to reason about page state.
- Fits M1 bilingual requirement.

Cons:

- More route decisions needed.
- Requires canonical/default route behavior.

Wireframe impact:

- Use `[locale]/...` placeholders.

Implementation impact:

- Requires locale route structure later.

SEO/shareability impact:

- Strongest option.

M1 decision:

- Confirmed conceptually: use localized route model with `[locale]/` and `[locale]/download` placeholders.

What must be confirmed:

- Exact locale segments, root redirect behavior, canonical URLs.

### Option C: Single-page landing page with anchor navigation only

Pros:

- Simplest user flow.
- Minimal routing.

Cons:

- Download page is confirmed as an MVP page, so this conflicts with current scope.
- Weak for dedicated Download conversion.
- Poor fit for bilingual routing and launch readiness.

Wireframe impact:

- Would remove separate Download page structure.

Implementation impact:

- Simpler but misaligned with MVP.

SEO/shareability impact:

- Weak for Download-specific sharing.

M1 recommendation:

- Not recommended.

What must be confirmed:

- Only relevant if Download page scope is reversed.

## 5. Language Switcher Decision

### Option A: UI state switcher only

Pros:

- Simple route model.
- Can work for low-complexity sites.

Cons:

- Less shareable.
- Less SEO-clear.
- Needs state/persistence behavior.

Wireframe impact:

- Same route, content swaps in place.

Implementation impact:

- Requires client/server state decision.

Accessibility impact:

- Must announce language changes clearly.

SEO impact:

- Weaker than route-based localized pages.

M1 recommendation:

- Not preferred.

What must be confirmed:

- Whether SEO/shareability can be deprioritized.

### Option B: Route-based language switcher

Pros:

- Shareable localized URLs.
- Better SEO clarity.
- Clearer page state.

Cons:

- Requires routing decisions.

Wireframe impact:

- Show `[locale]/...` routes and language switcher in navbar/mobile/footer.

Implementation impact:

- Requires localized routes.

Accessibility impact:

- Straightforward if links are labeled clearly.

SEO impact:

- Strongest option.

M1 decision:

- Confirmed: use route-based language switcher.

What must be confirmed:

- Default locale, route naming, root redirect/canonical behavior.

### Option C: Browser language detection with manual override

Pros:

- User-friendly if implemented carefully.
- Can select language automatically.

Cons:

- Can surprise users.
- Still needs manual override.
- Adds behavior complexity.

Wireframe impact:

- Same as language switcher, with optional detection note.

Implementation impact:

- More logic and QA.

Accessibility impact:

- Must not unexpectedly change language without clear control.

SEO impact:

- Depends on routing choice.

M1 recommendation:

- Defer detection; manual route-based switcher is safer.

What must be confirmed:

- Whether browser detection is desired later.

Default language decision:

- Confirmed: English.

Label behavior:

- English label: `English`.
- Traditional Chinese label: `繁體中文`.

Placement:

- Desktop: navbar near Download CTA but lower priority.
- Mobile: inside menu.
- Footer: backup access.

## 6. Download Target / Placeholder Decision

### Option A: Real download links exist for confirmed platforms

Pros:

- Best conversion path.
- Clear user action.

Cons:

- Requires launch-ready artifact, URL, version, and QA.

User trust impact:

- Strong if metadata is accurate.

Conversion impact:

- Strongest.

Backend dependency:

- Link/artifact readiness required, but no app integration required for static link.

Wireframe impact:

- Active Download CTA.

Implementation impact:

- Requires final URL.

M1 recommendation:

- Use if real link is confirmed.

What must be confirmed:

- Real download URL, file name, version, checksum if shown.

### Option B: Coming Soon / disabled placeholder CTA

Pros:

- Honest.
- No fake download behavior.
- Safe before artifact readiness.

Cons:

- Lower conversion.

User trust impact:

- Good if transparent.

Conversion impact:

- Lower until real target exists.

Backend dependency:

- None.

Wireframe impact:

- Disabled or coming-soon CTA state.

Implementation impact:

- Simple.

M1 decision:

- Confirmed: if no real link exists, use an honest disabled / coming-soon placeholder CTA with clear explanation.

What must be confirmed:

- Exact wording and whether CTA is disabled.

### Option C: Notify Me / waitlist CTA

Pros:

- Captures interest when no real download exists.

Cons:

- Adds form, consent, storage/provider decisions.
- Can distract from Download.

User trust impact:

- Good only if privacy copy is clear.

Conversion impact:

- Medium, but not actual download conversion.

Backend dependency:

- Requires backend or third-party form service.

Wireframe impact:

- Adds form or secondary CTA.

Implementation impact:

- Additional work.

M1 decision:

- Confirmed: defer Notify Me from M1.

What must be confirmed:

- Whether Notify Me is in M1 and where data goes.

### Option D: External release page link if direct files are not ready

Pros:

- Can provide a real temporary path.

Cons:

- External destination can reduce trust if unclear.
- Needs link QA.

User trust impact:

- Depends on source clarity.

Conversion impact:

- Better than disabled placeholder if link is reliable.

Backend dependency:

- None if external static link.

Wireframe impact:

- External-link label and support copy.

Implementation impact:

- Requires final external URL.

M1 recommendation:

- Acceptable if source is safe and clearly labeled.

What must be confirmed:

- External URL and wording.

Important rule:

- Real download targets remain Needs confirmation unless explicitly confirmed in docs.

## 7. Platform Display Decision

### Option A: Show specific platform cards only if confirmed

Pros:

- Clear and trustworthy.
- Avoids unsupported platform confusion.

Cons:

- May look sparse if only one platform.

Trust impact:

- Strong.

Wireframe impact:

- One Windows card plus optional confirmed cards.

Implementation impact:

- Low.

M1 decision:

- Confirmed policy: show specific platform cards only if confirmed. Show Windows as primary only if Windows support is confirmed; hide other platforms unless confirmed.

What must be confirmed:

- Final platform list.

### Option B: Show generic availability cards

Pros:

- Useful while platform support is unknown.

Cons:

- Less concrete.

Trust impact:

- Medium.

Wireframe impact:

- Generic "Download availability" card.

Implementation impact:

- Low.

M1 recommendation:

- Use only if Windows card cannot be confirmed.

What must be confirmed:

- Whether generic state is acceptable.

### Option C: Show Coming Soon platform cards

Pros:

- Signals future platform intent.

Cons:

- Can distract from Windows Download.
- May create expectations.

Trust impact:

- Medium if labeled clearly.

Wireframe impact:

- Adds secondary disabled cards.

Implementation impact:

- Low, unless Notify Me is added.

M1 recommendation:

- Defer unless approved.

What must be confirmed:

- Which platforms can be shown as coming later.

### Option D: Hide platform-specific cards until release is real

Pros:

- Avoids fake platform details.

Cons:

- Download page loses clarity.

Trust impact:

- Mixed.

Wireframe impact:

- Hero CTA becomes main download area.

Implementation impact:

- Low.

M1 recommendation:

- Not preferred; platform clarity is important.

What must be confirmed:

- Whether platform ambiguity is acceptable.

Metadata fields:

- Platform name: Needs confirmation.
- Version: Needs confirmation.
- File size: Needs confirmation.
- Release date: Needs confirmation.
- Compatibility: partially defined, still confirm final.
- Checksum: Needs confirmation.
- Status: Recommended / Coming soon / Unavailable / External / Placeholder.

## 8. Sticky Mobile CTA Decision

### Option A: Sticky mobile Download CTA only when real download exists

Pros:

- Strong conversion.
- Clear when action is real.

Cons:

- Can feel aggressive.
- Needs careful accessibility and safe area handling.

UX impact:

- Useful on long pages.

Accessibility impact:

- Must not obscure content or trap focus.

Trust impact:

- Good if real; poor if placeholder.

M1 recommendation:

- Consider later, not first mockup.

### Option B: Do not use sticky CTA in M1

Pros:

- Cleaner, less aggressive.
- Avoids placeholder confusion.
- Reduces mobile complexity.

Cons:

- Less persistent conversion pressure.

UX impact:

- Safer first pass.

Accessibility impact:

- Lower risk.

Trust impact:

- Stronger if download state is not final.

M1 decision:

- Confirmed: do not use sticky CTA in first M1 final visual mockups.

### Option C: Sticky CTA for Notify Me only

Pros:

- Captures interest without real download.

Cons:

- Feels like waitlist-first, not download-first.
- Requires form scope.

UX impact:

- Potentially distracting.

Accessibility impact:

- Needs form handling.

Trust impact:

- Depends on consent clarity.

M1 recommendation:

- Not recommended unless Notify Me is confirmed.

## 9. Notify Me Decision

- If included, it requires backend or third-party form service.
- If excluded, no email collection.
- If deferred, CTA should not collect emails.

Recommended M1 scope:

- Defer Notify Me unless the human reviewer explicitly wants it.

Reason:

- Download is the primary goal, and Notify Me adds backend/privacy scope.

## 10. Release Metadata Decision

### Option A: Static metadata in frontend

Pros:

- Simple.
- Good if release values are stable.

Cons:

- Manual updates.
- Risk of stale data.

Backend dependency:

- None.

Maintenance impact:

- Manual.

M1 decision:

- Confirmed policy: omit release metadata unless real values exist. Do not invent version, file size, release date, or checksum.

### Option B: External release source such as GitHub Releases

Pros:

- Can centralize release notes.

Cons:

- External dependency.
- Needs link/source decision.

Backend dependency:

- None if linked externally.

Maintenance impact:

- Moderate.

M1 recommendation:

- Phase 2 or launch-readiness decision.

### Option C: Custom backend API

Pros:

- Dynamic and controlled.

Cons:

- Backend work.
- Not needed for wireframes.

Backend dependency:

- Required.

Maintenance impact:

- Higher.

M1 recommendation:

- Not in M1 UI scope.

Do not implement API or backend.

## 11. Analytics Decision

### Option A: No analytics in M1

Pros:

- Simplest.
- Lowest privacy/compliance risk.

Cons:

- No conversion data.

Privacy impact:

- Lowest.

Implementation impact:

- None.

M1 decision:

- Confirmed: do not decide or implement analytics during visual spec phase.

### Option B: Frontend-only third-party analytics

Pros:

- Useful conversion insight.

Cons:

- Consent/privacy decisions.
- Vendor choice needed.

Privacy impact:

- Medium.

Implementation impact:

- Low to medium.

M1 recommendation:

- Needs confirmation.

### Option C: Custom analytics backend

Pros:

- Full control.

Cons:

- Backend work and scope creep.

Privacy impact:

- Depends on implementation.

Implementation impact:

- High.

M1 recommendation:

- Not recommended for M1.

Do not implement analytics.

## 12. Recommended M1 Decision Set

All items below are confirmed M1 visual-spec decisions unless a note says otherwise:

- Routing: localized route model using `[locale]/` and `[locale]/download` as conceptual placeholders.
- Language switcher: route-based switcher in navbar, mobile menu, and footer backup.
- Default language: English.
- Download target: real links only if confirmed; otherwise honest Coming Soon placeholder.
- Placeholder behavior: disabled / coming-soon CTA with clear text.
- Platform display: Windows primary card only if Windows support is confirmed; hide unconfirmed platforms.
- Sticky mobile CTA: omit in first final visual mockups.
- Notify Me: defer from M1.
- Release metadata: omit unless real data exists; do not invent values.
- Analytics: do not decide or implement during visual spec phase.
- Backend: no backend planned for M1 by default.

## 13. Human Review Checklist

- [ ] Is the Home page route confirmed?
- [ ] Is the Download page route confirmed?
- [ ] Should language switching use routes or UI state?
- [ ] What is the default language?
- [ ] Are real download links available?
- [ ] If not, should the CTA be Coming Soon, Notify Me, external link, or contact/support?
- [ ] Which platforms are confirmed?
- [ ] Should unsupported platforms be hidden or shown as Coming Soon?
- [ ] Should mobile sticky CTA be enabled?
- [ ] Is Notify Me in M1?
- [ ] Is analytics in M1?
- [ ] Is backend excluded from M1?

## 14. Decisions Required Before Next Phase

### A. Before Final Visual Mockups

- Routing placeholders acceptable or exact routes confirmed.
- Language switcher placement approved.
- Download placeholder vs active state selected.
- Platform display approach selected.

### B. Before `/DESIGN.md`

- Theme and color usage accepted.
- Component style direction accepted.
- CTA state behavior accepted.
- Reference influence accepted.

### C. Before Implementation Plan

- Final routing.
- Language switcher behavior.
- Download target behavior.
- Platform support list.
- Placeholder behavior.
- Analytics scope.

### D. Before UI Implementation

- Final content approval.
- Final bilingual copy.
- Real download URL or approved placeholder behavior.
- Accessibility expectations.
- Launch-readiness dependencies.

## 15. Recommended Next Step

Recommended:

- Human reviewer answers the checklist first.

Then:

- If most blockers are confirmed, proceed to final visual mockups or a visual spec.
- If blockers remain, update wireframe assumptions.
- Do not proceed to implementation plan or `/DESIGN.md` until core behavior is confirmed.
