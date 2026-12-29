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


## Continued work (2026-12-28)

### Iteration 03 — stable botanical targeting
- `flora.js` now assigns species classes (`f-anggrek`, `f-melati`, etc.) to decorative image layers.
- Removed the fragile hero orchid `:nth-child(3)` positioning rules.
- Anchored `.hero .f-anggrek` to the upper-left decorative edge with a capped width at tablet and desktop sizes, independent of flora node insertion order.
- Commits: `f7e385a` and `93a6797`.

### Iteration 04 — reduced motion
- Expanded `prefers-reduced-motion: reduce` to disable transitions as well as animations, smooth scrolling, gallery reveal movement, hover transforms, parallax transforms and SVG stroke-draw transitions.
- Ensured gallery images and floral elements remain visible in reduced-motion mode.
- Commit: `854fec5`.

### Iteration 05 — countdown lifecycle
- Replaced countdown `innerHTML` updates with DOM text nodes.
- Countdown interval is now created only while the event is in the future and is cleared once the event begins.
- Commit: `8c350ed`.

### Verification status
- GitHub source edits and commit history inspected.
- No browser runtime, screenshot, cross-viewport, accessibility-tree, Lighthouse or Vercel deployment verification was available in this pass.
- Do not mark the orchid overlap, reduced-motion behavior, or countdown runtime as visually/browser-QA passed until those checks are run.


## Continued work — iterations 06–08 (2026-12-28)

### Iteration 06 — semantic navigation and event date
- Added a keyboard-accessible skip link to the invitation content.
- Added a semantic `main` landmark target and a machine-readable `time[datetime]` for the displayed wedding date.
- Added explicit accessible labels and button types to share and calendar actions.
- Commit: `762310e`.

### Iteration 07 — tablet and keyboard layout
- Added a visible-on-focus skip link and stronger focus indicators for links/buttons.
- Enforced 44px minimum button height.
- Added a tablet-specific hero composition for 760–899px rather than letting tablet inherit the narrow phone layout or the 900px desktop layout.
- Rebalanced the gallery grid at tablet widths and made mobile gallery row sizing fluid.
- Commit: `4e0d206`.

### Iteration 08 — initial loading
- Prioritized the hero image with eager loading and high fetch priority.
- Added `font-display: swap` to local font faces to avoid invisible text during font loading.
- Commits: `4994804` and `5a3fd10`.

### Verification caveat
- Changes are source-level edits only. No live browser screenshot, keyboard traversal, Lighthouse/Core Web Vitals, network waterfall, Safari or physical-device verification was performed in this pass. Do not treat these as runtime QA passes.

## Iterations 09–11 — guest configuration, photo loading and regression (2026-12-28)
- The branch continued from `2b4dd463`; retained Nusantara Romantic Couture, original assets and visual choreography.
- Iteration 09: configurable display names, monogram, timezone-formatted hero date and programme, whitespace-safe guest name; explicit fictional demo notice and live status for sharing. Calendar export validates dates, escapes text, folds RFC 5545 lines and uses an event-specific stable UID.
- Iteration 10: real local WebP URLs in static markup, native lazy-loading below the fold (including configured gallery slots), optional mobile crop variants with fallback, meaningful static image alt text, accessible main target, visible gallery without JS. Hero image keeps high fetch priority. Disabled batik pattern respected on desktop hero.
- Iteration 11: added eight Node regression tests, all PASS locally; `node --check` passes for config, app and helper; all twelve WebP files verified readable with Pillow. Actual HTML/CSS/JS and all referenced source assets retrieved from GitHub.
- Runtime limitation: local Chromium launcher exists but its executable is missing. No new browser screenshot, live keyboard, visual motion, performance, Safari, or mobile-device QA claimed. Source checks do not certify creative quality.
- Commercial scope remains blocked: actual event content, photo rights/consent, secure RSVP/token backend, real-device review. No backend or fake RSVP submissions introduced. No merge to main or deployment assumed.
- Next: visual QA on a functioning browser, botanical/motif/material composition and promise/countdown polish based on screenshots, then CP11–14/CP15–25 acceptance gates in docs/ROADMAP.md and docs/PRD.md.


## Iterations 18–21 — premium editorial art direction (2026-12-28)
- Re-established the final visual tokens for forest ink, warm paper, oxblood, and muted antique gold while retaining the existing typefaces and local asset system.
- Refined the hero as a framed invitation cover with more deliberate monogram/date hierarchy, paired CTA treatment, and responsive title spacing.
- Strengthened the story chapter with clearer editorial hierarchy, a printed-story label, and more controlled photographic framing.
- Reworked the promise and countdown sections as distinct ceremonial moments; refined the programme card and closing section for consistent material language.
- Added narrow-screen typography and spacing constraints to protect the opening, programme and closing composition.
- Added regression coverage for visual tokens, section hierarchy and mobile layout contracts.
- Commits: `be54df9`, `404260c`.
- Verification: source-level regression only at commit time. Do not claim a visual score improvement or browser-rendering pass without fresh screenshots at mobile, tablet and desktop sizes. Confirm the latest Pages deployment before sharing as the live review version.


