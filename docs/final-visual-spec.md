# Final Visual Spec

## 1. Purpose

This document defines the approved M1 visual direction for the Home and Download pages before `/DESIGN.md` and implementation planning.

Clarifications:

- This is not implementation.
- This is not code.
- This is not `/DESIGN.md`.
- This is a final visual direction/spec document for review.
- This should guide the later `/DESIGN.md` and implementation plan.

## 2. Confirmed M1 Decisions

- Localized route model using conceptual placeholders: `[locale]/` and `[locale]/download`.
- Route-based language switcher.
- Language switcher placement: navbar, mobile menu, and footer backup.
- Default language: English.
- Download behavior: use real download links only if confirmed.
- If no real download exists, use an honest disabled / coming-soon placeholder CTA with clear explanation.
- Windows primary platform card only if Windows support is confirmed.
- Hide unconfirmed platforms.
- No sticky mobile CTA in the first version.
- Notify Me deferred from M1.
- Release metadata omitted unless real data exists.
- Analytics not decided or implemented during visual spec phase.
- No backend planned for M1 by default.

## 3. Visual Design Principles

- Modern software landing page.
- Clean, minimal, high-trust presentation.
- Primary accent: `#00E5CC`.
- Strong Download CTA hierarchy.
- No legacy UI resemblance.
- No copied reference brand identity.
- Bilingual layout resilience.
- Honest download state.
- Accessible contrast and interaction states.

## 4. Page-Level Visual System

- Page background: mostly light / neutral surfaces.
- Container width: centered content with readable line length and enough width for bilingual layouts.
- Section spacing: generous but not sparse; avoid docs-heavy density above the fold.
- Card style: subtle borders, neutral elevated surfaces, flexible height.
- Button style: primary Download CTA is visually dominant; secondary CTAs are neutral.
- Navbar style: light/neutral, compact, bilingual-ready, Download CTA visible.
- Footer style: light neutral or restrained dark; legal/contact/language links grouped clearly.
- Visual rhythm: product landing feel first, technical trust second.
- Desktop: balanced columns and clear visual hierarchy.
- Tablet: reduce columns and stack earlier if bilingual content crowds.
- Mobile: single column, Download CTA early, no sticky CTA in first version.

## 5. Typography Direction

- Headline feel: direct, confident, modern, not overly decorative.
- Body copy: clear, calm, readable, consumer-friendly.
- CTA label style: short, medium weight, direct.
- Section hierarchy: clear H1/H2/H3 rhythm; avoid oversized type that breaks Chinese text.
- FAQ typography: readable, compact, not legalistic.
- Bilingual considerations: line height must support Traditional Chinese; allow wrapping.
- Avoid fixed-height text containers.
- Do not define final CSS type scale yet.

## 6. Color Direction

- Primary accent: `#00E5CC`.
- Backgrounds: white, off-white, light neutral, pale cool gray.
- Dark surfaces: near-black / charcoal only for selective contrast areas.
- Text: near-black for primary text; muted neutral for secondary copy.
- Borders: subtle neutral; accent borders only for focus/selected/key states.
- Card surfaces: neutral elevated surface, not heavy panels.
- Disabled CTA: muted, clearly disabled, paired with explanatory text.
- Warning/placeholder: clear label plus neutral/warning treatment; do not rely on color alone.
- Do not overdefine full tokens yet.

## 7. Home Page Final Visual Spec

### 1. Navbar

- Visual goal: clear orientation and persistent Download access.
- Layout: wordmark left; Product/Pricing/Docs/Contact; language switcher; Download CTA right.
- Hierarchy: Download CTA is strongest item.
- CTA placement: far right desktop; prominent in mobile menu.
- Content behavior: no Login/Admin prominence in M1.
- Desktop: single row if space permits.
- Tablet: collapse links if bilingual labels crowd.
- Mobile: menu with Download first, then links, then language.
- Bilingual notes: labels must flex or collapse; no fixed-width nav labels.
- Accessibility: visible focus, current page state, meaningful labels.

### 2. Hero

- Visual goal: explain product and convert.
- Layout: copy + CTA + trust microcopy paired with product visual.
- Hierarchy: headline, subheadline, primary CTA, secondary CTA, trust microcopy.
- CTA placement: immediately after subheadline.
- Content behavior: product promise, not technical docs.
- Desktop: two-column copy/visual layout.
- Tablet: two-column if space; otherwise stacked.
- Mobile: copy, Download CTA, secondary CTA, trust microcopy, visual.
- Bilingual notes: headline can wrap; CTA labels remain short.
- Accessibility: copy and CTA before decorative/product visual.

### 3. Trust / Compatibility Strip

