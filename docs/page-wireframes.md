# Page Wireframes

## 1. Purpose

This document translates the Home and Download blueprints plus the component style spec into structural page wireframes for M1 implementation planning.

Clarifications:

- This is not final visual design.
- This is not implementation.
- This is not code.
- This is not `/DESIGN.md`.
- This should guide later implementation and visual mockups.

## 2. Wireframe Principles

- Conversion-first but not aggressive.
- Home defines story and product confidence.
- Download focuses on platform choice and successful download readiness.
- Reuse component patterns from `docs/component-style-spec.md`.
- Apply light-first hybrid visual rhythm.
- Ensure bilingual layout resilience.
- Use accessibility-first structure.
- Placeholder links must not pretend to download.
- Avoid legacy UI resemblance.
- Avoid brand cloning from references.

## 3. Shared Page Shell Wireframe

Desktop shell:

```text
[Skip link]
[Navbar: Wordmark | Product | Pricing | Docs | Contact | Language | Download CTA]
[Main: centered content container / section bands]
[Footer: Product links | Legal links | Contact | Language | Company]
```

Tablet shell:

```text
[Navbar: Wordmark | key nav | Language | Download CTA or menu]
[Main: narrower content container, fewer columns]
[Footer: stacked link groups]
```

Mobile shell:

```text
[Navbar: Wordmark | Menu button]
[Mobile menu: Download CTA | Product | Pricing | Docs | Contact | Language]
[Main: single-column sections]
[Footer: stacked links + company + language access]
```

Notes:

- Language switcher placement is Needs confirmation; reserve space in navbar/footer/mobile menu.
- Download CTA should remain easy to find.
- Sticky navbar is optional; if used, keep compact and non-intrusive.
- Use semantic landmarks later: header, main, footer, nav.

## 4. Home Page Desktop Wireframe

### 1. Navbar

```text
[Wordmark] [Product] [Pricing] [Docs] [Contact]          [Language] [Download CTA]
```

- Primary content: product navigation and primary Download CTA.
- CTA placement: far right.
- Components: Navbar, CTA button, language switcher placeholder.
- Visual rhythm: light/neutral, compact.
- Bilingual notes: nav labels must not depend on fixed width.
- Accessibility: keyboard order follows visual order.
- Avoid: account/admin links, legacy nav styling, hiding Download.

### 2. Hero

```text
[Hero copy left]                          [Product visual / screenshot frame right]
  Headline
  Subheadline
  [Download CTA] [Secondary CTA]
  Trust microcopy
```

- Primary content: product promise and Download CTA.
- CTA placement: under subheadline.
- Components: Hero, CTA buttons, trust microcopy, visual frame.
- Visual rhythm: light-first; optional dark screenshot frame.
- Bilingual notes: headline/subheadline wrap cleanly.
- Accessibility: headline first in reading order, CTA before decorative visual.
- Avoid: abstract hero, fake dashboard/browser-share visuals, heavy neon.

### 3. Trust / Compatibility Strip

```text
[Windows 10/11] [Android 7.0+ recommended] [No screen content stored] [Support available]
```

- Primary content: quick reassurance.
- CTA placement: none; optional Security/Quickstart text link.
- Components: Trust/security note, small cards.
- Visual rhythm: compact strip after hero.
- Bilingual notes: keep labels short.
- Accessibility: do not use icons without text.
- Avoid: unsupported claims or legal-heavy copy.

### 4. Key Benefits

```text
[Benefit card] [Benefit card] [Benefit card]
```

- Primary content: see devices, control from desktop, team workflow.
- CTA placement: none on desktop.
- Components: Benefit cards.
- Visual rhythm: 3-column grid.
- Bilingual notes: flexible card height.
- Accessibility: headings should be meaningful.
- Avoid: too many cards or technical jargon.

### 5. How It Works / Simple Usage Flow

```text
[Step 1: Download] -> [Step 2: Connect device] -> [Step 3: View/control]
```

