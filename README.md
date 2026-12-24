# AirOracle

A deliberately tiny browser-based 3D shape editor. This is the first foundation build, not the full CAD or aerodynamic-analysis platform.

## Current scope

- Add a solid cuboid.
- Add a translucent hole cuboid.
- Drag objects around the workplane.
- Select objects (use **Shift + click** to select a pair).
- Edit width, height, length, and X/Z position.
- Merge two overlapping solid cuboids.
- Subtract a hole cuboid from a solid.
- Orbit, zoom, and fit the view.

## Run locally

Open `index.html` through a local web server (ES modules do not reliably run from `file://`). For example:

```bash
npx serve .
```

The editor uses Three.js and three-bvh-csg from jsDelivr for the 3D viewport and actual boolean geometry operations. No build step is required.

## Status

Early prototype. Designs are currently kept in browser memory only; save/load, robust undo, snapping, and advanced CAD tools are not implemented yet.