- Visual goal: reduce download hesitation.
- Layout: compact strip or small cards.
- Hierarchy: platform, Android requirement, privacy/trust, support.
- CTA placement: optional text link only.
- Desktop: horizontal strip.
- Tablet/mobile: 2x2 or stacked.
- Bilingual notes: short labels only.
- Accessibility: no icon-only messages.

### 4. Key Benefits

- Visual goal: communicate value quickly.
- Layout: 3-card grid.
- Hierarchy: benefit title, short supporting copy.
- CTA placement: none on desktop; optional text link on mobile if needed.
- Desktop: 3 columns.
- Tablet: 2 columns.
- Mobile: stacked.
- Bilingual notes: flexible card heights.
- Accessibility: meaningful card headings.

### 5. How It Works

- Visual goal: make starting feel simple.
- Layout: simple 3-step flow.
- Hierarchy: Download, connect device, view/control.
- CTA placement: optional after flow.
- Desktop: horizontal steps.
- Tablet/mobile: stacked steps.
- Bilingual notes: short step labels.
- Accessibility: steps should be ordered semantically later.

### 6. Feature Highlights

- Visual goal: add product substance.
- Layout: feature cards with optional product visual.
- Hierarchy: key feature, short explanation, optional supporting link.
- CTA placement: secondary Docs/Pricing link only.
- Desktop: mixed text/visual layout.
- Tablet/mobile: stacked.
- Bilingual notes: avoid dense matrices.
- Accessibility: visuals need text equivalents later.

### 7. Download CTA Section

- Visual goal: final conversion.
- Layout: CTA band with headline, trust copy, Download CTA, Quickstart link.
- Hierarchy: Download CTA strongest.
- CTA placement: central.
- Desktop/tablet/mobile: centered and clear.
- Bilingual notes: CTA/support copy concise.
- Accessibility: explicit button labels and focus state.

### 8. FAQ Preview

- Visual goal: reduce common hesitation.
- Layout: low-density list or disclosure.
- Hierarchy: question first, short answer.
- CTA placement: Docs/Quickstart link.
- Desktop/tablet/mobile: readable stacked list.
- Bilingual notes: answers can expand.
- Accessibility: disclosure semantics later.

### 9. Footer

- Visual goal: trust and navigation.
- Layout: grouped links, legal/company info, language backup.
- Hierarchy: Product, Docs, Legal, Contact, Language.
- CTA placement: optional low-emphasis Download link.
- Desktop: columns.
- Mobile: stacked groups.
- Bilingual notes: legal/company text wraps.
- Accessibility: grouped headings and clear link text.

## 8. Download Page Final Visual Spec

### 1. Navbar

- Same visual treatment as Home.
- Download CTA remains visible.
- Language switcher route-based.

### 2. Download Hero

- Visual goal: convert with confidence.
- Layout: copy + Download CTA paired with platform/download card.
- Hierarchy: headline, compatibility copy, CTA state, trust microcopy.
- CTA placement: under copy and/or platform card.
- Real download state: active primary Download CTA.
- Coming Soon state: disabled / coming-soon CTA with clear explanation.
- Desktop: two-column hero.
- Tablet/mobile: stacked with CTA early.
- Bilingual notes: short headline and CTA.
- Accessibility: CTA state must be clear.

### 3. Windows Primary Platform Card

- Visual goal: make platform choice clear.
- Layout: card with Windows label, compatibility metadata, status, CTA.
- Hierarchy: platform name, recommended status, requirements, CTA.
- CTA placement: inside card.
- Real download state: active CTA only if real link confirmed.
- Coming Soon state: disabled / coming-soon CTA.
- Desktop: card near hero.
- Mobile: card immediately after hero CTA/trust copy.
- Bilingual notes: keep platform labels stable.
- Accessibility: recommended/disabled states require text labels.

### 4. Coming Soon / Unavailable State

- Visual goal: honest unavailable download state.
- Layout: disabled CTA + explanation.
- Copy: "Download link coming soon." / "下載連結即將提供。"
- Behavior: no fake download.
- Accessibility: disabled semantics and explanation.

### 5. Trust and Safety Notes

- Visual goal: reassure installation.
- Layout: compact trust strip/cards near platform CTA.
- Content: publisher, screen-content privacy, third-party notices, support.
- Avoid vague claims.
- Bilingual notes: short, verifiable copy.

### 6. Compatibility / System Requirements

- Visual goal: confirm fit.
- Layout: requirement cards or simple table.
- Content: Windows 10/11, x64, Android 7.0+ recommended, USB debugging, USB/Wi-Fi ADB.
- Metadata: version/date/file size/checksum only if real.
- Mobile: stacked label/value rows.

### 7. Installation Steps

- Visual goal: show what happens next.
- Layout: 3-4 numbered steps.
- Content: Download, open/install, enable USB debugging, connect device, quickstart if needed.
- Keep details below main CTA.
- Link to docs for full setup.

### 8. Troubleshooting / FAQ

