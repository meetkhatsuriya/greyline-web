# Greyline Web: Brand guidelines

## Idea
Growth happens in the grey line between marketing and technology. The identity is black, white and warm grey, with a thin grey rule as its signature: section labels, dividers and the "system" line that connects the six departments.

## Logo
Vectorised from the supplied artwork. Files in `public/brand/`.

| Asset | Use |
| --- | --- |
| Wordmark (horizontal): `greyline-wordmark-*` | Primary logo: website header, documents, proposals, email signatures |
| G monogram: `greyline-mark-*` | Favicon, social avatars, watermarks, small spaces |
| Vertical lockup: `greyline-vertical-*` | Square or tall formats: covers, merchandise, slide title cards |
| Social icon: `greyline-social-icon.*` | LinkedIn, Instagram, X, YouTube, WhatsApp Business profile picture |

- **Colour:** white on black (preferred) or black on white/paper. No other colours, gradients, outlines or effects.
- **Clear space:** at least the height of the "e" in the wordmark on every side.
- **Minimum size:** wordmark 90 px / 25 mm wide; monogram 16 px (favicon) / 6 mm.
- **Don't:** stretch, rotate, recolour, add shadows, place on busy photos without a solid panel, or re-typeset the wordmark.

## Colour

| Token | Hex | Role |
| --- | --- | --- |
| Ink | `#0A0A0A` | Primary dark, text on light |
| Paper | `#F3F1EC` | Primary light background |
| Graphite | `#161616` | Secondary dark panels |
| Line | `#D4D0C7` | Rules and borders on light |
| Line (dark) | `#2E2D2B` | Rules and borders on dark |
| Stone | `#8A857C` | Labels, captions |
| Ash | `#B5B0A6` | Body text on dark |
| Mute | `#5E5A54` | Body text on light |
| Signal | `#C8FF4D` | Focus states only, never decorative |

Approximate split: 45% paper, 45% ink, 10% greys.

## Typography
- **Display:** Playfair Display (400–900, plus italic), for headlines, numbers and pull quotes. Set tight (−2.5% tracking, 0.95–1.05 line height). Use italic in grey to add a second voice to a headline.
- **Body:** Geist Sans 400/500, 16–18 px, 1.6 line height.
- **Labels:** Geist Mono, uppercase, 0.72 rem, +14% tracking. Format: `(01) Label`, with a thin grey rule before the label.

## Components
- **Buttons:** fully rounded pills, uppercase 0.8 rem labels, arrow that slides out on hover. Solid ink (primary) or outline (secondary). One primary per section.
- **Layout:** 12-column grid, generous whitespace (sections 7–10 rem vertical), thin rules instead of boxes, few cards.
- **Imagery:** monochrome, high contrast, subtle grain. Prefer real work: screenshots, dashboards, pipelines. No generic stock photos of handshakes or laptops.
- **Motion:** masked line reveals for headlines, soft fade-ups, slow parallax, magnetic buttons. Every animation respects reduced-motion settings.
- **Motion system:** one easing family (expo-out `cubic-bezier(0.16,1,0.3,1)` for entrances and hovers, quart-out for the hero deck, in-out-quart for the menu) and duration tokens: press 140ms, fast 220ms, base 360ms (colour/border/arrows), slow 560ms (large type, shadows), reveal 800ms, line 1100ms. Stagger 0.06s. Transform/opacity only; Tailwind v4 `translate`/`scale`/`rotate` are separate properties and must be named in transition lists. Cursor hover never pauses the results slider, logo rails or marquee (keyboard focus does, slides and bars together). Results bar reaches 100% exactly as its slide starts leaving. Page transitions are enter-only opacity; exit animations break pinned scroll scenes and Lenis restoration.

## Voice
Clear, direct and calm. Specific over clever. No hype, no guarantees, no "revolutionise". Never use em dashes in customer-facing copy. They read as generated filler and weaken trust. Use a comma, colon or full stop instead. Earn trust with proof people can check: live work, written scope, fixed price and date, ownership, honest limits and clear next steps. British spelling on the website, adapted per market in outreach.
