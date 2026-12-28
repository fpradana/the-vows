# Architecture Decision Record — Invitation Engine

## Context
THE VOWS, JANJI NUSANTARA and EVERBLOOM share invitation functionality
with distinct visual identities. Hosting today: GitHub Pages (static).
Static hosting cannot persist shared RSVP/wishes securely.

## Decision
- Frontend stays static, framework-free. Shared logic lives in
  `engine.js` (validation, data-adapter contract) and `event-utils.js`
  (dates, countdown, calendar). Presentation stays per-brand
  (`style.css`, `flora.js`, `ART_DIRECTION.md`).
- Persistence goes through an async adapter contract:
  `submitRsvp(value)`, `submitWish(value)`, `listWishes()`.
  Today only the **demo adapter** ships (device-local localStorage,
  clearly labelled in the UI; never presented as a shared database).

## Recommended production backend
Supabase free tier (Postgres + REST + Row Level Security):
- Tables: `weddings`, `guests` (opaque unguessable token, hashed),
  `rsvps` (unique per guest token; server-enforced deadline and
  guest-count limit), `wishes` (status pending/approved/rejected;
  public reads approved only).
- RLS: anonymous insert via token-validated RPC only; no public
  guest-list reads; organizer access via authenticated role.
  Service-role key never ships in frontend code; anon key + RLS only.
- Spam: honeypot field, per-token rate limit, moderation queue,
  message length caps enforced in DB constraints.
- Cost: free tier covers a wedding-scale workload; paid tier only if
  multiple concurrent weddings exceed free quotas. Alternatives
  considered: Firebase (similar), serverless + KV (more custom code,
  weaker relational guarantees), Google Forms/Sheets (no real
  authorization, poor UX) — rejected.

## Security notes
- `?to=` name is display-only personalization, never identity.
  Production RSVP identity = opaque guest token validated server-side.
- All user content rendered via `textContent` (no innerHTML) — stored
  and reflected XSS prevented in the frontend; DB constraints and
  output encoding remain mandatory server-side.
- No secrets, guest lists or real bank details in the public repo.
  Gift details are fictional placeholders until the owner authorizes
  real ones per wedding, ideally injected at deploy time.

## Deployment verification
CI writes `_site/version.json` with the deployed commit SHA.
Verify production by fetching `/the-vows/version.json` and matching
`commit` to the expected merge commit — HTTP 200 alone proves nothing.
The Phase 2B/3 discrepancy was crawler-cache lag: the workflow stages
`style.css` directly from the checked-out commit; the public crawl
predated the merge by minutes.
