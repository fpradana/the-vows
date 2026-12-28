# THE VOWS — Master Art Direction (authoritative)

**"Arched Garden Invitation"** — Indonesian luxury, romantic maximalism,
editorial photography. This document supersedes every earlier direction
note, including `docs/ART_DIRECTION.md` (minimalist editorial, rejected)
and all session handoffs. If code and this document disagree, this
document wins and the code is a defect.

## Signature (Phase 2B refinement)
The arch is the signature, used **selectively**: hero photograph and
ivory stationery plaque, bride portrait. Complementary vocabulary:
organic oval (story opening), printed sheet (story middle), circle
(story finale), scalloped medallion (vows/countdown), layered rotated
prints (gallery pair), full-bleed album page (closing). Rectangles mean
printed matter. The memorable moment is the opening: arched photograph
under a botanical canopy, overlapped by an ivory arch-topped plaque.
Leaf grounds carry fine paper grain and top light — never flat CSS.
Composition must survive ordinary substitute photography: typography,
frames and material carry the luxury, photographs elevate it.

## Colour roles
- Leaf `#10251d / #1d3a2f` — ground, ceremony, reading plaques.
- Ivory `#f4f0e8 / #fffaf0` — paper, calm reading sections.
- Oxblood `#702c38` — accent, vows, programme ground, offset shadows.
- Antique gold `#c6a86a`, dark gold `#7a5a22` for small text on ivory (AA).
Rich sections (hero, story, vows, closing) alternate with calm sections
(couple, gallery, countdown, programme). Never all rich, never all calm.

## Typography
Gloock = names and display headings only. Crimson Pro = prose, italic
for emotion. Letter-spaced small caps (Crimson, .3em) = functional
labels: chapter eyebrows, story beats, countdown. Body ≥18px mobile,
captions ≥.94rem, CTA ≥1.05rem, touch targets ≥48px. WCAG AA always:
normal text ≥4.5:1, large ≥3:1, measured on rendered colours.

## Batik hierarchy — one motif per section, as material
- Kawung: hero field and vows, large scale (340–420px), veiled ≥86%.
- Truntum: couple, gallery, programme ground, countdown — textile scale
  180–280px, veiled ≥91% behind content.
Never both motifs in one viewport. Never pattern behind names or body
text. `batik:false` in config removes all motif fields cleanly.
Cultural note: truntum is associated with parents at Javanese weddings;
kawung was historically court-restricted; parang is omitted. Simplified
original interpretations, not artisan batik — adat review before
commercial claims.

## Botanicals as architecture
Canopy at top, garland at sides, cluster at a frame's foot. Botanicals
frame focal points; they never cross faces, names or body text, and
never repeat as identical corner stickers. Kenanga is desaturated to
sit in the photograph's world. Mobile opacity is reduced before any
text is shrunk.

## Frames and materials
Double gold contour (border + offset hairline) on arches; ivory print
border + hairline on gallery; scalloped engraved line only for vows and
countdown medallion; ✦❧✦ mark at most once per section. Paper grain is
subtle radial speckle on printed matter only.

## Photography
Portrait-first crops (3:4 / 4:5), one landscape feature per gallery,
captions below prints on ivory. Faces are never covered by ornament,
gradient or plaque. Hero faces visible at 360px before any decoration
is added.

## Motion
Curtains part once; names reveal once; botanicals bloom once per
section; photographs develop from sepia blur; gentle parallax on flora
only. No scroll hijacking, no continuous floating, no animation delays
access to names, date or CTA. `prefers-reduced-motion` exposes final
states immediately.

## Mobile composition
Mobile is the product, desktop the showroom, tablet its own split
composition (arch plaque + arch photograph). Opening viewport: arch
photograph ≈56svh, plaque overlapping it, primary CTA visible.
Long Indonesian names wrap inside the plaque without overflow.
