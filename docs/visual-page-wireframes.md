# Visual Page Wireframes / Low-Fidelity Mockups

## 1. Purpose

This document translates structural page wireframes into low-fidelity visual layouts for the M1 Home and Download pages.

Clarifications:

- This is a low-fidelity visual planning document.
- This is not final UI design.
- This is not implementation.
- This is not code.
- This is not `/DESIGN.md`.
- This should guide later final design and implementation planning.

## 2. Wireframe Fidelity Rules

- Use grayscale / low-detail layout thinking.
- Use boxes, labels, spacing notes, and hierarchy.
- Do not define final colors except noting primary accent `#00E5CC`.
- Do not define exact pixel-perfect spacing.
- Do not create final typography scale.
- Do not create final imagery.
- Do not create final animations.
- Do not copy reference brands.
- Avoid legacy UI resemblance.

## 3. Known Assumptions and Open Blockers

| Blocker | Current recommended assumption | Low-fidelity representation | Must confirm before implementation plan |
|---|---|---|---|
| Routing | Use `[locale]/` and `[locale]/download` placeholders. | Show route labels only, not final URLs. | Final route format and canonical behavior. |
| Language switcher | Reserve switcher in navbar, mobile menu, and footer. | Show `[Language]` block. | Default language, switcher behavior, route vs state. |
| Download target | Use placeholder/external-link state unless real URL exists. | Show two CTA states: active and coming soon. | Real target or final placeholder behavior. |
| Real download links | May be unavailable. | Do not show fake file links. | URL, file name, version, checksum if used. |
| Platform support | Windows primary is an assumption. | Show Windows recommended card; omit or mark other platforms as coming later. | Final platform list. |
| Sticky mobile CTA | Not in first wireframe by default. | Variant only. | Whether sticky CTA is desired and safe. |

## 4. Shared Layout System

Desktop:

```text
[Skip link]
[Navbar: Logo | Product | Pricing | Docs | Contact | Language | Download CTA]
[Main: max-width content + full-width section bands]
[Footer: Product | Docs | Legal | Contact | Language | Company]
```

Tablet:

```text
[Navbar: Logo | Key links | Language | Download/Menu]
[Main: reduced columns, same section order]
[Footer: stacked link groups]
```

Mobile:

```text
[Navbar: Logo | Menu]
[Menu: Download CTA | Links | Language]
[Main: single-column stack]
[Footer: stacked links + language + company]
```

Shared rules:

- Use a centered max-width content container.
- Use light/neutral surfaces for most sections.
- Use dark surfaces selectively for product visual or CTA band.
- Cards stack before text shrinks.
- Bilingual text must wrap without breaking layout.
- Download CTA keeps the strongest visual priority.
- Accessibility order follows visual reading order.

## 5. Home Page Low-Fidelity Desktop Wireframe

### 1. Navbar

```text
[EC-Share] [Product] [Pricing] [Docs] [Contact]        [Language] [Download]
```

- Layout: single horizontal row.
- Content hierarchy: logo, nav links, language, primary CTA.
- CTA placement: far right.
- Components: Navbar, CTA button, language switcher placeholder.
- Visual rhythm: light, compact, precise.
- Bilingual notes: nav labels flex or collapse before crowding.
- Accessibility: keyboard order matches visual order.
- Unresolved: final language switcher behavior.

### 2. Hero

```text
[Hero]
Left:
- Headline
- Supporting copy
- [Primary Download CTA] [Secondary CTA]
- Trust microcopy

Right:
- Product preview placeholder / abstract visual block
```

- Layout: two columns.
- Content hierarchy: headline -> subheadline -> CTA -> trust -> visual.
- CTA placement: under subheadline.
- Components: Hero, CTA buttons, trust note, visual frame.
- Visual rhythm: light-first; visual block may use dark frame.
- Bilingual notes: headline can wrap to 2 lines.
- Accessibility: copy and CTA precede decorative visual in reading order.
- Unresolved: final screenshot asset.

### 3. Trust / Compatibility Strip

```text
[Windows 10/11] [Android 7.0+ recommended] [No screen content stored] [Support]
```

- Layout: 4 compact chips/cards.
- CTA placement: none.
- Components: Trust/security note.
- Visual rhythm: thin strip, low height.
- Bilingual notes: labels must stay compact.
- Accessibility: text labels required.
- Unresolved: final security/legal wording.

### 4. Key Benefits

```text
[Benefit 1] [Benefit 2] [Benefit 3]
```

- Layout: 3-column card grid.
- Content hierarchy: short title, 1-2 line supporting copy.
- CTA placement: none.
- Components: Benefit cards.
- Visual rhythm: clean cards, subtle borders.
- Bilingual notes: flexible card height.
- Accessibility: each card has meaningful heading.
- Unresolved: final benefit copy.

