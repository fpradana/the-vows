# The Vows — Product requirements v0.1
## Objective
A reusable, premium Indonesian wedding invitation product that feels like a collectible editorial publication rather than a generic template. Portfolio concept first; paid client readiness is a separate gate.
## Audience
Couples commissioning premium invitations, wedding planners, guests on mobile devices. Indonesian and English content.
## Core guest journey
1. Open a personalized invitation link. Immediately see names, date and event summary; no mandatory intro or audio.
2. Explore an editorial story, photo sequences, ceremony and reception details, dress code and practical guest information.
3. Add event to calendar using a timezone-correct ICS file; open verified map link when actual venue supplied.
4. RSVP with clear consent, attendance and guest count within invitation allowance; demo must explicitly distinguish local preview from submitted response.
5. Review/update RSVP through an authorized invitation token when backend is implemented.
## Product requirements
- Single event configuration with typed names, timezone, schedule, location, languages, photography, credits, invitation status and optional sections.
- Responsive publication with mobile-first reading, direct section navigation, optional accessible motion, keyboard support, reduced motion and no scroll trapping.
- Optional soundtrack only with user action, mute and pause; rights-cleared or original music only. No autoplay.
- Guest personalization: public demo uses fictional names and local preview. No personal information in URL query or public static payload. Commercial version requires opaque high-entropy tokens, server-side validation, authorization and expiry/revocation.
- RSVP demo: local ephemeral state and explicit preview label; no fake confirmation or data collection. Commercial backend requires server-side validation, idempotency, guest limits, rate limiting, data retention/deletion, admin access and export protection.
- Optional gifts section disabled by default; no fictional bank account or payment claims.
- Calendar export works locally; date/time must be consistent across sections and locale. No fabricated real venue directions.
- No analytics or third-party trackers by default. Noindex for fictional demo.
## Acceptance
Functional keyboard/touch navigation, 360/390/768/1440 layout, readable contrast, image loading fallback, reduced motion, calendar validity, RSVP boundary/negative cases, locale persistence, static export and browser regression. Visual quality judged from actual captures and user review, not self-certified scores.
## Commercial gates
Rights-cleared couple photos and fonts/music; privacy and consent review; actual event data validation; secure RSVP backend; client admin workflow; hosting terms; real-device tests.

## Mandatory visual-first mandate (owner directive)
The invitation is a visual-heavy premium experience, not a functional template. Creative acceptance weighting: art direction 40%, motion 30%, visual storytelling 20%, functional usability 10%. Security, accessibility, core functionality and privacy remain non-negotiable gates independent of weighting. Target 95/100 creative quality requires actual visual and motion review, not self-certification. Prioritize mobile first impression, coherent original imagery, typography, transitions and emotional pacing before secondary features.

## Owner market directive — curated maximalism
Target Indonesian buyers who value visually rich, festive, expressive invitations. Avoid sparse Western editorial minimalism. Preserve The Art of Us fashion-film identity while increasing purposeful visual density: layered photography, bespoke ornaments, tactile details, celebratory transitions, personalized greeting, family/parent names, optional blessing, countdown and optional user-initiated music. Use fictional configurable data and culturally adaptable sections; no assumed religion or real event details. Maintain focal hierarchy, legibility, rhythmic contrast and mobile performance. No generic clutter, repetitive effects or gratuitous decoration. This market direction is an owner preference, not a validated claim about all Indonesian buyers.
