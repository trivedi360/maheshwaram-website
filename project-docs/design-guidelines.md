# Hotel Maheshwaram Palace — Design Guidelines

## 1. Design direction
The approved direction is **Rose & Burgundy — Contemporary Luxury Boutique Hotel**. Nikosta owns website design, including layout and the application of the approved palette and typography.

Use warm surfaces, editorial serif type, asymmetrical compositions, and authentic hotel photography. Give each page a layout suited to its content and use the same controls, spacing, and palette throughout.

Avoid:
- Overcrowded layouts
- Oversaturated colours
- Excessive gradients
- Heavy shadows, excessive animation, and unnecessary decoration
- Generic template-like sections
- Unsupported luxury claims or visual promises

## 2. Brand identity
- Use **Hotel Maheshwaram Palace** as the public name in headings, metadata, and accessible labels as appropriate.
- The owner-confirmed logo is supplied in the attached `MP Hotel Luxury Brand Asset Sheet.png`. It shows MP HOTEL crest and wordmark variants, including gold and monochrome treatments.
- Use the transparent black horizontal MP HOTEL logo on the ivory header. Preserve its original proportions, artwork and colour.
- Nikosta selects suitable variants for the header, footer, and small icon uses. Prepare individual web-ready exports from the approved artwork and check legibility, contrast, and background treatment at the intended sizes.
- Do not invent an approved symbol, slogan or brand story.

## 3. Colour system

| Colour | Hex | CSS variable |
|---|---|---|
| Baby Pink | `#EBC6CE` | `--baby-pink` |
| Deep Burgundy | `#591F35` | `--deep-burgundy` |
| Warm Ivory | `#FAF3EF` | `--warm-ivory` |
| Dusty Rose | `#D99BAA` | `--dusty-rose` |
| Charcoal Plum | `#30242A` | `--charcoal-plum` |
| Soft Champagne | `#C5A16D` | `--soft-champagne` |
| White | `#FFFFFF` | `--white` |

Keep colours in the shared tokens in `website-code/src/app/globals.css`. Use Warm Ivory as the primary surface, Deep Burgundy for headings, actions, and dark panels, and Charcoal Plum for body text. Use Baby Pink for selected surfaces and Dusty Rose and Soft Champagne for decorative accents. Use Ivory or Baby Pink for text on Burgundy. Check text, controls, and focus states against their actual backgrounds.

## 4. Typography
- Use Cormorant Garamond for headings, with selective italic emphasis. Use DM Sans for body text, navigation, labels, and buttons.
- Load the Latin variable WOFF2 files through `next/font/local` with `display: swap`. Keep the bundled SIL Open Font Licenses beside the files in `website-code/src/app/fonts/`.
- Launch in English only. Consider Noto Sans Devanagari when Hindi is approved, and verify glyph rendering, line-height, and wrapping then.
- Maintain clear heading hierarchy and comfortable body-text size.
- Avoid overly decorative fonts for long text.

## 5. Layout and imagery
- Mobile-first responsive layout.
- Generous whitespace and consistent spacing.
- Clear content hierarchy and section rhythm.
- Use arched crops, layered image frames, and asymmetrical photo layouts where they fit. Keep the photograph’s subject visible across breakpoints.
- Use authentic, client-approved property photographs.
- Use only approved web-ready copies from `website-code/public/assets/`. Follow the [asset register](../project-assets/asset-register.md) for originals and approvals.
- Do not use stock/AI imagery as if it depicts the actual property.
- Optimise image dimensions/formats and provide useful alt text.

## 6. Interactions
- Clear primary enquiry CTA and restrained secondary actions.
- Consistent button styles and visible hover/focus/active states.
- Keyboard-accessible navigation, forms and gallery controls.
- Subtle motion only; respect reduced-motion preferences.
- Label WhatsApp and email actions separately. Add a calling action only when the calling number is confirmed in the facts register.

## 7. Responsive validation
Test small mobile, large mobile, tablet, laptop and desktop. Avoid horizontal overflow, tiny tap targets and layouts that depend on desktop-only hover.

## 8. Approval workflow
1. Present a homepage visual concept using the approved palette and typography.
2. Select logo variants and prepare web-ready exports for the intended placements.
3. Review the concept and asset treatments with Nikosta.
4. Record the approved variants and design tokens.
5. Apply the approved system consistently.