### 5. How It Works

```text
[1 Download] -> [2 Connect Android] -> [3 View/control devices]
```

- Layout: horizontal steps.
- CTA placement: optional text link to Download after steps.
- Components: Installation steps.
- Visual rhythm: simple, not docs-heavy.
- Bilingual notes: short step names.
- Accessibility: do not rely on arrows only.
- Unresolved: exact step wording.

### 6. Feature Highlights

```text
[Feature text/card]        [Product visual fragment]
[Feature card] [Feature card] [Feature card]
```

- Layout: mixed feature block with product visual.
- CTA placement: optional Docs/Pricing link.
- Components: Feature cards, visual frame.
- Visual rhythm: more product substance, still light-first.
- Bilingual notes: avoid dense matrices.
- Accessibility: visual needs later alt text.
- Unresolved: which feature screenshots are available.

### 7. Download CTA Section

```text
[Download CTA band]
- Short headline
- Trust/support copy
- [Primary Download CTA] [Quickstart link]
```

- Layout: centered CTA block.
- CTA placement: central.
- Components: CTA button, trust note.
- Visual rhythm: elevated light block or restrained dark band.
- Bilingual notes: CTA copy concise.
- Accessibility: clear button label.
- Unresolved: real vs placeholder target.

### 8. FAQ Preview

```text
[FAQ item]
[FAQ item]
[FAQ item]
[Docs link]
```

- Layout: simple list or disclosures.
- CTA placement: Docs/Quickstart link.
- Components: FAQ/disclosure.
- Visual rhythm: low emphasis.
- Bilingual notes: question wrapping allowed.
- Accessibility: disclosure semantics later.
- Unresolved: final FAQ answers.

### 9. Footer

```text
[Product links] [Docs links] [Legal links] [Contact]
[Language] [Company legal name]
```

- Layout: multi-column footer.
- CTA placement: optional Download text link.
- Components: Footer.
- Visual rhythm: light or restrained dark.
- Bilingual notes: legal/company names can wrap.
- Accessibility: grouped link headings.
- Unresolved: final bilingual legal copy.

## 6. Home Page Low-Fidelity Tablet Wireframe

```text
[Navbar: Logo | Key links | Language | Download/Menu]
[Hero: two-column if space, otherwise stacked]
[Trust strip: 2x2 grid]
[Benefits: 2-column grid]
[How it works: 3 steps stacked or compressed]
[Feature highlights: stacked blocks]
[Download CTA band]
[FAQ preview]
[Footer stacked groups]
```

- Hero can stay two-column on wide tablet.
- Cards move from 3 columns to 2 columns.
- CTA remains near top and near bottom.
- Nav may switch to menu if bilingual labels crowd.
- Trust strip can become 2x2.

## 7. Home Page Low-Fidelity Mobile Wireframe

```text
[Mobile navbar: Logo | Menu]
[Menu: Download CTA | Product | Pricing | Docs | Contact | Language]
[Hero headline]
[Subheadline]
[Primary Download CTA]
[Secondary CTA]
[Trust microcopy]
[Product visual]
[Trust strip stacked]
[Benefits stacked]
[How it works stacked]
[Feature cards stacked]
[Download CTA band]
[FAQ disclosures]
[Footer stacked]
```

- Download CTA appears before secondary CTA.
- Trust microcopy stays near the first CTA.
- Cards stack in one column.
- FAQ uses disclosure/list pattern.
- Sticky CTA variant:
  - If real download exists: optional after user scrolls beyond hero.
  - If placeholder only: do not use sticky CTA by default.
- Bilingual labels can wrap; no fixed-height text containers.

## 8. Download Page Low-Fidelity Desktop Wireframe

### 1. Navbar

```text
[EC-Share] [Product] [Pricing] [Docs] [Contact]        [Language] [Download]
```

- Shared shell.
- Avoid account/admin links.

### 2. Download Hero

```text
[Download hero]
Left:
- Download headline
- Compatibility/supporting copy
- [Active Download CTA] OR [Coming Soon CTA]
- Trust microcopy

Right:
- Platform/download card
```

- CTA placement: under copy and/or inside card.
- Components: Hero, CTA button, platform card, trust note.
- Placeholder behavior: coming soon state must be explicit.
- Bilingual notes: headline short.
- Accessibility: CTA state clear to screen readers later.
- Unresolved: real target.

### 3. Platform Selector / Platform Cards

