# The Vows — Session 05

A visual-first Indonesian wedding invitation prototype, continued from Session 04 and updated with the owner's supplied wedding photographs.

## Run locally
This is a static HTML/CSS/JavaScript project. No package installation is required.

- Open `index.html` directly in a browser, or
- Run a local static server from this directory, for example `python -m http.server 8000`, then open `http://localhost:8000`.

## Personalize the invitation
Edit `config.js`:
- `bride`, `groom`, and parent details
- `brideDisplay`, `groomDisplay`, `start`, `end`, `timeZone`, and `programme` (include the correct UTC offset; keep the programme consistent with the event dates)
- `venue`, `guest`, `blessing`, and `vow`; `demo` marks fictional sample content
- `photoFiles` for slot-to-file mapping
- `focus` for mobile and desktop image crop positions
- `batik` to enable or disable the simplified batik-inspired patterns

The bundled names, venue, date, and copy remain demo content. Replace them before publishing. Add `?to=Nama%20Tamu` to a URL to personalize the greeting for the fictional demo only; the **Bagikan undangan** action creates a guest-specific demo link using the Web Share API or clipboard. Do not put real guest names in public URLs. Commercial invitations need opaque server-validated tokens.

## Photography
Twelve owner-supplied images are bundled locally in `assets/photos/` as WebP files. The source filenames, dimensions, and slot mapping are documented in `assets/photos/PHOTO_SOURCES.json` and `ASSET_MANIFEST.md`. No remote image requests are required.

Optional mobile-specific crop variants are listed in `config.js` as `mobileFiles:{"01":"01-m.webp"}`; the script falls back to the default file.

## Existing visual system
- Botanical SVGs and compositions: `assets/flora/` and `flora.js`
- Batik-inspired pattern artwork: `assets/kawung.svg`, `assets/truntum.svg`
- Fonts: Gloock and Crimson Pro, with OFL licence files in `fonts/`
- Main styling and responsive layout: `style.css`
- Interactions, countdown, photo loading, parallax, and calendar export: `app.js`

## QA status
Run `node --test tests/invitation.test.cjs tests/phase0.test.cjs` (Node 18+). For rendered visual QA, run `CHROME_BIN=/path/to/chrome node scripts/visual-qa.mjs` — it renders 360/390/768/1440px in Chromium, checks overflow, gallery geometry, caption contrast, hero composition, CTA targets and long names, and writes screenshots to `qa-screenshots/`. Ten local regression tests pass, including calendar export, guest/date/monogram logic, static asset paths, photo file signatures, public SEO/social metadata, and keyboard/touch interaction requirements. JavaScript syntax checks pass. The supplied WebP assets were verified readable and are referenced locally. GitHub Pages deployment is automated from `main`; public SEO/social metadata and interaction requirements are regression-tested. Browser rendering, Safari, physical-device performance, and final crop review remain outstanding; see `HANDOFF.md`.
