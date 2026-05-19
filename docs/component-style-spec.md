# Component Style Spec

This document defines reusable component style direction for M1 Home and Download pages. It is conceptual only: no code, components, wireframes, or legacy UI reuse.

## 1. Purpose

Define reusable component style rules, interaction direction, responsive behavior, bilingual considerations, and anti-patterns for M1 UI implementation planning.

## 2. Global Component Principles

- Keep light-first hybrid consistency.
- Prioritize consumer-friendly clarity.
- Add technical trust without making pages feel docs-first.
- Preserve Download CTA hierarchy across all components.
- Design accessibility-first interactions.
- Make every component resilient to English + Traditional Chinese.
- Do not reuse or infer old project UI, CSS, spacing, colors, components, or interaction patterns.
- Borrow from references conceptually only; do not clone Vercel, Linear, Resend, Mintlify, Raycast, or any other brand.

## 3. Color Token Direction

- Primary accent: `#00E5CC`.
- Text on primary accent: near-black / very dark, pending contrast verification.
- Neutral backgrounds: white, off-white, warm light gray, pale cool gray.
- Elevated card surfaces: subtle neutral surface, low border contrast, no heavy panels.
- Dark surfaces: near-black or charcoal, used selectively for hero media, feature highlight, Download CTA block, or footer.
- Borders: subtle neutral borders; `#00E5CC` only for focus, selected, or key active states.
- Focus rings: visible, likely `#00E5CC` or high-contrast equivalent.
- Success/warning/error/info: use conceptually distinct colors plus text labels; exact palette Needs confirmation.
- Disabled states: muted surface, muted text, clear label. Do not rely on opacity alone.
- Hover states: subtle background or border change; avoid dramatic color shifts.
- Do not use `#00E5CC` as full-page background, all-card border, large decorative wash, or heavy glow.

## 4. Typography Token Direction

- Heading hierarchy: confident, concise, readable; avoid extreme display type that breaks Traditional Chinese.
- Body text: comfortable line length and line height.
- Small/meta text: use for platform, version, file size, checksum, and trust microcopy.
- CTA text: short, direct, medium weight.
- Technical/version labels: restrained mono style is acceptable, but avoid making the page feel like a terminal.
- English + Traditional Chinese: support mixed scripts cleanly.
- Line height: generous enough for Chinese readability.
- Font weight: avoid overly thin type for body or CTA text.
- Text expansion: components must allow wrapping and flexible height.

## 5. Spacing / Radius / Shadow Direction

- Section spacing: generous but not sparse; Home and Download should feel focused.
- Card padding: enough for bilingual text and metadata; avoid cramped cards.
- Button padding: wide enough for touch and bilingual labels.
- Navbar spacing: compact but not crowded.
- Responsive spacing: reduce columns before shrinking text too much.
- Border radius: modern moderate radius; avoid both sharp legacy panels and overly playful pills everywhere.
- Shadow/elevation: subtle only; prefer border and surface contrast over heavy shadows.
- Avoid heavy legacy panels, dense admin-like boxes, and outdated dashboard styling.

## 6. Interaction State Direction

- Hover: subtle color/surface/border shift.
- Focus-visible: strong visible ring; keyboard users must see location.
- Active/pressed: slight tonal change.
- Disabled: clear text and semantics; disabled Download must not look like an active download.
- Loading: only when real action exists.
- Selected: use label + visual state, not color alone.
- Error: clear text and recoverable action.
- Success: clear text, not just green.
- Reduced motion: transitions should be optional and subtle.
- Avoid color-only feedback.

## 7. Navbar

- Purpose: orient users and keep Download accessible.
- Desktop structure: wordmark left, main nav center/left, language access, Download CTA right.
- Mobile structure: compact trigger, Download prominent inside menu, language access visible.
- Nav item style: neutral text, clear hover/focus, minimal decoration.
- Active state: subtle underline, background, or accent line.
- Language switcher: Needs confirmation; reserve space.
- Download CTA placement: desktop far right; mobile near top or bottom as a persistent primary action.
- Sticky behavior: optional; if sticky, keep height compact and non-intrusive.
- Visual treatment: light/neutral by default.
- Bilingual behavior: nav labels must fit or gracefully wrap/collapse.
- Accessibility: keyboard navigation, visible focus, clear current page.
- Anti-patterns: crowded nav, account/admin prominence in M1, legacy navbar styling, hiding Download.