```text
[Windows card: Recommended]
- OS / architecture
- Compatibility
- [Download CTA or Coming Soon CTA]

[Optional platform card: Coming later] (only if confirmed)
```

- Layout: primary card plus optional secondary cards.
- Components: Platform selector, cards.
- Placeholder behavior: do not fake availability.
- Bilingual notes: platform names stable.
- Accessibility: recommended/unavailable text labels.
- Unresolved: platform list.

### 4. Trust and Safety Notes

```text
[Publisher] [No screen content stored] [Third-party notices] [Support]
```

- Layout: strip or compact cards.
- Components: Trust/security note.
- Bilingual notes: plain copy.
- Accessibility: icon + text.
- Unresolved: final trust/legal copy.

### 5. Compatibility / System Requirements

```text
[Requirements]
Windows 10/11 | x64 | Android 7.0+ recommended | USB debugging
```

- Layout: table-like block or cards.
- Components: Compatibility block.
- Bilingual notes: labels wrap.
- Accessibility: label/value pairs.
- Unresolved: final compatibility claims.

### 6. Installation Steps

```text
[1 Download] [2 Open/install] [3 Connect device] [4 Follow quickstart]
```

- Layout: horizontal steps.
- Components: Installation steps.
- Bilingual notes: concise.
- Accessibility: ordered list later.
- Unresolved: final step copy.

### 7. Release Notes Preview

```text
[Release notes preview]
Version/date if real
Short notes or "coming before launch"
```

- Placeholder: no fake version/date/checksum.
- Components: Card/meta block.
- Unresolved: release metadata.

### 8. Troubleshooting / FAQ

```text
[Download failed?]
[Unsupported platform?]
[Security warning?]
[Device not appearing?]
```

- Components: FAQ/disclosure.
- Keep low on page.
- Unresolved: exact FAQ content.

### 9. Secondary Download CTA

```text
[CTA band]
- Ready to start?
- [Active Download CTA] OR [Coming Soon CTA]
- [Quickstart / Support]
```

- Placeholder behavior: same as hero CTA.
- Avoid competing CTAs.

### 10. Footer

```text
[Product] [Docs] [Legal] [Contact] [Language] [Company]
```

- Shared footer.

## 9. Download Page Low-Fidelity Tablet Wireframe

```text
[Navbar]
[Download hero: copy + platform card, stacked if needed]
[Platform cards: 1-2 columns]
[Trust notes: 2x2]
[Compatibility: stacked cards/table rows]
[Installation steps: 2-column or vertical]
[Release notes preview]
[FAQ]
[Secondary CTA]
[Footer]
```

- Platform card remains near top.
- Recommended platform state stays visible.
- CTA appears before detailed requirements.
- Bilingual text may force earlier stacking.

## 10. Download Page Low-Fidelity Mobile Wireframe

```text
[Mobile navbar]
[Download headline]
[Subheadline]
[Primary Download CTA or Coming Soon CTA]
[Trust microcopy]
[Recommended Windows card]
[Trust notes]
[Compatibility stacked]
[Installation steps stacked]
[Release notes preview or omitted]
[FAQ disclosures]
[Secondary CTA]
[Footer]
```

- Primary CTA appears early.
- Platform card stacks below hero.
- Recommended state must use text label.
- Placeholder state must say coming soon / not ready.
- Compatibility info stacks.
- FAQ uses disclosures.
- Sticky CTA:
  - Use only if real download exists.
  - Do not use if CTA is coming soon / placeholder-only.
- Bilingual text can expand vertically.

## 11. CTA State Wireframes

| State | Label | Visual priority | Behavior | Accessibility note | Use when | Do not use when |
|---|---|---|---|---|---|---|
| Primary active Download CTA | Download for Windows / 下載 Windows 版本 | Highest | Real confirmed download action | Announce as download/action link | Real target exists | Target is unknown |
| Secondary CTA | View pricing / Read quickstart | Medium | Navigate to supporting page | Clear link text | Supporting decision | It competes with Download |
| Disabled Coming Soon CTA | Download link coming soon / 下載連結即將提供 | High visual location, disabled behavior | No download action | Mark disabled and explain | No safe target exists | Real target exists |
| Placeholder explanation | Link will be connected before launch | Supporting text | No action | Readable text near CTA | Placeholder state | Real download is live |
| Platform-specific CTA | Download for Windows | High inside platform card | Downloads selected platform | Include platform in label | Platform target exists | Platform unsupported |
| Navbar CTA | Download | High persistent | Goes to Download page | Clear label | All pages | It hides language/menu |
| Mobile sticky CTA | Download | Optional high | Real target only | Must not trap focus | Long page + real target | Placeholder-only state |
| Footer CTA | Download text link | Low | Goes to Download page | Descriptive link | Footer support | It competes visually |

