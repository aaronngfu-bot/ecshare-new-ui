# DESIGN.md

## 1. Purpose

This document is the M1 design authority for the EC-Share Home and Download pages.

Clarifications:

- This is not code.
- This is not an implementation plan.
- This does not confirm fake download data.
- This is the source of design truth for the later implementation plan.
- Implementation should only start after this document and a separate implementation plan are reviewed.

## 2. Approved M1 Design Decisions

- Routing model: localized route model using conceptual placeholders `[locale]/` and `[locale]/download`.
- Language switcher behavior: route-based language switcher.
- Language switcher placement: navbar, mobile menu, and footer backup.
- Default language: English.
- Download behavior: use real download links only if confirmed.
- Placeholder behavior: if no real download exists, use an honest disabled / Coming Soon CTA with clear explanation.
- Platform display: show Windows primary platform card only if Windows support is confirmed; hide unconfirmed platforms.
- Sticky mobile CTA: no sticky mobile CTA in the first version.
- Notify Me: deferred from M1.
- Release metadata: omit unless real data exists.
- Analytics: deferred; no analytics vendor, event schema, tracking code, or consent behavior is included in M1 unless explicitly confirmed later.
- Backend: no backend planned for M1 by default.

## 3. Product/Page Scope

M1 pages:

- Home page.
- Download page.

Conceptual routes:

- Home: `[locale]/`
- Download: `[locale]/download`

Exact route names are TBD until implementation planning.

## 4. Navigation Design

Desktop navigation:

- Wordmark on the left.
- Main nav links next to the wordmark.
- Language switcher near the right side.
- Primary Download CTA on the far right.

Tablet navigation:

- Keep key nav items if space allows.
- Collapse earlier if English + Traditional Chinese labels crowd the row.
- Keep Download CTA visible or inside the menu depending on available width.

Mobile navigation:

- Wordmark + menu trigger.
- Mobile menu order:
  1. Download CTA
  2. Product / Home
  3. Docs / Quickstart
  4. Contact
  5. Language switcher
  6. Pricing only if confirmed

Footer language fallback:

- Include language access in the footer as a backup.

Pricing note:

- Pricing has appeared as a possible supporting link in earlier planning/spec documents.
- Pricing is not treated as a confirmed M1 page unless explicitly confirmed.
- If no confirmed Pricing page exists, omit Pricing from the M1 primary navigation.
- If pricing-related content is needed later, it can be added as a secondary/footer link only after confirmation.

## 5. Visual Design System

- Modern software landing page.
- Clean, minimal, high-trust.
- Primary accent: `#00E5CC`.
- Light neutral background direction.
- Subtle cards and borders.
- Strong Download CTA hierarchy.
- No legacy UI resemblance.
- No copied reference identity.
- References are directional only: Vercel for precision, Linear for restraint, Resend for developer trust, Mintlify for readability, Raycast for selective desktop-product polish.

## 6. Color Usage

- Primary accent: `#00E5CC`.
- Primary text: near-black / very dark neutral.
- Secondary text: muted neutral.
- Background: white, off-white, warm light gray, pale cool gray.
- Border: subtle neutral lines.
- Card surface: lightly elevated neutral surfaces.
- Disabled state: muted surface and text plus explicit label.
- Focus state: visible focus ring, likely using `#00E5CC` or another high-contrast focus treatment.

Important:

- CTA text on `#00E5CC` should use dark / near-black text if needed for contrast.
- Do not rely on color alone to communicate disabled, warning, selected, or recommended states.

## 7. Typography Direction

- H1: direct, confident, product-first.
- H2: clear section title with strong hierarchy.
- H3 / card heading: short, readable, not overly decorative.
- Body copy: calm, consumer-friendly, technically trustworthy.
- CTA label: short, direct, medium weight.
- FAQ text: readable, concise, not legalistic.
- Bilingual wrapping: all headings, buttons, cards, and nav labels must allow English + Traditional Chinese expansion.
- Traditional Chinese: use generous line height and avoid tight uppercase-style patterns.

Do not create final code-level CSS type scale in this document.

## 8. Layout System