- Primary content: simple start path.
- CTA placement: optional Download CTA after flow if page feels long.
- Components: Installation steps / step cards.
- Visual rhythm: simple horizontal flow.
- Bilingual notes: short step labels.
- Accessibility: arrows must not be the only meaning.
- Avoid: backend/auth/API flow.

### 6. Feature Highlights

```text
[Feature text + card] [Product visual fragment]
[Feature card grid / highlight band]
```

- Primary content: multi-device grid, native control, LAN mirroring, future team readiness.
- CTA placement: secondary Docs or Pricing link.
- Components: Feature cards, product visual frame.
- Visual rhythm: alternate text/cards and product visual.
- Bilingual notes: avoid dense matrices.
- Accessibility: product visual needs text equivalent later.
- Avoid: making future M3 features look live.

### 7. Download CTA Section

```text
[CTA block]
  Start with EC-Share for Windows
  Compatibility/trust microcopy
  [Download CTA] [Quickstart link]
```

- Primary content: repeat conversion after confidence is built.
- CTA placement: central and dominant.
- Components: CTA button, trust note.
- Visual rhythm: optional controlled dark or elevated light section.
- Bilingual notes: CTA/support copy concise.
- Accessibility: CTA label explicit.
- Avoid: multiple primary buttons or fake download metadata.

### 8. FAQ Preview

```text
[FAQ question]
[FAQ question]
[FAQ question]
[Quickstart / Docs link]
```

- Primary content: top objections.
- CTA placement: docs/quickstart link.
- Components: FAQ/disclosure.
- Visual rhythm: low visual weight.
- Bilingual notes: questions wrap gracefully.
- Accessibility: disclosures need clear labels later.
- Avoid: full docs page on Home.

### 9. Footer

```text
[Product] [Docs] [Legal] [Contact]
[Language] [Company legal name]
```

- Primary content: legal/contact/trust links.
- CTA placement: optional Download text link.
- Components: Footer.
- Visual rhythm: light neutral or restrained dark.
- Bilingual notes: company names and legal links need careful layout.
- Accessibility: clear link groups.
- Avoid: fake social proof or unsupported account/admin links.

## 5. Home Page Tablet Wireframe

```text
[Navbar: Wordmark | key nav | Language | Download/menu]
[Hero: copy + CTA left / visual right if space; otherwise stacked]
[Trust strip: 2x2 grid]
[Benefits: 2 columns or stacked]
[How it works: stacked or horizontal compressed]
[Feature highlights: stacked text + visual]
[Download CTA block]
[FAQ preview]
[Footer stacked groups]
```

- Hero can remain two-column on wide tablet; stack earlier if bilingual copy crowds.
- Card grids should move from 3 columns to 2 columns.
- CTA remains near top and repeated near bottom.
- Mobile-style nav may appear if labels do not fit.

## 6. Home Page Mobile Wireframe

```text
[Mobile navbar: Wordmark | Menu]
[Menu: Download CTA first, nav links, language]
[Hero headline]
[Subheadline]
[Download CTA]
[Secondary CTA]
[Trust microcopy]
[Product visual]
[Trust strip stacked]
[Benefits stacked]
[How it works stacked]
[Feature cards stacked]
[Download CTA block]
[FAQ preview]
[Footer stacked]
```

- Primary Download CTA appears before secondary links.
- Trust microcopy should sit close to CTA.
- Cards stack vertically.
- FAQ can use disclosure pattern.
- Sticky mobile CTA is optional and Needs confirmation.
- Bilingual text can wrap; avoid fixed-height containers.

## 7. Download Page Desktop Wireframe

### 1. Navbar

```text
[Wordmark] [Product] [Pricing] [Docs] [Contact]          [Language] [Download CTA]
```

- Same shared shell.
- Avoid account/admin links.

### 2. Download Hero

```text
[Hero copy left]                          [Primary platform/download card right]
  Download EC-Share for Windows
  Compatibility subheadline
  [Download CTA / placeholder CTA]
  Trust microcopy
```

- CTA placement: under copy and/or inside platform card.
- Placeholder behavior: if no real link, label clearly.
- Components: Hero, CTA buttons, platform card, trust note.
- Avoid: file-directory feel or fake live artifact.