## 8. Hero

- Purpose: explain product and drive primary CTA.
- Home hero style: clear product promise, short subheadline, product visual, Download CTA.
- Download hero style: platform clarity, trust microcopy, Download CTA, platform card/visual.
- Headline/subheadline: direct, readable, not overly clever.
- CTA group: one primary Download CTA, one secondary link max.
- Trust microcopy: near CTA, short and specific.
- Visual/media area: sanitized product screenshot or product-style frame; no old UI unless explicitly approved.
- Light/dark surface: light-first; dark media frame or selective dark hero area allowed.
- Responsive: text and CTA first on mobile, visual below.
- Bilingual: allow headline/subheadline wrapping.
- Anti-patterns: abstract hero, browser share as live, dashboard as live, neon/cyber look.

## 9. CTA Buttons

- Primary CTA: Download-focused, highest visual priority.
- Secondary CTA: neutral outline or text link.
- Tertiary/text CTA: low emphasis for docs/support.
- Download CTA special rules: may use `#00E5CC` background with near-black text after contrast check.
- Placeholder/disabled CTA: must clearly say not ready; must not behave like real download.
- CTA labels:
  - English: "Download for Windows"
  - Traditional Chinese: "下載 Windows 版本"
- Icon usage: optional, small, non-decorative; do not rely on icon alone.
- Hover/focus/active/loading: subtle, accessible, and meaningful.
- Anti-patterns: white text on teal without verification, multiple primary buttons, fake download CTA, heavy glow.

## 10. Cards

- General direction: clean surfaces, subtle borders, flexible height.
- Feature cards: short heading, concise value, optional icon.
- Benefit cards: 3-card layout on desktop, stacked on mobile.
- Download/platform cards: platform, state, requirements, CTA, metadata if real.
- Requirement cards: concise technical labels.
- FAQ cards: readable, low visual weight.
- Selected/recommended state: label + subtle accent, not color alone.
- Disabled/unavailable state: clear label and reduced emphasis.
- Hover/focus: only interactive cards need hover/focus.
- Responsive: stack cards before reducing readability.
- Bilingual: allow text wrapping and variable heights.
- Anti-patterns: identical card wall, accent border on every card, fixed heights that break Chinese text.

## 11. Platform Selector

- Purpose: help users choose the correct download.
- Structure: recommended Windows card first; optional list/cards for other platforms only if confirmed.
- Recommended platform state: "Recommended" / "M1 recommended" label.
- Manual selection: only if more than one platform is shown.
- Unsupported platform state: clearly "Coming later" or "Not available" if approved.
- Placeholder download state: label as placeholder/coming soon; do not download.
- Compatibility metadata: OS, architecture, Android requirement, connection requirement.
- Mobile layout: cards stack; primary card first.
- Bilingual labels: keep platform names stable; localize explanatory text.
- Accessibility: selected/recommended/disabled states must be announced via text.
- Anti-patterns: fake platform availability, auto-detect without fallback, cluttered matrix.

## 12. Trust / Security Note

- Purpose: reduce install anxiety.
- Visual treatment: compact card/strip near CTA.
- Copy tone: calm, specific, verifiable.
- Icon usage: optional; do not use alarming icons.
- Placement: near Download CTA and/or below platform card.
- Verification/checksum/version/date: show only real values or clear placeholders.
- Privacy/security caution: no vague guarantees, no unsupported SOC2, no "100% safe".
- Bilingual: short claims, avoid legal-heavy wording.
- Anti-patterns: exaggerated trust claims, fake checksum, burying security copy far below CTA.

## 13. Compatibility / System Requirements Block

- Purpose: confirm user can run the app.
- Info hierarchy: platform/OS, architecture, Android version, connection requirement, notes.
- Table vs cards: cards for short page sections; table/list for dense requirements.
- Version/date/file size: show only if real or clearly placeholder.
- Unsupported state: clear label and support path.
- Link to docs: use for deeper setup/troubleshooting.
- Mobile: stack rows/cards with labels.
- Bilingual: keep technical terms concise.
- Anti-patterns: unsupported Android claims, long docs above CTA, cramped tables on mobile.

## 14. Installation Steps