## Visual direction correction — 2026-12-28
- The Iterations 18–21 CSS override was rejected after visual feedback: it flattened the existing layered, celebratory design and made the invitation feel too plain.
- Reverted that entire CSS override. Earlier visual system and the separate photo-story/gallery refinements remain intact.
- Removed the two regression assertions that only tested the rejected styling direction.
- Do not repeat a global palette/section simplification. Future iterations must preserve the existing richly layered botanical/batik character, with improvements targeted at specific composition defects and verified against actual browser screenshots before acceptance.


## Iterations 22–25 — visual richness recovery (2026-12-28)
- Preserved the pre-existing deep green / oxblood / warm ivory / antique gold palette and the existing botanical SVG system. No global palette replacement or section simplification.
- Restored layered ornamental treatment: kawung and truntum pattern details, inset frames, paper-like story print, floral gallery border, promise-section decorative marks, and programme-card flourishes.
- Added a contained invitation-cover plaque behind the hero title with paired CTA contrast and responsive inset sizing.
- Kept the earlier asymmetric gallery and unique photo allocation.
- Added regression checks for ornamental assets, section layering, hero cover frame and paired action styling.
- Commits: `aa99ecf`, `41e8dec`, `0722aef`.
- Visual browser screenshots are still required before changing the subjective quality score. Do not claim the design is visually accepted based only on source-level tests.


## Iterations 26–28 — concept-led richness + readability (2026-12-28)
- Design rule confirmed: rich but curated; ornament must support the story and never compete with text or faces.
- Kept existing forest/oxblood/ivory/gold palette, botanical SVGs, kawung/truntum motifs, and asymmetrical photo grid.
- Refined readable text widths and balanced headings across couple profiles, story, gallery, promise, countdown and programme.
- Increased caption gradient backing and line-height for readability over varied photographs.
- Improved mobile type sizes, paragraph spacing, and content padding; added a high-contrast preference treatment.
- Added regression tests for reading hierarchy, image-caption contrast and ornamental/content layer order.
- Commits: `94ed93d`, `8f7ab52`, `403a19c`.
- No browser screenshot inspection has been performed in this pass. Visual acceptance and score remain pending actual desktop/tablet/mobile review.


## Iterations 29–34 — concept-led richness and legibility (2026-12-28)
- Batik patterns in the lives, story and programme sections are now subdued textile layers using a deliberate veil and larger repeat scale, rather than high-frequency wallpaper.
- Story copy has a consistent dark-green reading plaque with a restrained gold divider; text remains the focal point.
- Gallery eyebrow uses one consistent typographic divider system.
- Couple information and programme text receive explicit foreground contrast.
- Botanical illustration layers are tuned by section and breakpoint: full expressive presence on larger screens, softer on mobile to protect reading zones.
- Demo notice, gallery captions and programme controls retain readable sizes and touch targets.
- Regression coverage added for motif restraint, story plaque contrast, mobile floral opacity and text sizing.
- Commits: `d13039a`, `509ea91`, `9ac53d5`, `1f98679`.
- No screenshot/browser visual acceptance has been performed in this pass. Continue to hold the visual score until actual 390px, 768px and 1440px screenshots are reviewed.

## Phase 0 — critical visual defect remediation (branch `redesign/phase-0-visual-defects`)
Base: `ce3bf7d` on `main` (main not modified, branch not merged).
Fixed, without changing stack, identity, photography or functionality:
- Story sheet caption: dark-on-dark 1.24:1 replaced with the shared leaf reading plaque (ivory on leaf, 12.9:1 measured in Chromium).
- Gallery rebuilt portrait-first (3:4 tiles, 16:9 feature tile photo 10, 21:9 closing frame on ≥760px, 16:9 on mobile); captions moved below photographs onto ivory; obsolete aspect-ratio/grid-auto-rows conflicts and proven-dead selectors (`.band`, `.side`, `.t/.bl/.br`, `footer .bg`, `footer>.t`, `.card .in`) removed.
- Hero mobile: photograph 56svh with faces clear, title plaque as bottom sheet overlapping 40px, solid forest reading surface, no truntum behind names. Tablet: split plaque/arch composition. Desktop composition preserved.
- CTA hierarchy: primary Buka Undangan (52px), subordinate Bagikan Undangan (48px), demo notice as quiet borderless label. Long names (Anindya Prameswari & Muhammad Rizky Ramadhan) verified no overflow at 360/390/768/1440.
- Gallery eyebrow darkened to #7a5a22 (AA on ivory).
QA: `node --test tests/invitation.test.cjs tests/phase0.test.cjs` = 32/32 pass. `CHROME_BIN=<chrome> node scripts/visual-qa.mjs` renders 360/390/768/1440 in Chromium and checks overflow, tile/caption geometry, caption contrast, hero photo share, CTA overlap/targets, 12 photos, long names — all pass; screenshots written to `qa-screenshots/` (not committed).
Remaining (out of Phase 0 scope): countdown/programme/closing underbuilt, no RSVP/map/gifts/wishes, motif hierarchy across sections, CSS consolidation, responsive images/fonts, Safari/real-device QA.

