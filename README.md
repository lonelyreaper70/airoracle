# AirOracle

**Engineering Beyond Limits · AutoMagika Industries**

AirOracle is a browser-based, learning-focused workspace for airfoil geometry and aerodynamic exploration. It is being developed for students, hobbyists, and aerospace enthusiasts, with Beginner and Advanced modes.

## Current prototype

- Parametric NACA four-digit airfoil section preview.
- Live controls for camber, camber position, thickness, and chord.
- Beginner and Advanced interface modes.
- Adjustable angle of attack and freestream speed.
- Clearly labelled, low-order educational coefficient estimates.
- Lightweight React + Vite frontend.

> **Engineering note:** The current aerodynamic values are illustrative estimates, not XFOIL or CFD output, validated performance predictions, or flight-design data. A future solver integration will report its assumptions, operating conditions, and limitations separately.

## Planned architecture

- **Frontend:** React, TypeScript, Vite.
- **Geometry and visualization:** SVG for the first 2D workspace; Three.js for later 3D visualization.
- **CAD kernel:** OpenCascade.js, evaluated for a later CAD milestone.
- **Analysis service:** Python API with a solver adapter layer.
- **Initial solver target:** XFOIL for 2D airfoil analysis, subject to integration and licensing review.
- **Advanced CFD:** SU2 as a later, separately validated milestone.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

## Roadmap

1. **M0 — Foundation:** project structure, interface, mode switching.
2. **M1 — AirCAD:** parametric airfoil geometry and 3D wing foundations.
3. **M2 — AirFlow:** solver-backed 2D aerodynamic analysis.
4. **M3 — AirVision:** plots, comparisons, and exportable reports.
5. **M4 — AirOptimize:** parameter sweeps and design comparisons.
6. **M5 — Advanced CAD + CFD:** broader solid modelling and advanced flow simulation.

## Principles

- Keep the initial experience lightweight and usable on modest hardware.
- Distinguish visual explanations, simplified estimates, and solver-derived results.
- Make assumptions and limitations visible.
- Do not present prototype output as certification or flight-safety evidence.
- Keep the initial development path on free tooling and obtain approval before adding paid infrastructure.

---

Built by **AutoMagika Industries**.