- Container behavior: centered content with readable max width.
- Section spacing: generous but not sparse.
- Hero layout: split text + visual on desktop; stacked on mobile.
- Grid behavior: 3 columns on desktop where appropriate; reduce to 2 columns on tablet; stack on mobile.
- Card behavior: flexible height, subtle borders, light surfaces.
- Mobile stacking: stack before shrinking text.
- Tablet adaptation: collapse columns early when bilingual content crowds.
- No fixed-height bilingual text containers.

## 9. Home Page Design

### 1. Navbar

- Purpose: orientation and persistent Download access.
- Layout: wordmark, main nav, language switcher, Download CTA.
- Visual hierarchy: Download CTA strongest.
- CTA behavior: routes to `[locale]/download`.
- Responsive behavior: collapse to mobile menu when crowded.
- Bilingual considerations: nav labels must flex/collapse.
- Accessibility notes: visible focus and clear current-language/current-page state.

### 2. Hero

- Purpose: explain EC-Share and drive Download.
- Layout: copy + CTA + trust microcopy paired with product visual.
- Visual hierarchy: headline, subheadline, Download CTA, secondary CTA, trust microcopy.
- CTA behavior: primary Download CTA; secondary Quickstart / Docs, or Pricing only if confirmed.
- Responsive behavior: copy first on mobile, visual after trust microcopy.
- Bilingual considerations: headline/subheadline can wrap.
- Accessibility notes: copy and CTA precede decorative visual in reading order.

### 3. Trust / Compatibility Strip

- Purpose: reduce hesitation.
- Layout: compact chips/cards.
- Visual hierarchy: short trust facts.
- CTA behavior: no primary CTA.
- Responsive behavior: horizontal on desktop, 2x2 or stacked on smaller screens.
- Bilingual considerations: keep labels short.
- Accessibility notes: no icon-only messages.

### 4. Key Benefits

- Purpose: explain product value quickly.
- Layout: 3 cards on desktop, stacked on mobile.
- Visual hierarchy: benefit heading, concise supporting copy.
- CTA behavior: no primary CTA.
- Responsive behavior: 3 columns desktop, 2 tablet, 1 mobile.
- Bilingual considerations: flexible card height.
- Accessibility notes: each card has meaningful heading.

### 5. How It Works

- Purpose: make starting feel simple.
- Layout: 3-step flow.
- Visual hierarchy: Download, connect device, view/control.
- CTA behavior: optional Download text link after steps.
- Responsive behavior: horizontal desktop, stacked mobile.
- Bilingual considerations: short step titles.
- Accessibility notes: steps should not rely on arrows only.

### 6. Feature Highlights

- Purpose: add product substance.
- Layout: feature cards and optional product visual blocks.
- Visual hierarchy: key feature, short explanation.
- CTA behavior: secondary Docs link; Pricing only if confirmed.
- Responsive behavior: stacked on tablet/mobile.
- Bilingual considerations: avoid dense matrices.
- Accessibility notes: visuals need text alternatives later.

### 7. Download CTA Section

- Purpose: repeat conversion after product confidence is built.
- Layout: CTA band with headline, trust copy, Download CTA, Quickstart link.
- Visual hierarchy: Download CTA strongest.
- CTA behavior: same as page-wide Download rules.
- Responsive behavior: centered and simple on all sizes.
- Bilingual considerations: CTA/support text concise.
- Accessibility notes: explicit button label and focus state.

### 8. FAQ Preview

- Purpose: reduce common objections.
- Layout: short list or disclosure group.
- Visual hierarchy: question first, short answer.
- CTA behavior: Docs / Quickstart link.
- Responsive behavior: stacked.
- Bilingual considerations: allow longer answers.
- Accessibility notes: disclosure semantics later.

### 9. Footer

- Purpose: legal, contact, trust, navigation.
- Layout: grouped links, company info, language fallback.
- Visual hierarchy: link groups, product/company identity if confirmed, legal text if available.
- CTA behavior: optional low-emphasis Download text link.
- Responsive behavior: columns desktop, stacked mobile.
- Bilingual considerations: company/legal text can wrap.
- Accessibility notes: clear link group headings.

## 10. Download Page Design

### 1. Navbar

- Purpose: consistent navigation and Download access.
- Layout: same as Home.
- CTA behavior: routes to current Download page.
- Responsive behavior: same as Home.
- Bilingual considerations: same as Home.
- Accessibility notes: same as Home.

