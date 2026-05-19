# M1 MVP Scope

This scope supports a fresh UI redesign for the new EC-Share website. It must not continue or preserve the old project's visual direction.

## 1. Purpose

M1 website purpose:

- Present EC-Share clearly as "Android device mirroring for teams."
- Build trust through clear product, platform, security, legal, and support messaging.
- Guide users toward the primary Download CTA.
- Support English + Traditional Chinese as MVP locale scope.
- Prepare for a new polished, modern, conversion-focused UI direction.
- Avoid legacy UI continuation. Old project references, if used later, may only inform product logic, content, or feature behavior, not visual design.

## 2. Confirmed Decisions

- M1 supports English + Traditional Chinese.
- M1 includes a Download page.
- M1 includes a primary Download CTA.
- Download implementation is static/placeholder/external-link based for now.
- Do not implement `dl.easecity.hk` integration now.
- Do not implement `latest.json` now.
- Do not implement artifact pipeline now.
- Download infrastructure is backend/ops/launch readiness, not UI/MVP implementation.
- M1 UI should prioritize Home and Download first.
- This is a fresh UI direction. Do not reuse old layout patterns, spacing scale, component styling, color palette, or interaction patterns unless explicitly approved.

## 3. Assumptions and Needs Confirmation

| Item | Current assumption | Why it matters for UI | Status |
|---|---|---|---|
| Windows primary platform | Windows is treated as primary for planning, based on docs emphasizing Windows download, but confirm before final UI. | Affects Download CTA wording, platform selector, requirements, and page hierarchy. | Assumption / Needs confirmation |
| Routing strategy | Use route placeholders such as `[locale]/download` until final routing is chosen. | Affects navigation, language switching, SEO, and page blueprints. | Needs confirmation |
| Language switcher | Reserve space/pattern for language access, especially on mobile. | Affects header, footer, mobile menu, and layout density. | Needs confirmation |
| Download target | Use placeholder or external link planning. Final URL not decided. | Affects button state, trust copy, and whether CTA is active/disabled. | Needs confirmation |
| Legal bilingual copy | Plan placeholders for English + Traditional Chinese legal pages. Final legal text not ready. | Affects footer links, legal routes, and launch readiness. | Needs confirmation |
| Production domain | Do not assume final domain/routing setup. | Affects locale routing, redirects, canonical URLs, and deployment planning. | Needs confirmation |

## 4. In Scope for M1

| Scope item | Type | Required for MVP? | Notes | Status |
|---|---|---:|---|---|
| Home page | Page | Yes | Primary product presentation and Download CTA. | Confirmed |
| Download page | Page | Yes | Static/placeholder/external-link planning only. | Confirmed |
| English content | Content | Yes | Working source language can be English unless default language changes. | Confirmed |
| Traditional Chinese content | Content | Yes | Must be planned for layout and core pages. | Confirmed |
| Download CTA | Conversion | Yes | Primary conversion goal. | Confirmed |
| Static/placeholder/external download link | Content/CTA | Yes | Final target remains open. | Confirmed approach / Needs confirmation target |
| Footer | Navigation/trust | Yes | Include product, legal, contact, and language access planning. | Confirmed |
| Privacy placeholder | Legal placeholder | Yes, if linked | Placeholder only, not final legal copy. | Confirmed placeholder |
| Terms placeholder | Legal placeholder | Yes, if linked | Placeholder only, not final legal copy. | Confirmed placeholder |
| Basic trust messaging | Content | Yes | No screen-content storage, support/security contact, transparent requirements. | Confirmed |
| Basic responsive layout | UI requirement | Yes | Must account for bilingual navigation and CTA wrapping. | Confirmed |

## 5. Out of Scope for M1

- Reusing old UI style.
- Legacy UI preservation.
- Inferring visual design from legacy components.
- Reusing old layout patterns, spacing scale, component styling, color palette, or interaction patterns unless explicitly approved.
- Artifact pipeline.
- `latest.json` implementation.
- `dl.easecity.hk` integration.
- Auto-update pipeline.
- Backend integration unless explicitly required.
- Payment/subscription.
- Login/dashboard unless explicitly required.
- Browser viewer, live device list, share-token flows, and `ec-share://` production flow.
- Org Admin, Staff Admin redesign, SSO, SIEM export, and on-prem admin setup.
- Final legal copy generation.
- Production deployment changes.

## 6. MVP Pages

Use route placeholders only. Final routing strategy is Needs confirmation.

| Page | Route placeholder | MVP status | Notes |
|---|---|---|---|
| Home | `[locale]/` | Required | Primary product pitch and Download CTA. |
| Download | `[locale]/download` | Required | Static/placeholder/external-link based. |
| Privacy placeholder | `[locale]/privacy` | Placeholder | Final bilingual legal copy Needs confirmation. |
| Terms placeholder | `[locale]/terms` | Placeholder | Final bilingual legal copy Needs confirmation. |
| Contact / Support | `[locale]/contact` | Optional / recommended | Mentioned in planning docs; M1 can use mailto. |

## 7. UI Implications

- Fresh UI direction is mandatory.
- Legacy UI must not be reused as visual reference.
- Home and Download are top design priorities.
- Download CTA is the primary conversion goal.
- English + Traditional Chinese affects layout length, navigation density, CTA width, mobile menu, and footer.
- Download page needs trust, clarity, platform information, requirements, and safe placeholder behavior.
- Download CTA should be clear and credible, and must not imply live artifact infrastructure before launch readiness.
- Legal pages can be simple placeholders if included in navigation/footer.
- Reserve room for language switching, but do not decide behavior until confirmed.

## 8. Open Questions That Affect UI

| Question | Blocks UI wireframe? | Can proceed with assumption? | Recommended default if needed |
|---|---|---|---|
| Default locale | Yes | Yes | Use English as working source language; mark Needs confirmation. |
| Routing strategy | Yes | Yes | Use `[locale]/...` placeholders; mark Needs confirmation. |
| Language switcher placement | Yes | Yes | Reserve header/mobile/footer space; mark Needs confirmation. |
| Download target behavior | Yes | Yes | Use placeholder/external-link state; mark Needs confirmation. |
| Platform selection | Yes | Yes | Assume Windows primary; mark Needs confirmation. |
| Version/release notes/checksum display | No | Yes | Reserve optional static area; do not require live metadata. |
| Privacy/Terms bilingual requirements | No for wireframe, yes for launch | Yes | Include placeholder pages and footer links; mark final copy Needs confirmation. |

## 9. Recommended Next Step

Yes, the project can move to `docs/ui-style-direction.md`.

Recommended sequence:

1. Define UI style direction first.
2. Then create page blueprints for Home and Download.
3. Keep route strategy, language switcher behavior, final download target, platform selection, and legal bilingual copy marked Needs confirmation.

Wireframe can proceed with assumptions:

- English + Traditional Chinese are required.
- English can be the working source language until default locale is confirmed.
- Windows is the primary platform assumption.
- Download CTA uses placeholder/external-link behavior.
- Home and Download are first-priority pages.

Human confirmation needed before launch:

- Default locale and routing strategy.
- Language switcher placement/behavior.
- Final Download button target.
- Platform selection rules.
- Version/release notes/checksum display.
- Final bilingual Privacy / Terms copy.
- Production domain and launch download infrastructure.