## 12. Language Switcher Wireframe Variants

### Variant A: State-only language switcher

- Desktop placement: navbar right side.
- Mobile placement: menu item.
- Pros: simpler URL structure.
- Cons: less SEO-clear, less shareable, harder to show current locale in URL.
- Wireframe impact: same page routes, content changes in place.
- Implementation impact: state/persistence behavior needed.
- Recommendation for M1: lower priority than route-based.
- Status: Needs confirmation.

### Variant B: Localized route-based language switching

- Desktop placement: navbar right side.
- Mobile placement: menu item and footer backup.
- Pros: shareable URLs, clearer SEO, explicit locale.
- Cons: routing complexity.
- Wireframe impact: use `[locale]/...` route placeholders.
- Implementation impact: route structure required.
- Recommendation for M1: recommended.
- Status: Needs confirmation.

## 13. Routing Representation

- Home route placeholder: `[locale]/`
- Download route placeholder: `[locale]/download`
- Navbar links: conceptually point within current locale.
- CTA destination: Home CTAs point to `[locale]/download`.
- Must confirm before implementation:
  - actual locale segment format,
  - root redirect behavior,
  - canonical URLs,
  - product route behavior,
  - production domain.

## 14. Platform Display Wireframe Variants

### Variant A: Specific platform cards

Use if platforms are confirmed.

```text
[Windows: Recommended] [Other platform: Coming later / if confirmed]
```

- Recommended state: visible label.
- Unsupported state: visible unavailable/coming-later label.
- Metadata: version/file size/date only if real.

### Variant B: Generic download availability cards

Use if platform support is not confirmed.

```text
[Primary download availability]
- Platform: Needs confirmation
- Download target: Coming soon / external pending
- Requirements: draft
```

- Safer when real platform support is not final.
- Avoids fake platform support.

Recommended for first low-fidelity mockup:

- Variant A with Windows primary assumption, clearly marked Needs confirmation.

## 15. Bilingual Layout Considerations

- Headline wrapping: allow 2 lines.
- Button label length: avoid fixed width.
- Card height consistency: flexible, not fixed.
- Platform labels: keep names stable; localize explanations.
- FAQ answers: allow longer text.
- Mobile stacking: stack before shrinking font.
- Avoid fixed-height text containers.
- Localize for clarity, not word-for-word rigidity.

## 16. Accessibility Notes

- Reading order: header, hero copy, CTA, supporting visual, remaining content.
- Keyboard order: nav -> primary CTA -> secondary CTA -> main sections -> footer.
- Focus order: visible and logical.
- Touch targets: large enough on mobile.
- Landmark structure: header/nav/main/section/footer later.
- Disabled CTA clarity: placeholder disabled state must be text-labeled.
- Avoid color-only meaning: recommended/unavailable/selected need text.
- Reduced motion: no required motion.
- Sticky CTA accessibility: avoid focus trap and content obstruction.

## 17. Low-Fidelity Review Checklist

- Home story is clear.
- Download path is clear.
- Primary CTA is obvious.
- Placeholder download state is honest.
- Bilingual layout is resilient.
- Mobile layout is usable.
- Platform uncertainty is clearly marked.
- No fake download links are implied.
- No implementation assumptions are hidden.
- Anti-legacy UI rule is respected.
- References are not cloned.

## 18. Remaining Decisions Before Implementation Plan

| Decision | Status |
|---|---|
| Final routing | Needs confirmation |
| Language switcher behavior | Needs confirmation |
| Default language | Needs confirmation |
| Real download targets | Needs confirmation |
| Placeholder behavior | Needs confirmation |
| Supported platforms | Needs confirmation |
| Auto-detect platform scope | Not in M1 scope |
| Notify Me scope | Needs confirmation |
| Sticky mobile CTA behavior | Recommended: omit first |
| Release metadata source | Needs confirmation |
| Analytics requirements | Needs confirmation |
| Final content approval | Needs confirmation |
| `dl.easecity.hk` integration | Not in M1 scope |
| `latest.json` | Not in M1 scope |
| Payment/login/dashboard | Not in M1 scope |

## 19. Recommended Next Step

Recommended next step:

- Human review of low-fidelity wireframes and blocker assumptions.

After review:

1. Confirm routing and language switcher behavior.
2. Confirm Download target / placeholder behavior.
3. Confirm platform display.
4. Decide whether sticky mobile CTA is needed.
5. Then create final visual mockups or a more detailed visual spec.

Implementation plan and `/DESIGN.md` should still wait because routing, language switcher behavior, and Download target behavior remain unresolved.