### 2. Download Hero

- Purpose: convert with confidence.
- Layout: copy + CTA paired with platform/download card.
- Visual hierarchy: headline, compatibility copy, CTA state, trust microcopy.
- CTA behavior:
  - Real download state: active primary Download CTA.
  - Coming Soon state: disabled / coming-soon CTA with clear explanation.
- Responsive behavior: two columns desktop, stacked tablet/mobile.
- Bilingual considerations: short headline and CTA.
- Accessibility notes: CTA state must be clear to keyboard and screen reader users later.

### 3. Windows Primary Platform Card

- Purpose: make platform choice clear.
- Layout: platform name, recommended state, requirements, CTA state, trust note.
- Visual hierarchy: platform name first, CTA second.
- CTA behavior:
  - Active only if real Windows download link exists.
  - Coming Soon if no real target exists.
- Responsive behavior: near hero on desktop, immediately after hero on mobile.
- Bilingual considerations: keep platform labels stable.
- Accessibility notes: recommended/disabled states require text labels.

### 4. Coming Soon / Unavailable State

- Purpose: honest unavailable download state.
- Layout: disabled CTA + explanatory copy.
- Visual hierarchy: state label, explanation.
- CTA behavior: no download action.
- Coming Soon copy:
  - English: "Download link coming soon."
  - Traditional Chinese: "下載連結即將提供。"
- Accessibility notes: disabled semantics and explanation.

### 5. Trust and Safety Notes

- Purpose: reassure installation.
- Layout: compact cards/strip near CTA.
- Visual hierarchy: publisher, privacy, third-party notices, support.
- CTA behavior: optional Security / Support link.
- Bilingual considerations: plain, short claims.
- Accessibility notes: icon + text, not icon-only.
- Claim guardrail: only include publisher, privacy, security, or third-party claims if the wording is verified and approved. Do not invent security/privacy claims.

### 6. Compatibility / System Requirements

- Purpose: confirm fit before download.
- Layout: simple table or requirement cards.
- Visual hierarchy: platform/OS, architecture, Android, connection.
- CTA behavior: none.
- Real metadata: only show version/date/file size/checksum if real.
- Coming Soon state: omit metadata or mark clearly as TBD.
- Bilingual considerations: labels wrap.
- Accessibility notes: label/value pairs.

### 7. Installation Steps

- Purpose: show what happens next.
- Layout: 3-4 numbered steps.
- Visual hierarchy: action title, short description.
- CTA behavior: optional Quickstart link.
- Responsive behavior: horizontal desktop, stacked mobile.
- Bilingual considerations: short titles.
- Accessibility notes: ordered list semantics later.

### 8. Troubleshooting / FAQ

- Purpose: address common blockers.
- Layout: disclosure/list.
- Visual hierarchy: question, short answer, docs/support link.
- CTA behavior: support/quickstart links only.
- Responsive behavior: stacked.
- Accessibility notes: disclosure semantics later.

### 9. Secondary CTA Area

- Purpose: repeat Download action after details.
- Layout: CTA band.
- CTA behavior: same active or Coming Soon state as primary CTA.
- Responsive behavior: centered and simple.
- Bilingual considerations: concise copy.
- Accessibility notes: avoid duplicate unclear labels.

### 10. Footer

- Purpose: legal, contact, language fallback.
- Layout: same shared footer.
- CTA behavior: optional low-emphasis Download link.
- Bilingual considerations: legal/company text wraps.
- Accessibility notes: grouped links.

Important:

- Do not invent real download URL.
- Do not invent version, file size, release date, checksum.
- Mark unconfirmed compatibility details as Needs confirmation.

## 11. CTA System

| CTA | Label examples | Visual priority | Behavior | Accessibility requirement | Use when | Do not use when |
|---|---|---|---|---|---|---|
| Primary active Download CTA | Download for Windows / 下載 Windows 版本 | Highest | Real confirmed download action | Announce as actionable download/link | Real target confirmed | Target unknown |
| Disabled / Coming Soon CTA | Download link coming soon / 下載連結即將提供 | High location, disabled behavior | No download action | Disabled semantics + explanation | No real target exists | Real target confirmed |
| Secondary CTA | Read quickstart / View docs; View pricing only if confirmed | Medium | Navigate to supporting page | Clear link label | Supporting action | It competes with Download |
| Navbar Download CTA | Download | High persistent | Goes to Download page | Clear label and focus | All pages | It hides language/menu |
| Footer Download link | Download | Low | Goes to Download page | Descriptive link | Footer support | It competes visually |
| Platform card CTA | Download for Windows | High contextual | Downloads platform only if real | Include platform in label | Platform link confirmed | Platform unsupported |