- Purpose: show what happens after download.
- Step layout: 3-4 simple steps.
- Numbered steps: recommended for clarity.
- Platform-specific variants: only if multiple platforms are confirmed.
- Link-out: full docs/quickstart for details.
- Visual density: light and reassuring, not technical manual.
- Mobile: vertical steps.
- Bilingual: short titles, concise descriptions.
- Anti-patterns: ADB internals, backend/license details, too many edge cases.

## 15. FAQ / Disclosure

- Purpose: reduce hesitation.
- Accordion/disclosure direction: acceptable for FAQ, but simple visible list is also fine.
- Question style: user-centered, direct.
- Answer style: short, link to docs for more.
- Default open/closed: closed by default unless there are only 2-3 critical items.
- Mobile: full-width, comfortable tap targets.
- Accessibility: proper disclosure semantics in implementation later.
- Bilingual: questions should wrap cleanly.
- Anti-patterns: full troubleshooting docs, legal walls, hidden critical download caveats.

## 16. Footer

- Purpose: legal, contact, trust, navigation.
- Link groups: Product, Docs, Legal, Contact, optional language access.
- Download CTA: optional text link, not competing with main CTA.
- Language behavior: Needs confirmation; reserve space.
- Trust/legal/support: include company name, Privacy, Terms, Security, support/contact.
- Visual treatment: light neutral or restrained dark.
- Mobile: stacked groups, no tiny link clusters.
- Anti-patterns: clutter, unsupported account/admin links, fake social links/proof.

## 17. Forms / Notify Me Optional Pattern

Use only if placeholder download or future platform waitlist needs it.

- When to use: non-Windows platform notify, unavailable download, or launch notification.
- Email field: simple, clear, optional for M1.
- Consent/privacy copy: short and explicit.
- Success/error states: clear text, no color-only status.
- Bilingual: labels and consent copy must be localized.
- Anti-patterns: blocking Download behind email, vague subscription consent, fake success.

## 18. Icons / Illustrations / Visual Assets

- Icon style: simple line icons or minimal glyphs, consistent stroke.
- Illustration direction: restrained, product-supporting, not decorative-first.
- Product visual direction: sanitized screenshots or app-like frames.
- Avoid decorative overload.
- Do not copy brand assets from references.
- Glow/gradient: subtle only around CTA/product visual if useful.
- Bilingual neutrality: icons should not depend on English-only metaphors.

## 19. Motion Direction

- Subtle transitions only.
- Allowed: hover, focus, disclosure open/close, product visual emphasis, CTA focus.
- Not allowed: heavy animation, looping backgrounds, neon pulses, gaming/crypto motion.
- Reduced motion: must be supported in implementation later.
- Motion should never compete with Download CTA.

## 20. Responsive Rules

- Desktop: clear nav, hero split layout, card grids.
- Tablet: reduce columns, keep CTA visible.
- Mobile: single column, Download CTA early, platform card first on Download page.
- Sticky CTA: optional; Needs confirmation.
- Bilingual expansion: allow wrapping and flexible height.
- Touch targets: large enough for comfortable mobile use.
- Collapse rules: stack cards/sections before shrinking text too much.

## 21. Accessibility Requirements

- Contrast: verify all text, especially near-black on `#00E5CC`.
- Keyboard navigation: all interactive elements reachable.
- Focus-visible: always visible.
- ARIA/disclosure: implement conceptually later for FAQ/disclosures.
- Disabled semantics: placeholder buttons must not behave as active downloads.
- Screen reader clarity: label external, disabled, placeholder, selected, recommended states.
- Touch targets: mobile-friendly.
- Reduced motion: support later.
- Avoid color-only meaning.

## 22. Component Anti-Patterns

- Legacy UI resemblance.
- Overuse of `#00E5CC`.
- White text on `#00E5CC` without contrast verification.
- Heavy neon/glow.
- Brand cloning.
- Docs-first visual density.
- Weak Download CTA.
- Inconsistent card styles.
- Placeholder CTA pretending to download.
- Bilingual layout breakage.
- Color-only status indication.
- Fake download links, fake release data, fake checksums.

## 23. Open Questions / Needs Confirmation

- Default locale.
- i18n routing.
- Language switcher placement and behavior.
- Final Download CTA target.
- Whether platform selector is Windows-only or multi-platform.
- Whether sticky mobile CTA is desired.
- Whether version, release notes, checksum, file size, or date appear in M1 UI.
- Final bilingual legal/security copy.
- Final analytics event names for Download interactions.
- Exact success/error behavior for optional notify form.