## Phase 1–2 — master art direction & premium visual redesign (branch `redesign/phase-1-2-art-direction`)
Phase 0 accepted by owner, merged to `main` via PR #2 (merge `df86bd6`); this branch starts there and must not merge without approval.
Direction locked in root `ART_DIRECTION.md` ("Arched Garden Invitation"); `docs/ART_DIRECTION.md` marked superseded.
Iterations, each rendered in Chromium and inspected before continuing:
1. Hero signature: arched photograph + arch-topped overlapping plaque (mobile), twin-arch split (tablet), calmer large-scale kawung material + oxblood offset depth (desktop). Couple editorial spread with chapter eyebrow, unified frame language.
2. Story chapters with beat labels and arch opening; gallery album with offset middle column, printed captions, veiled truntum field; promise/countdown motif fields calmed to material scale.
3. Closing finale: arched closing photograph + names (was black void); countdown chapter label; programme heading solid dark gold for contrast.
QA: unit tests + `scripts/visual-qa.mjs` at 360/390/768/1440 (see Phase 0 entry). Safari, real devices, RSVP/commercial features, responsive images/fonts remain outstanding.

## Phase 2B — advanced visual craftsmanship (branch `redesign/phase-2b-visual-craftsmanship`)
Phase 1–2 merged to main via PR #3 (`9c72b2b`); this branch must not merge without approval.
- Hero plaque is now ivory stationery (ink/oxblood on paper, embossed gold contour) at all widths; leaf grounds gained paper grain + top light; curtains are large-scale veiled kawung.
- Arch de-repeated: story opening organic oval, closing full-bleed album page, gallery layered rotated prints.
- Gallery album: establishing print, intimate rotated pair, feature, detail, panorama finale (desktop); establishing/pair/feature/detail/finale (mobile).
- Botanicals recomposed in flora.js (hero canopy corners, sparse gallery corners, kenanga removed from hero foot).
- Motion implemented and frame-captured: curtain opening, plaque rise, story gold thread, closing rise; reduced-motion verified in Chromium emulation (curtains hidden, final states immediate).
- Ordinary-photography stress fixture (temporary, not committed): composition, typography and frames carry the design without elaborate photography.
Remaining: countdown/programme information design, commercial layer, CSS consolidation, responsive images, Safari/real-device.

## Phase 3 — ceremonial experience & information design (branch `redesign/phase-3-ceremonial-information`)
Phase 2B merged to main via PR #4 (`8013b0a`); Pages deploy triggered by merge (public crawl lagged the merge at verification time — recheck deployed CSS contains "Phase 2B"). This branch must not merge without approval.
- Countdown: ceremonial stationery timepiece, days/hours/minutes/seconds, tabular numerals, stable layout, before/during/after/invalid states via pure `Invitation.countdownParts`, screen-reader summary updates per minute only.
- Programme: printed order of service from `config.js` `events[]` (Akad Nikah, Resepsi), venue/address/directions (safe external link), calendar preserved, dress code/parking/guest info configurable and omitted when absent. All demo data explicitly fictional.
- Vows: quieter motif, larger words, oval contour emphasis.
- Opening: embossed oxblood seal with monogram releases as curtains part; repeat visits in-session open faster; reduced motion hides seal/curtains, final states immediate.
- Stress test: real owner photographs degraded to smartphone conditions (temporary fixture, not committed) — design remains coherent; no external licensed photos were available in this environment.
Remaining: commercial layer (Phase 4), CSS consolidation, responsive images/fonts, Safari/real-device, deployed-build verification after Pages crawl refresh.

