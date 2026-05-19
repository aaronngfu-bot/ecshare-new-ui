# Design Reference Selection

This document selects design references only. It does not define the final UI style, create wireframes, create components, or adopt any external brand identity.

## 1. Project Context Summary

Current UI needs:

- Fresh UI direction.
- Old project UI must not be reused as visual reference.
- Home page and Download page are top M1 priorities.
- Download CTA is the primary conversion goal.
- English + Traditional Chinese support is required for M1.
- Download page must feel trustworthy and clear.
- Download implementation is currently static/placeholder/external-link based.
- Primary brand/accent color is `#00E5CC`.
- UI should be polished, modern, clear, trustworthy, and conversion-focused.

## 2. Confirmed Visual Anchor

Primary brand/accent color: `#00E5CC`.

Impact on UI:

- Suitable roles: primary accent, Download CTA background, focus ring, active nav state, small highlights, status accents, subtle line details, and product-glow moments if restrained.
- Unsuitable roles: large full-page backgrounds, heavy gradients, large text fields, full-section color washes, or all-card borders.
- Contrast considerations: if used as a button background, text should likely be very dark rather than white unless contrast is verified.
- CTA usage: strong candidate for the primary Download CTA because it is vivid and distinctive.
- Background/surface compatibility: works best on dark, near-black, charcoal, or very light neutral surfaces; avoid placing it beside many saturated colors.
- Risks if overused: can become overly neon, crypto-like, gaming-like, or visually tiring.
- Reference-selection impact: prefer references with disciplined accent systems, strong neutral surfaces, high clarity, and CTA restraint. Avoid references whose brand color system would fight `#00E5CC`.

## 3. Selection Criteria

Design references should be evaluated by:

- Compatibility with `#00E5CC`.
- Fit for a product landing page.
- Fit for Download CTA conversion.
- Fit for trust and credibility.
- Fit for bilingual English + Traditional Chinese content.
- Clear information hierarchy.
- Modern polished UI.
- Responsive layout strength.
- Avoidance of legacy UI resemblance.
- Avoidance of overly brand-specific visual identity.
- Avoidance of decorative styles that reduce clarity.
- Avoidance of color systems that conflict with `#00E5CC`.

## 4. Candidate Scoring Table

Scores: 1 = weak, 5 = strong. For Clone risk and Visual conflict risk, higher means higher risk.

| Reference | Landing page fit | Download CTA fit | Trust/credibility fit | Bilingual layout fit | `#00E5CC` compatibility | Technical/product clarity | Clone risk | Visual conflict risk | Overall suitability | Notes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| Vercel | 5 | 5 | 5 | 4 | 5 | 5 | 4 | 2 | 5 | Excellent neutral precision and product clarity; avoid becoming a Vercel clone. |
| Linear | 5 | 4 | 5 | 5 | 4 | 5 | 4 | 2 | 5 | Strong hierarchy and restrained polish; good for bilingual density. |
| Raycast | 5 | 5 | 4 | 4 | 4 | 5 | 4 | 3 | 4 | Great premium desktop-tool energy; avoid copying gradients/glow too closely. |
| Resend | 4 | 4 | 5 | 5 | 5 | 5 | 3 | 2 | 5 | Minimal developer trust, strong for clear docs/download content. |
| Mintlify | 4 | 4 | 5 | 5 | 5 | 5 | 3 | 2 | 5 | Reading-optimized, strong for bilingual docs/legal/download clarity. |
| Supabase | 4 | 4 | 4 | 4 | 5 | 5 | 4 | 2 | 4 | Dark emerald/code-first fit works with teal, but avoid looking like Supabase. |
| Cursor | 5 | 4 | 4 | 4 | 4 | 5 | 5 | 3 | 4 | Good AI/dev product energy, but clone risk is high. |
| Warp | 4 | 4 | 4 | 4 | 4 | 5 | 3 | 3 | 4 | Strong terminal/product clarity; may be too IDE-like if overused. |
| HashiCorp | 4 | 4 | 5 | 5 | 4 | 5 | 3 | 2 | 4 | Enterprise-clean and trustworthy; may feel too sober alone. |
| Sanity | 4 | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 3 | Strong editorial product marketing, but coral-red accent may conflict. |
| Stripe | 5 | 4 | 5 | 4 | 2 | 4 | 5 | 5 | 3 | Great structure, but purple-gradient identity conflicts and clone risk is high. |
| Apple | 5 | 4 | 5 | 4 | 3 | 4 | 5 | 3 | 3 | Premium clarity, but image/cinematic dependence and clone risk are high. |
| Shopify | 4 | 4 | 4 | 3 | 4 | 3 | 4 | 4 | 3 | Neon green/dark commerce feel could work partially, but may feel retail. |
| NVIDIA | 4 | 4 | 4 | 3 | 3 | 4 | 4 | 5 | 3 | Technical power, but green-black energy could conflict or feel gaming/GPU. |
| The Verge | 3 | 2 | 3 | 3 | 3 | 2 | 4 | 5 | 2 | Acid editorial energy risks distracting from Download CTA. |

## 5. Recommended References

### 1. Vercel