### 3. Platform Selector / Download Cards

```text
[Windows card: Recommended]
  OS / arch / requirements
  [Download CTA or placeholder]

[Optional future platform cards if confirmed]
```

- Primary content: platform choice.
- CTA placement: inside Windows card.
- Components: Platform selector, cards, CTA.
- Placeholder behavior: disabled/coming-soon/external clearly labeled.
- Avoid: showing unsupported platforms as downloadable.

### 4. Trust and Safety Notes

```text
[Publisher/source] [No screen content stored] [Third-party notices] [Support contact]
```

- Components: Trust/security note.
- Place near platform selector.
- Avoid vague safety claims.

### 5. Compatibility / System Requirements

```text
[Requirements block]
  Windows 10/11
  x64
  Android 7.0+ recommended
  USB debugging / USB or Wi-Fi ADB
```

- Components: Compatibility block, requirement cards/table.
- Avoid long troubleshooting above CTA.

### 6. Installation Steps

```text
[1 Download] [2 Open/install] [3 Connect Android] [4 Follow quickstart if needed]
```

- Components: Installation steps.
- Avoid ADB internals.

### 7. Release Notes Preview

```text
[Release notes preview or placeholder]
  Version/date if real
  2-3 highlights or "coming before launch"
```

- Components: Card / meta text.
- Placeholder: no fake version/date/checksum.

### 8. Troubleshooting / FAQ

```text
[Download failed?]
[Unsupported platform?]
[Security warning?]
[Device not appearing?]
[Contact support]
```

- Components: FAQ/disclosure.
- Keep concise.

### 9. Secondary Download CTA

```text
[CTA block]
  Ready to start?
  [Download CTA / placeholder CTA]
  [Quickstart / Support link]
```

- Repeat primary action after details.
- Avoid competing CTAs.

### 10. Footer

```text
[Product] [Docs] [Legal] [Contact] [Language] [Company]
```

- Same shared footer.

## 8. Download Page Tablet Wireframe

```text
[Navbar]
[Download hero: copy + platform card stacked or 2-column]
[Platform cards: 1-2 columns]
[Trust notes: 2-column grid]
[Compatibility: stacked rows/cards]
[Installation steps: 2-column or vertical]
[Release notes preview]
[FAQ]
[Secondary CTA]
[Footer]
```

- Platform card remains near top.
- CTA remains visible before detailed requirements.
- Compatibility block should avoid tiny table columns.
- Bilingual labels may force earlier stacking.

## 9. Download Page Mobile Wireframe

```text
[Mobile navbar]
[Hero headline]
[Subheadline]
[Primary Download CTA / placeholder CTA]
[Trust microcopy]
[Recommended Windows platform card]
[Trust notes]
[Compatibility stacked]
[Installation steps stacked]
[Release notes preview or omitted]
[FAQ disclosures]
[Secondary CTA]
[Footer]
```

- Download CTA appears before platform details if platform is already clear.
- If platform selection is required, Windows card appears immediately after hero copy.
- Recommended platform state must use text label.
- Placeholder state must be explicit.
- FAQ/disclosure tap targets should be comfortable.
- Sticky mobile CTA is optional and Needs confirmation.
- Traditional Chinese labels must wrap without breaking buttons/cards.

## 10. CTA Placement Map

| Placement | CTA | Role | Notes |
|---|---|---|---|
| Navbar | Download for Windows | Primary persistent | Desktop right side; mobile menu prominent. |
| Home hero | Download for Windows | Primary | First conversion point. |
| Home hero secondary | View pricing / Quickstart | Secondary | One secondary max. |
| Home mid/late | Download for Windows | Repeated primary | After story/benefits or final CTA section. |
| Download hero | Download for Windows | Primary | Must clarify placeholder/external behavior if needed. |
| Platform card | Download for Windows | Primary contextual | Tied to selected/recommended platform. |
| Secondary Download CTA | Download for Windows | Repeated primary | After trust/details. |
| Footer | Download text link | Low emphasis | Optional; should not compete. |
| Mobile | Download for Windows | Primary | Early in nav/menu and hero. |
| Placeholder | Coming soon / external pending | Non-real action | Must not pretend to download. |