- Visual goal: answer common issues.
- Layout: disclosure/list.
- Topics: failed download, unsupported platform, security warning, install blocked, device not appearing.
- Keep concise and link to docs/support.

### 9. Secondary CTA Area

- Visual goal: repeat conversion after details.
- Layout: CTA band with same state as primary CTA.
- Real download state: active CTA.
- Coming Soon state: disabled / coming-soon.
- Secondary link: Quickstart or support.

### 10. Footer

- Same shared footer.
- Include legal/contact/language.

Important:

- Do not invent real links, versions, file sizes, release dates, checksums, or unsupported platforms.

## 9. CTA Visual States

| CTA state | Label | Visual priority | Behavior | Accessibility requirement | Use when | Do not use when |
|---|---|---|---|---|---|---|
| Primary active Download CTA | Download for Windows / 下載 Windows 版本 | Highest | Real download action | Announce as actionable download/link | Real target confirmed | Target unknown |
| Disabled Coming Soon CTA | Download link coming soon / 下載連結即將提供 | High location, disabled behavior | No download action | Disabled semantics + explanation | No real target exists | Real target confirmed |
| Secondary CTA | View pricing / Read quickstart | Medium | Navigate to support decision page | Clear link label | Supporting action | It competes with Download |
| Navbar CTA | Download | High persistent | Goes to Download page | Clear label and focus | All pages | It hides language/menu |
| Footer CTA | Download | Low | Goes to Download page | Descriptive link | Footer support | It competes visually |
| Platform card CTA | Download for Windows | High contextual | Downloads platform only if real | Include platform in label | Platform link confirmed | Platform unsupported |

## 10. Language Switcher Visual Spec

- Desktop navbar placement: right side near Download CTA, lower priority than Download.
- Mobile menu placement: visible in menu after primary Download CTA and main links.
- Footer fallback: include language access in footer.
- Current language state: visible text label.
- Available language state: clear selectable text.
- Accessible labels: use "Language" / "語言"; do not rely on flags only.
- Auto-redirect: not included unless later confirmed.

## 11. Routing Representation

Conceptual route placeholders:

- Home: `[locale]/`
- Download: `[locale]/download`

Exact implementation routes will be finalized later.

## 12. Platform Card Visual Spec

- Windows primary card visual hierarchy: platform name, recommended state, requirements, CTA state, trust note.
- Active state: only if real link exists.
- Coming Soon state: disabled / coming-soon CTA with explanation.
- Hidden behavior: hide unconfirmed platforms.
- No fake metadata.
- Optional placeholder metadata only if clearly marked.

## 13. Responsive Visual Spec

- Desktop: two-column heroes, card grids, full navbar.
- Tablet: reduced columns, earlier stacking if bilingual content crowds.
- Mobile: single column, CTA early, platform card near top.
- Navbar: mobile menu with Download first.
- Hero: stack copy before visual.
- Cards: stack vertically.
- CTA placement: no sticky mobile CTA in first version.
- Bilingual wrapping: allow multi-line text; no fixed-height text containers.

## 14. Accessibility Visual Requirements

- Clear focus states.
- Logical keyboard order.
- Sufficient contrast, especially near-black text on `#00E5CC`.
- Disabled CTA clarity.
- No color-only meaning.
- Touch target sizing conceptually mobile-friendly.
- Reduced motion preference.
- Language switcher accessible labels.
- FAQ accessibility via proper disclosure semantics later.

## 15. Anti-Legacy UI Rules

- Do not reuse old project UI.
- Do not reuse old layout/CSS/components unless specifically approved.
- Do not mimic legacy download pages.
- Do not copy reference site identity.
- Use references only for direction, not replication.

## 16. Review Checklist Before `/DESIGN.md`

- [ ] Home visual hierarchy approved.
- [ ] Download visual hierarchy approved.
- [ ] CTA states approved.
- [ ] Coming Soon behavior approved.
- [ ] Windows-only / Windows-primary platform display approved.
- [ ] Language switcher placement approved.
- [ ] No sticky mobile CTA approved.
- [ ] Bilingual layout approved.
- [ ] Accessibility direction approved.
- [ ] No fake data included.
- [ ] No implementation assumptions hidden.

## 17. Remaining Decisions Before `/DESIGN.md`

- Exact route names.
- Exact content copy.
- Final confirmed real download link.
- Windows support confirmation if still not final.
- Final typography scale.
- Final spacing scale.
- Final token names.
- Final component inventory.
- Analytics decision if needed.
- Legal/privacy copy if Notify Me returns later.

## 18. Recommended Next Step

Recommended sequence:

1. Human review of `docs/final-visual-spec.md`.
2. If approved, create `/DESIGN.md`.
3. After `/DESIGN.md`, create implementation plan.
4. Only after that begin UI implementation.