- Why it fits: precise, modern, product-led, conversion-friendly, and highly readable.
- Works with `#00E5CC`: neutral black/white system can let teal become the only strong accent.
- Useful parts: hierarchy, spacing discipline, CTA clarity, technical credibility.
- Do not copy: exact monochrome identity, Geist/Vercel-like hero patterns too closely.
- Risk if overused: site may look like a Vercel clone or generic developer platform.
- Suggested influence weight: 25%.

### 2. Linear

- Why it fits: polished, restrained, engineer-focused, and strong at dense but readable information hierarchy.
- Works with `#00E5CC`: teal can replace purple as a precise accent/focus color.
- Useful parts: minimal sections, calm surfaces, interaction restraint, bilingual-friendly layout density.
- Do not copy: Linear's exact purple mood, issue-tracker/productivity metaphors.
- Risk if overused: too subtle or too productivity-app-like.
- Suggested influence weight: 20%.

### 3. Resend

- Why it fits: developer trust, minimal dark UI, strong technical clarity, and documentation-adjacent presentation.
- Works with `#00E5CC`: monochrome/neutral base can support teal CTA and focus states cleanly.
- Useful parts: sparse developer credibility, code/technical labels, clear page rhythm.
- Do not copy: overly email/API-specific patterns.
- Risk if overused: may feel too sparse for a product with visual mirroring.
- Suggested influence weight: 20%.

### 4. Mintlify

- Why it fits: excellent for docs, download instructions, bilingual reading, and support/trust content.
- Works with `#00E5CC`: green-accent reading system can adapt toward teal if kept restrained.
- Useful parts: documentation clarity, navigation, reading surfaces, responsive content structure.
- Do not copy: docs-product identity too heavily; M1 still needs a product landing feel.
- Risk if overused: Home page could feel like documentation instead of a product site.
- Suggested influence weight: 15%.

### 5. Raycast

- Why it fits: premium desktop-tool energy and strong conversion/product presentation.
- Works with `#00E5CC`: teal can work as a vibrant accent on dark chrome if glow is restrained.
- Useful parts: desktop-tool polish, high-intent CTA styling, app/product feel.
- Do not copy: strong gradients, exact dark chrome, Raycast brand energy.
- Risk if overused: may become too glossy or too close to another productivity app.
- Suggested influence weight: 10%.

Suggested remaining 10% should come from project-specific judgment rather than direct reference copying.

## 6. Rejected / Lower Priority References

| Reference | Reason |
|---|---|
| Stripe | Strong structure, but purple-gradient identity conflicts with `#00E5CC` and clone risk is high. |
| Apple | Premium and clear, but too image/cinematic and brand-specific for a bilingual download-focused developer tool. |
| Shopify | Dark/neon commerce energy may pull the site toward retail/e-commerce. |
| NVIDIA | Technical power aesthetic risks gaming/GPU associations and green conflict. |
| The Verge | Editorial acid-mint/ultraviolet style could distract from Download CTA. |
| Binance | Crypto/trading urgency conflicts with trust/download goals and teal could look crypto-like. |
| PlayStation | Gaming/console retail feel is wrong for a professional developer tool. |
| Nike | Retail/photography/large-type system is not suitable for bilingual product download pages. |
| Runway | Cinematic creative-tool aesthetic is too image/video dependent. |
| Figma | Multi-color playful identity may conflict with a single strong teal anchor and conversion clarity. |

## 7. Proposed Hybrid Direction

This is not the final UI style.

- Overall mood: modern, polished, technical, trustworthy, conversion-focused.
- Light / dark / hybrid: likely hybrid with dark hero/product sections and lighter reading surfaces for docs/legal/download details. Needs confirmation.
- Layout influence: Vercel/Linear for hierarchy, Resend/Mintlify for clarity, Raycast for desktop-tool polish.
- CTA influence: strong, simple Download CTA using `#00E5CC` with very dark text if contrast is verified.
- Typography influence: clean sans, restrained mono accents for technical/support details.
- Color influence: neutral surfaces with `#00E5CC` as accent/CTA/focus/highlight, not full-page background.
- Download page influence: Mintlify/Resend clarity plus Vercel/Linear hierarchy; avoid artifact-heavy backend feeling.
- Bilingual UI influence: Linear/Mintlify-style spacing and clean navigation to handle English + Traditional Chinese without crowding.

## 8. Questions for Human Confirmation

- Do you prefer light, dark, or hybrid?
- Should `#00E5CC` be accent-only, or can it be primary CTA background?
- Should the site feel more developer-focused or more consumer-friendly?
- Should the brand feel more premium or more practical?
- Are subtle gradients or glow acceptable, or should the UI stay flat and restrained?
- Should Download page feel like a product app landing page or a documentation utility page?
- Should the language switcher be visible in header, footer, mobile nav, or all three?
- Should Traditional Chinese get equal visual priority, or secondary language access?

## 9. Recommendation

Most recommended 3 references:

1. Vercel
2. Linear
3. Resend

Optional 4th / 5th references:

4. Mintlify
5. Raycast

Recommended next actions:

- Yes, next step should read the selected `DESIGN.md` files for Vercel, Linear, Resend, Mintlify, and Raycast.
- Yes, after reading selected references, proceed to `docs/ui-style-direction.md`.
- Before finalizing `ui-style-direction.md`, human confirmation is needed for light/dark/hybrid preference, `#00E5CC` CTA usage, gradient/glow tolerance, language switcher expectations, and Download page feel.