## Phase 4 — commercial product & reusable engine (branch `feature/phase-4-commercial-product`)
Phase 3 merged PR #5 (`37ebe97`). Deployment discrepancy investigated: workflow stages files directly from checkout; public crawl lagged merges. CI now writes `_site/version.json` with deployed SHA — verify production via that file, not HTTP 200.
- `engine.js`: shared validation + async data-adapter contract for THE VOWS / JANJI NUSANTARA / EVERBLOOM. Only demo adapter ships (localStorage, UI-labelled demo, not a shared DB).
- RSVP response card (attendance, guest limit, deadline, duplicate/update, loading/error/success), guestbook (textContent-only rendering, empty state, moderation-ready status), gift (fictional demo bank, clipboard states), music controller (disabled, no track committed).
- `docs/ARCHITECTURE.md`: Supabase free-tier recommendation, RLS/token model, spam strategy, costs, security notes.
Blockers for production: owner-approved Supabase project + credentials, real gift details per wedding, licensed music track, organizer moderation UI. Do not merge Phase 4 without approval.

## Phase 4G-4H premium polish (branch `redesign/phase-4g-4h-premium-polish`)
Baseline main `80c6bc6` verified deployed: live `version.json` sha matches main; names Rachma Hermawan & Fauzan Pradana, monogram R&F.
- CSS exact-duplicate rules removed (11 rules, 64,136 -> 63,655 bytes before polish block).
- Story caption bands, gallery numbered printed captions + inner frame, commercial focus/checked states, motion signatures (countdown unit sequence, programme ink-in).
- Performance audit: photos total 1,842,050 bytes (13 files incl. hero reuse; 12 unique slots, 6 gallery tiles), fonts 328KB TTF. 640w WebP variants generated locally total 442,364 bytes (~76% smaller) BUT push tooling here is text-only, so variants are NOT in this branch and srcset wiring was deliberately reverted to avoid 404s. Owner action: commit `assets/photos/640/*.webp` (regenerate: resize width 640, WebP q78) or add a CI step, then enable srcset `640w/1200w` with sizes `(max-width:759px) 92vw, 60vw`.
- QA: overflow 0 at 320/360/390/430/768/1024/1440/1920 (Chromium emulation, not real devices; no Safari/WebKit available here), unit + rendered QA pass.

## Phase 4I-4K creative overhaul (branch `redesign/phase-4i-4k-creative-overhaul`)
Three hero prototypes rendered at 390/768/1440: A Grand Wedding Portal (full-bleed photo, floating plaque), B Heirloom Stationery (layered paper, offset oxblood shadow), C Romantic Garden Editorial (asymmetric oversized type, elliptical photo). Selected hybrid A+B: portal depth/gradient + heirloom offset shadow; C rejected (type fought plaque readability, ellipse crop risked faces).
Overhaul: hero portal gradient + heirloom plaque, botanical foreground depth, couple asymmetry, story chapter differentiation (oval/sheet/circle), album prints on ivory table with varied rotation, vows textile climax with larger words, closing album page, commercial stationery coherence, rotated guestbook notes, motion signatures for vows/RSVP.
Responsive images: binary push still unavailable in this environment; CI-generation workflow patch remains the reliable route (generate 640w WebP in staging step, then enable srcset). Not silently abandoned; no broken srcset shipped.
QA: overflow 0 at 320-1920 (Chromium emulation), tests + rendered QA pass. Independent score below 92 threshold — see report.

## BM09-BM10 botanical motion mastercraft (branch `redesign/botanical-motion-mastercraft`)
Owner rejected static photographic botanicals; SVG ornaments preserved, no raster replacements.
Runtime audit (Chromium, deployed SHA f0ee059 verified via version.json): internal SVG animations running (anggrek 26, melati ~75, ronce 15, foliage 30 groups; fern unfurl). Finding: duration pattern repeated every 5 groups creating synchronized cohorts; amplitude symmetric/mechanical.
Refinement: petal pivots via transform-box:fill-box + origin 50% 88%, asymmetric amplitude (-1.9/+2.2deg), negative-delay desync cohorts (3n/4n/5n/7n with distinct durations) in anggrek/melati/ronce.
Frame timing (390px headless): median 16.7ms, p95 50ms, max 66.7ms during opening — headless emulation, not a real device. Continuous opening GIF captured (14 frames).
QA: overflow 0 at 320-1920, tests pass, reduced-motion rules retained in SVG + page.


## BM17 acceptance status
- BM11–16: 111 contour edits, jasmine animation budget 27/81, four canopy accents and mobile hero adjustment.
- Botanical QA #1 passed at cf0f191 (run 52462255024).
- 27c5a42 adds native lazy loading outside opening and async decoding; this does not pause already loaded SVG animations.
- Final browser acceptance remains pending: contour/vein alignment, opening timing, full-page composition, equivalent frame timing, reduced motion, Safari and physical Android. Do not claim 95/100 or merge solely on structural QA.
