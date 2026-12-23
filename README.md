# AJCE Gym machine guides

A QR-ready guide for all 57 physical stations in the AJCE gym. Each station has a unique address, setup notes, common mistakes, and a downloadable SVG QR code. The 50 identified stations also have embedded, looping exercise demonstrations.

**Live site:** https://njansanjay.github.io/ajce-gym/

The earlier 3D room version is preserved on the `3d-envronemnt` branch.

## Local development

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
```

The Vite build creates `dist/index.html` and a real `index.html` for every station path. This allows direct QR visits on GitHub Pages. `QR_LINKS.csv` lists all addresses. Regenerate it after editing the inventory:

```sh
node scripts/export-qr-links.mjs
```

## Editing guides and videos

- `src/data.js`: physical station inventory from the photo and video survey.
- `src/catalog.js`: guide families and unique slugs.
- `src/guides.js`: setup, motion, mistakes, and cues.
- `src/demoVideos.js`: verified YouTube demonstration matches by exercise family.
- `VIDEO_SOURCES.md`: the demonstration titles, channels, and original links.
- `src/motion.js`: identification graphic for stations awaiting confirmation.
- `src/videoLinks.js`: optional owner-provided YouTube links, keyed by slug.

Exercise videos are embedded from their original YouTube channels. The filmed equipment may differ from AJCE machines. Stations with uncertain identities are explicitly marked for a staff check. Do not print QR stickers for those stations until their identities are confirmed. See `EQUIPMENT.md` for the inventory.

## Workout GIF library

Browse all 1,324 named exercises at `/ajce-gym/workouts/`. The local `videos/` folder is matched against `data/exercises.json`. `WORKOUT_CATALOG.csv` lists names, equipment, target muscles, file paths and frame counts. `WORKOUT_ANALYSIS.json` contains counts and integrity results. Run `python scripts/analyze-workouts.py` to regenerate the catalog (requires Pillow).

GIFs are shown at their original 180 × 180 resolution with Gym visual attribution. The owner confirmed permission to publish. The source dataset license and media notice are preserved in `data/`. Build copies the local GIFs into the public assets. Dataset names are original metadata, not a certification of every movement label. Machine matches were visually reviewed; generic variations are marked on the page.

## Current interface

AJCE-GYM uses the supplied club logo in the header and browser icon. Machine display names omit colors; existing QR URLs remain valid. Machine cards use static movement thumbnails (unidentified stations use the club logo). The movement panel shows a clean GIF next to an embedded reference video when a matching video is available. GIF attribution sits below the panel.

All 1,324 exercises remain searchable by their individual names. `public/workout-groups.json` organizes them into 1,150 movement guides, with 141 groups containing variants. Grouping is conservative: equipment and movement stay the same while explicit one-arm, grip, and numbered variants can share a guide. Workout links select the requested variation, and related GIFs appear together for comparison. Video coverage comes from the curated exercise matches; exercises without a verified match show a clear empty state.