Avoid CTA competition:

- One primary CTA per section.
- Secondary actions should not use `#00E5CC` filled style.
- Do not put Contact sales beside Download as equal weight on M1 Home/Download.

## 11. Component Usage Map

| Page section | Component patterns |
|---|---|
| Shared navbar | Navbar, CTA button, language switcher placeholder |
| Home hero | Hero, CTA group, trust microcopy, visual/media frame |
| Trust strip | Trust/security note, small cards |
| Key benefits | Benefit cards |
| How it works | Installation steps / step cards |
| Feature highlights | Feature cards, visual frame |
| Home Download CTA | CTA button, trust note, optional dark/light CTA block |
| FAQ preview | FAQ/disclosure |
| Footer | Footer link groups, language access |
| Download hero | Hero, platform/download card, CTA button |
| Platform selector | Platform selector, selected/recommended state, placeholder state |
| Compatibility | Compatibility/system requirements block |
| Release notes | Card/meta block |
| Optional notify | Notify Me pattern, only if confirmed |

## 12. Bilingual Layout Map

- Headline wrapping: allow two-line headlines in both languages.
- CTA label length: use short labels; avoid fixed button widths.
- Card height consistency: use flexible card heights; do not force equal height when content differs significantly.
- Platform labels: keep platform names stable; localize explanations.
- FAQ answer length: answers may be longer in Traditional Chinese; allow expansion.
- Mobile stacking: stack before shrinking text.
- Fixed-height text containers are not allowed.
- Use localized adaptation when direct translation reduces clarity.

## 13. Accessibility / Usability Wireframe Notes

- Reading order: top to bottom, copy before decorative visuals.
- Keyboard order: nav, CTA, secondary links, main content, footer.
- Focus order: visible and logical; Download CTA should not trap focus.
- Skip link: include conceptually before navbar.
- Landmark structure: header, nav, main, sections, footer later in implementation.
- Touch targets: CTA, nav, FAQ, platform cards must be mobile-friendly.
- Disabled/placeholder CTA: clear text and semantic disabled state later.
- Avoid color-only meaning: selected/recommended/unavailable need text labels.
- Reduced motion: no required motion in wireframe.

## 14. Implementation Blockers / Needs Confirmation

| Item | Status | Notes |
|---|---|---|
| Final routing structure | Needs confirmation | Use `[locale]/...` placeholders for wireframes. |
| Home route | Needs confirmation | Placeholder: `[locale]/`. |
| Download route | Needs confirmation | Placeholder: `[locale]/download`. |
| Language route / switcher behavior | Needs confirmation | Reserve placement only. |
| Real download targets | Needs confirmation | Placeholder/external behavior only. |
| Placeholder behavior if downloads unavailable | Needs confirmation | Must not pretend to download. |
| Platform support list | Needs confirmation | Windows primary is an assumption. |
| Release/version metadata availability | Needs confirmation | Do not invent values. |
| Auto-detect platform | Not in M1 scope | Mention only as future optional. |
| Notify Me | Needs confirmation | Optional pattern only. |
| Analytics/event tracking | Needs confirmation | No event names invented. |
| Final content approval | Needs confirmation | Draft copy only. |
| Backend/API dependency | Not in M1 scope unless explicitly required | Download infra is launch/backend/ops readiness. |
| `dl.easecity.hk` integration | Not in M1 scope | Do not implement in wireframe planning. |
| `latest.json` | Not in M1 scope | Do not depend on it. |
| Payment/login/dashboard | Not in M1 scope | M2 or later. |

## 15. Recommended Next Step

Recommended next step: resolve wireframe-critical blockers before implementation plan.

Priority confirmations:

1. Routing strategy and locale paths.
2. Language switcher placement.
3. Download target behavior.
4. Platform support display.
5. Whether sticky mobile CTA is desired.

After those, proceed to visual page wireframes or low-fidelity mockups. Do not create `/DESIGN.md` or implementation plan until routing, language switcher, and Download placeholder behavior are confirmed.
