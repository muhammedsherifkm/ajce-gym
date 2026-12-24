# AJCE Gym machine guides

A phone-first guide for all 57 physical stations in the AJCE gym. Each station has a unique address, setup notes, common mistakes, muscle information, and an exercise demonstration where the movement is identified.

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
- `src/muscles.js`: primary and supporting muscle labels for each machine family and movement variation.
- `public/muscle-map.png`: original front/back fitness muscle visual with on-page markers.
- `src/demoVideos.js`: verified YouTube demonstration matches by exercise family.
- `VIDEO_SOURCES.md`: the demonstration titles, channels, and original links.
- `src/motion.js`: identification graphic for stations awaiting confirmation.
- `src/videoLinks.js`: optional owner-provided YouTube links, keyed by slug.

Exercise videos are embedded from their original YouTube channels. The filmed equipment may differ from AJCE machines. Stations with uncertain identities are explicitly marked for a staff check. Do not print QR stickers for those stations until their identities are confirmed. See `EQUIPMENT.md` for the inventory.

## Workout GIF library

Browse all 1,324 named exercises at `/ajce-gym/exercise/`. The local `videos/` folder is matched against `data/exercises.json`. `WORKOUT_CATALOG.csv` lists names, equipment, target muscles, file paths and frame counts. `WORKOUT_ANALYSIS.json` contains counts and integrity results. Run `python scripts/analyze-workouts.py` to regenerate the catalog (requires Pillow).

GIFs are shown at their original 180 × 180 resolution with Gym visual attribution. The owner confirmed permission to publish. The source dataset license and media notice are preserved in `data/`. Build copies the local GIFs into the public assets. Dataset names are original metadata, not a certification of every movement label. Machine matches were visually reviewed; generic variations are marked on the page.

## Current interface

AJCE-GYM uses the supplied club logo in the header and browser icon. Machine display names omit colors; existing station URLs remain valid for separately printed QR stickers. Machine cards use movement thumbnails; unidentified stations use walkthrough photographs. The movement panel shows a clean GIF next to an embedded reference video when a matching video is available. GIF attribution is in the site footer instead of beneath the GIF. Machine pages no longer display QR download or copy-link controls.

Machine pages show primary and supporting muscles on an original front/back visual. The muscle terminology was checked against the supplied *Strength Training Anatomy, 2nd ed.* (arms, shoulders, chest, back, legs, buttocks, and abdomen chapters); no book illustration is republished. Shared stations update the muscle panel when the movement variation changes. Stations whose exercise identity is still unconfirmed show an identification notice instead of guessed muscle labels.

All 1,324 exercises remain searchable by their individual names. `public/workout-groups.json` organizes them into 1,150 movement guides, with 141 groups containing variants. Grouping is conservative: equipment and movement stay the same while explicit one-arm, grip, and numbered variants can share a guide. Workout links select the requested variation, and related GIFs appear together for comparison. Each variation resolves its own GIF and video source. Current source coverage is recorded in VIDEO_COVERAGE.json.

## Exercise-focused routes and videos

The homepage is the physical AJCE machine directory and uses the club logo in its hero. `/exercise/` shows all 1,324 individual exercises, with the count on the catalog page. `/machines/` remains an alias for the homepage. Existing machine URLs and `/workouts/` links remain supported.

`public/exercise-videos.json` maps an exercise ID to its own short video, not to a broad family. The variation tabs update the GIF, video, muscle information, and selected exercise together. The dual fly station offers chest fly and reverse fly; the dedicated pec deck stays chest-only. Unidentified station cards use walkthrough photos.

`VIDEO_COVERAGE.json` records matched and unresolved sources. The sourcing script checks YouTube titles and durations; those checks do not establish that every video was visually reviewed. Embedded playback is capped at 60 seconds; exact-title Shorts without native duration metadata use a 40-second window. Videos with obvious opposing-direction or body-position title conflicts are rejected. If no matching source has been found, the page shows the GIF without an empty video panel.

`EXERCISE_VIDEO_LINKS.csv` is the reviewable per-exercise source list. Source metadata is collected by `scripts/source-youtube*.py`; `scripts/export-exercise-videos.mjs` applies the title conflict checks and playback limits. `scripts/check-exercise-focus.mjs` checks routes, synchronized variations, thumbnail coverage, and the clip duration limits.

Current source coverage and outstanding exercises are recorded in `VIDEO_COVERAGE.json` and `EXERCISE_VIDEO_LINKS.csv`. The audit distinguishes curated playback checks from automated title matching.

The YouTube player also enforces the selected playback window when seeking or replaying. Run `node scripts/check-clip-window.mjs` to verify stopping and seek boundaries. Native clips can be shorter than 40 seconds; no embedded window exceeds 60 seconds.

`public/workout-review-overrides.json` holds visual-review corrections to four foam-roll names, muscle labels, and instructions. Original dataset names remain searchable, and existing exercise addresses stay valid.
