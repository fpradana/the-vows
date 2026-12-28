# The Vows — Session 05

A visual-first Indonesian wedding invitation prototype, continued from Session 04 and updated with the owner's supplied wedding photographs.

## Run locally
This is a static HTML/CSS/JavaScript project. No package installation is required.

- Open `index.html` directly in a browser, or
- Run a local static server from this directory, for example `python -m http.server 8000`, then open `http://localhost:8000`.

## Personalize the invitation
Edit `config.js`:
- `bride`, `groom`, and parent details
- `start` and `end` (include the correct UTC offset)
- `venue`, `guest`, `blessing`, and `vow`
- `photoFiles` for slot-to-file mapping
- `focus` for mobile and desktop image crop positions
- `batik` to enable or disable the simplified batik-inspired patterns

The bundled names, venue, date, and copy remain demo content. Replace them before publishing. Add `?to=Nama%20Tamu` to a URL to personalize the greeting; the **Bagikan undangan** action creates a guest-specific link using the Web Share API or clipboard.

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
JavaScript syntax checks pass. The supplied WebP assets were verified readable and are referenced locally. Browser rendering, Safari, physical-device performance, and final crop review remain outstanding; see `HANDOFF.md`.
