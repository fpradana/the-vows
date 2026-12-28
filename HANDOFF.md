# HANDOFF — Session 05

## Completed
- Integrated all 12 owner-supplied photographs as local WebP assets.
- Added configurable slot-to-file mapping and focal crop settings.
- Replaced the story film strip with distinct owner-supplied portraits.
- Added a six-image editorial gallery with responsive mosaic layout and captions.
- Kept the existing floral illustrations, decorative system, countdown, programme, and calendar export.
- Added photo source/provenance documentation.

## Validation performed
- Source-level checks: HTML photo references and JS slot mappings reviewed.
- Local assets: all 12 WebP files present and readable.
- Runtime/browser testing: not yet performed in this environment.
- Remaining checks: run the site in Chromium and Safari; verify crop positions on actual phones; validate motion, accessibility, and calendar import.

## Known limitations
- Botanical artwork remains stylised SVG, not photorealistic illustration.
- No GSAP; existing motion uses CSS and browser APIs.
- Names, family details, event time, venue, guest greeting, blessing, and vow remain demo values in `config.js` and must be replaced before publishing.
- Gallery captions are editorial placeholders and should be reviewed against the actual event.

## Visual repair (2026-12-28, branch `visual-repair`)
Fixed: oversized blooms on wide screens, desktop/tablet hero, story and gallery layout, squeezed frame text, clipped flora SVGs, 404 probes. Redrew kenanga, leaf sprays, tuberose and jasmine garland in `art.py` (run `python3 art.py` to regenerate).
Checked in Chrome at 1440x900, 1920x1080, 1024x768, 768x1024, 390x844, 375x812, 430x932: no horizontal overflow or console errors on the full-scroll run. Reduced motion, calendar download and share-link copy checked at 1024, 768 and 390.
Remaining: botanicals are still stylised SVG; no motion redesign; hero pattern is flat on desktop; photos are not resized per viewport; anggrek, melati and fern drawings only gained shading/framing; Safari, real devices, performance metrics and the Vercel deployment are unverified.


## Iteration 02 (2026-12-28)
- Added a tablet/desktop-only constraint for the hero orchid (`.hero .f:nth-child(3)`) at viewport widths >=760px: moved it farther left/up and capped its width at 210px to keep it clear of the centered A&R monogram.
- Commit: `8271d62d02296eb39ac471d1b9f364c63ccc726a`.
- Verification limitation: GitHub source diff was inspected, but no browser screenshot/render verification was available in this pass. Recheck 768x1024, 1024x768 and 1440x900 before treating the overlap as visually resolved. No other visual, motion, performance or deployment claims are made.
