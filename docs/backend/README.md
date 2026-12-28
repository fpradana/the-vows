# Production backend preparation (Phase 5A package)

Status: **prepared, not executed.** No Supabase project exists yet.

- `0001_schema.sql` — versioned migration: weddings (tenant), guests
  (hashed opaque tokens), rsvps (unique per guest), wishes (moderation
  status), RLS on every table, public read of approved wishes only,
  writes exclusively through security-definer RPCs that re-validate
  token, deadline, guest cap and rate limits server-side.
- Token model: 32 random bytes base64url in the invite link; SHA-256
  hash stored; constant-shape lookup by hash. A leaked link is a
  bearer credential for that one guest only — it cannot enumerate
  guests, read other RSVPs, approve wishes, or cross weddings.
  Revocation = rotate `token_hash`. Hashing alone is not authorization:
  RPCs also enforce deadline/cap/rate-limit and RLS denies direct
  table access to anon.
- Retention: delete wedding row cascades guests/rsvps/wishes; export
  CSV before deletion; purge wishes 12 months after event by default.
- Adapter contract unchanged: production adapter calls the two RPCs
  plus `select` on approved wishes with the anon key + RLS.

## Organizer dashboard specification (not implemented)
Authenticated (Supabase Auth), one owner → many weddings, brand-aware
theme preview. Capabilities: wedding config editing, guest CRUD +
CSV import, personalized link generation/copy, attendance overview and
guest-count totals, RSVP list/edit, wish moderation queue, CSV export,
deadline/gift/music settings. Shared engine across THE VOWS,
JANJI NUSANTARA, EVERBLOOM; presentation per brand.

## Cost assumptions (estimates, verify at provisioning)
Supabase free tier (as publicly listed; verify before relying):
500MB database, 50k monthly active users, project pauses after
inactivity on free tier — the main operational risk for a wedding
product; mitigation is a scheduled keep-alive or the ~US$25/mo Pro
tier once revenue exists. 1 wedding: free. 10 weddings: free if
active/pausing managed. 50 weddings: Pro tier recommended; images
stay on GitHub Pages/CDN, database rows are tiny (KB per wedding).
No permanent zero-cost promise is made.
