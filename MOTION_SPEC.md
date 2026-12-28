# Motion Specification — Session 05

The Session 04 motion system is retained and now includes the owner-supplied photography and an editorial gallery.

## Existing choreography
- Opening: curtains part; botanical layers unfold; monogram and names reveal.
- Couple: bride and groom portrait frames converge with scroll progress.
- Story: circular iris reveal, horizontally moving film strip, and circular final portrait.
- Promise: scalloped engraved outlines draw in staggered sequence.
- Countdown: ornamented medallion and gold numerals.
- Programme: paper invitation card lifts and straightens.
- Closing: botanical framing and a slow portrait pullback.

## Photo behavior
- Local WebP images are loaded from `assets/photos/`.
- `config.js` controls slot mapping and separate mobile/desktop `object-position`.
- Optional `NN-m.webp` files override the default crop on narrow screens.
- Photo reveal uses a restrained blur/sepia-to-clear development transition.

## Gallery
- Six images use an asymmetrical editorial mosaic.
- Each tile enters as the gallery section becomes visible, with a small stagger.
- Hover zoom is desktop-only enhancement; no essential content depends on hover.

## Accessibility and performance
- `prefers-reduced-motion` disables major transitions and exposes final states.
- No scroll hijacking or external animation library.
- Existing IntersectionObserver controls visible section state.
- Verify on physical devices; current browser and performance validation remains outstanding.