## 12. Download State Rules

### Real download state

Use only when real target is confirmed.

Rules:

- Link must point to real confirmed target.
- Do not show unconfirmed metadata.
- CTA may use `#00E5CC` with near-black text after contrast verification.

### Coming Soon state

Use when no real target exists.

Rules:

- Must not trigger fake download.
- Must include clear explanation.
- Must not include fake metadata.
- Must not imply availability if unavailable.

## 13. Platform Display Rules

- Show Windows primary card only if Windows support is confirmed.
- Hide unconfirmed platforms.
- No Coming Soon platform cards unless explicitly approved.
- No auto-detection in M1.
- No fake metadata.

Metadata fields:

- Platform name: Needs confirmation.
- Version: Needs confirmation.
- File size: Needs confirmation.
- Release date: Needs confirmation.
- Compatibility: Needs confirmation unless already explicitly approved.
- Checksum: Needs confirmation.
- Status: Active / Coming Soon / Unavailable / External / Placeholder.

## 14. Language and Localization Design

- Default language: English.
- Traditional Chinese support required.
- Language switcher: route-based.
- Desktop placement: navbar near Download CTA.
- Mobile placement: inside mobile menu.
- Footer fallback: language access in footer.
- Current language state: visible text label.
- Available language state: clear selectable text.
- Accessible language labels: use text labels, not flags only.
- No automatic redirect unless later confirmed.

## 15. Responsive Design

- Desktop: full navbar, split hero, grid cards.
- Tablet: reduce columns, stack earlier when bilingual copy crowds.
- Mobile: single column, mobile menu, Download CTA early.
- Navbar collapse: based on available width and bilingual labels.
- Hero stacking: copy before visual.
- Card stacking: stack before shrinking text.
- CTA placement: no sticky mobile CTA in first version.
- Bilingual wrapping: no fixed-height text containers.

## 16. Accessibility Requirements

- Visible focus states.
- Logical keyboard navigation.
- Sufficient contrast.
- Disabled CTA clarity.
- No color-only meaning.
- Mobile-friendly touch target sizing.
- Reduced motion consideration.
- Language switcher accessibility.
- FAQ/disclosure accessibility.
- Semantic ordering: header, nav, main, sections, footer later in implementation.

## 17. Content Rules

- No fake download links.
- No fake release metadata.
- No unconfirmed compatibility claims.
- No exaggerated trust claims.
- No legal/privacy claims unless confirmed.
- Only include publisher, privacy, security, or third-party claims if the wording is verified and approved. Do not invent security/privacy claims.
- Copy can remain draft until final content approval.

## 18. Anti-Legacy UI Rules

- Do not reuse old project UI.
- Do not reuse old layout/CSS/components unless specifically approved.
- Do not mimic legacy download pages.
- Do not copy reference site identity.
- Use references only for direction, not replication.

## 19. Implementation Boundaries

- This document guides implementation later.
- This document does not start implementation.
- Implementation plan should only be created after `DESIGN.md` is reviewed.
- UI implementation should only start after implementation plan is approved.

## 20. Remaining TBD Items

- Exact route names.
- Exact content copy.
- Final confirmed real download link.
- Windows support confirmation if still not final.
- Compatibility details.
- Release metadata.
- Final nav links, including Pricing only if confirmed.
- Analytics decision, if later promoted into M1.
- Legal/privacy copy if Notify Me returns later.

## 21. Review Checklist

- [ ] `DESIGN.md` approved.
- [ ] Home section order approved.
- [ ] Download section order approved.
- [ ] CTA states approved.
- [ ] Coming Soon behavior approved.
- [ ] Windows platform behavior approved.
- [ ] Language switcher approved.
- [ ] Navigation links approved.
- [ ] Bilingual behavior approved.
- [ ] Accessibility rules approved.
- [ ] No fake metadata included.
- [ ] Remaining TBD items understood.
