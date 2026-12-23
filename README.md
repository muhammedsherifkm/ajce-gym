# AJCE Gym 3D preview

An interactive, photo-based walkthrough of the AJCE gym floor. It includes 57 selectable exercise stations, a central aisle, free-weight corner, mirrors, windows, structural columns, and an editable Blender scene.

The room size and station locations are estimates from the photo survey, the supplied walkthroughs, and owner notes from the earlier "Name Gym Machines" chat. The room appearance was kept from the first preview while equipment positions were revised. Uncertain equipment types are marked in the directory.

The full category counts and machine list are in [EQUIPMENT.md](EQUIPMENT.md).
The placement evidence and coordinate convention are in [LAYOUT.md](LAYOUT.md).

## Run the website

```sh
npm install
npm run dev
```

Open the local URL shown by Vite. Drag to orbit, scroll to zoom, click a model or search the directory to focus a station. The `#station-name` URL fragment opens a station directly.

The public GitHub Pages site is [njansanjay.github.io/ajce-gym](https://njansanjay.github.io/ajce-gym/).

## Build

```sh
npm run build
```

The production files appear in `dist/`.

## Rebuild the Blender scene

```sh
node scripts/export-data.mjs
blender --background --python blender/build_scene.py
```

Open `blender/ajce-gym.blend` in Blender. Each station has its own collection for editing. The web renderer in `src/main.js` uses the same `src/data.js` station layout, but has more detailed live geometry.
