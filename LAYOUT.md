# Walkthrough-based layout notes

The room shell stays as it was in the first preview, at the owner's request. The December 21 walkthroughs were used to move equipment. The coordinate origin is the middle of the web floor; positive `z` points toward the blue AJCE wall in this model. Coordinates are for editing and are not measured metres.

| Walkthrough | Visible spatial anchors used |
| --- | --- |
| `VID_20261221_161447851.mp4` | At 0–30s, white and red weight-stack machines sit along a windowed side. At 36s the camera looks down the central aisle past a square pillar. At 51–72s, plate-loaded machines and a leg-press cluster appear toward the other side. |
| `VID_20261221_161751052.mp4` | At 0–14s, dumbbell and barbell racks run below the windows near the blue mirror wall. At 16–22s, the view opens across the wider machine floor. |
| `VID_20261221_162158164.mp4` | At 0–4s, the red cable cluster is near the entrance end. At 8–16s, white and red strength frames are visible around the central floor and the window side. |

The resulting model places the dumbbell racks near the blue wall, the bench and press machines in the left floor bank, the leg machines in the right floor bank, and cable, assisted pull-up, Smith, and cardio stations around the central aisle. Individual stations can be moved in [`src/data.js`](src/data.js); run `node scripts/export-data.mjs` and the Blender build command in the README to sync the `.blend` file.

The footage does not establish exact room dimensions or every machine's order from a single fixed viewpoint. Some photo-identifications are provisional. The floor-plan button on the website is intended for checking and refining these positions.
