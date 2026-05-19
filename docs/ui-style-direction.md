# UI Style Direction

This document defines style direction only. It does not implement UI, create components, create wireframes, or adopt any external brand identity.

Selected DESIGN.md files read:

- Vercel
- Linear
- Resend
- Mintlify
- Raycast

## 1. Direction Summary

Use a light-first hybrid style: most sections should be light or neutral for readability, trust, and bilingual clarity. Dark surfaces can appear selectively in the hero, feature highlights, Download CTA block, or footer.

The UI should feel consumer-friendly, modern, polished, and conversion-focused, with enough technical trust to reassure developers, QA engineers, support teams, and team leads. It must not preserve, infer, or reuse the old project's visual style.

## 2. Design Principles

- Fresh UI direction over legacy continuation.
- Download CTA is the primary conversion goal.
- Home and Download pages are first-priority design targets.
- Product landing first, documentation utility second.
- Clear hierarchy over decorative complexity.
- Trust and clarity over hype.
- English + Traditional Chinese must fit comfortably.
- Use references conceptually; do not clone brand identities.

## 3. Color System Direction

- Primary accent: `#00E5CC`.
- Recommended neutral backgrounds: white, off-white, warm light gray, and very pale cool gray.
- Recommended dark surfaces: near-black, charcoal, and muted dark panels used sparingly.
- CTA usage: `#00E5CC` may be the primary Download CTA background.
- Text contrast: use near-black / very dark text on `#00E5CC`. Do not use white text on `#00E5CC` unless accessibility contrast is verified.
- Border/focus/hover usage: use `#00E5CC` for focus rings, active states, subtle accent lines, selected states, small icons, and CTA emphasis.
- What not to do: do not use `#00E5CC` as a large full-page background, heavy glow, all-card border, or decorative wash.

## 4. Theme Direction

- Light-first hybrid is confirmed.
- Use light/neutral surfaces for most content sections, pricing, legal, docs, compatibility, and trust content.
- Use dark sections selectively for hero, product screenshot framing, feature highlights, Download CTA block, or footer.
- Do not make the entire site dark, neon, gaming-like, or crypto-like.

## 5. Typography Direction

- General mood: clean, modern, readable, product-led.
- English + Traditional Chinese: choose typography and line-height that can handle mixed scripts without crowding.
- Headings: confident, concise, not overly decorative; avoid extreme display type that breaks Chinese layout.
- Body copy: comfortable reading line-height and moderate width for bilingual content.
- CTA copy: short, direct, and tested in both languages to avoid wrapping issues.
- Technical labels: restrained mono accents are acceptable for platform, version, checksum, or requirement labels.

## 6. Layout Direction

- Home page: clear hero, product screenshot area, concise benefits, use cases, pricing preview, trust, final Download CTA.
- Download page: product landing first, documentation utility second. Start with platform, CTA, trust, compatibility, and next steps; place technical details lower.
- Section spacing: generous but not sparse; avoid overwhelming homepage with documentation.
- Card usage: use cards for features, platform/download options, requirements, trust notes, and FAQ. Avoid walls of identical cards.
- Responsive behavior: mobile nav must account for bilingual labels and possible language switcher. CTA should remain visible and unambiguous.

## 7. CTA Direction

- Primary Download CTA: `#00E5CC` background with near-black text, if contrast passes.
- Secondary CTAs: neutral outline or text links, such as View pricing, Contact sales, or Quickstart.
- Hover/focus states: subtle darkening/lightening, visible focus ring, no aggressive glow.
- Trust-supporting copy: place compatibility, no signup gate, security note, or placeholder-download explanation near the CTA when needed.
- CTA mistakes to avoid: weak hierarchy, multiple competing primary buttons, white text on teal without contrast check, neon glow, disabled-looking primary CTA, or misleading artifact readiness.

## 8. Component Style Direction

Conceptual only. Do not implement yet.

- Navbar: light/neutral by default, compact, clear, bilingual-ready, with Download CTA emphasized.
- Hero: split text + product screenshot, light-first or controlled dark contrast, with Download CTA primary.
- Feature cards: clean, readable, low-border or subtle surface contrast; avoid excessive accent borders.
- Download cards: platform/requirements/trust grouped clearly; do not look like backend artifact tables.
- Platform selector: if needed, Windows primary; other platforms only if confirmed or marked unavailable/coming later.
- Trust/security note: restrained, readable, near CTA but not alarmist.
- FAQ: simple accordion/list style, optimized for reading.
- Footer: bilingual-ready, legal/contact links, possible dark surface if it supports contrast and trust.

## 9. Bilingual UI Direction

- English + Traditional Chinese must be planned from the start.
- Allow for text expansion and different rhythm between scripts.
- Use generous line-height for Chinese readability.
- Avoid tight uppercase-only patterns for core navigation or CTA.
- CTA labels should be short in both languages.
- Mobile menu should not assume English-only nav width.
- Footer/legal links should not collapse awkwardly when bilingual.

## 10. Motion / Glow / Gradient Direction

- Subtle only.
- Allowed: soft CTA focus glow, subtle product screenshot glow, gentle section gradient, small hover transitions.
- Not allowed: heavy neon, cyberpunk effects, gaming lighting, crypto-like gradients, constantly animated backgrounds, or decorative motion that competes with Download CTA.
- Motion should support hierarchy and state, not decoration.

## 11. Reference Influence Map

| Reference | Borrow conceptually | Do not copy | Influence weight | Works with `#00E5CC` by |
|---|---|---|---:|---|
| Vercel | Precision, neutral hierarchy, product clarity, CTA discipline | Exact monochrome/Vercel identity or hero formulas | 25% | Letting teal be the single strong accent on neutral surfaces |
| Linear | Restraint, dense clarity, polished software feel, calm surfaces | Purple identity, issue-tracker feel, too-dark full-site mood | 20% | Replacing purple accent with restrained teal focus/CTA usage |
| Resend | Developer trust, minimal technical labels, sparse credibility | Dark-only email/API-specific mood or editorial serif identity | 15% | Using teal for focused action while keeping technical content minimal |
| Mintlify | Reading clarity, docs/download structure, bilingual-friendly rhythm | Making Home feel like a docs site | 20% | Using teal as controlled documentation/action accent |
| Raycast | Premium desktop-tool feel, product screenshot energy, focused CTA moments | Full dark chrome, strong gradients, Raycast command-palette clone | 10% | Applying subtle teal glow/accent only in hero or CTA block |

Remaining 10% should come from EC-Share-specific product needs and the anti-legacy UI rule.

## 12. Anti-Patterns

- Legacy UI resemblance.
- Reusing old layout, spacing, colors, component styling, or interaction patterns.
- Overuse of `#00E5CC`.
- White text on `#00E5CC` without contrast verification.
- Heavy neon, cyberpunk, gaming, or crypto feel.
- Brand cloning from Vercel, Linear, Resend, Mintlify, Raycast, or any other reference.
- Overly technical docs-first Download page.
- Weak Download CTA hierarchy.
- Hiding Download CTA below too much explanation.
- Making bilingual text feel like an afterthought.
- Showing unavailable backend, dashboard, browser sharing, or artifact pipeline as live.

## 13. Open Questions / Needs Confirmation

- Exact default locale: English or Traditional Chinese.
- i18n routing and language switcher placement.
- Final Download button target before launch.
- Platform selector: Windows-only or broader platform presentation.
- Whether to show version, release notes, checksum, or security note at M1.
- Final legal bilingual copy.
- Whether `#00E5CC` primary CTA treatment passes accessibility contrast in final palette.
- Exact level of subtle gradient/glow acceptable in final mockups.
