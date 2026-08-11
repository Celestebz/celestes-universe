# Celeste's Universe Digital Archive Upgrade Design

## Intent

Replace the current solar-system visual language with an immersive holographic digital archive. A project is a creative artifact in an abstract spatial interface, not a physical planet.

## Preserved Boundaries

`projects.ts`, `layoutProjects.ts`, the project type, hover/click interactions, camera transition API, and Canvas page structure remain intact. The visual rewrite is isolated to scene components and rendering configuration.

## Visual System

### Holographic Digital Core

`CorePlanet.tsx` becomes a layered, transparent energy core: a physical glass shell with Fresnel response and transmission; animated data threads and particles in its volume; a slow scan plane; and a low-contrast interior glow. It has no terrain, cloud, crater, or opaque planet surface.

### Spatial Layers

`Galaxy.tsx` composes three depths. Near space contains small particles and thin UI fragments that pass the camera. Project space contains data-driven holographic artifacts. Deep space contains oversized low-opacity wireframe geometry, incomplete orbital arcs, and drifting dark-purple fog. Each layer has a distinct Z range and motion rate.

### Camera

`CameraController.tsx` retains its selection API but uses an offset resting position, low-amplitude breathing, mouse-target parallax, and heavily damped target travel. The center core is compositionally offset rather than symmetrically framed.

### Project Artifacts

`Planet.tsx` keeps its existing props but renders a compact abstract object per `planetStyle`: glass prism, wireframe signal, particle halo, folded geometry, or thin energy ring. Hover exposes a cinematic label containing a project index, title, category, placeholder year, and Explore arrow.

### Render Treatment

`UniverseScene.tsx` owns canvas color management and postprocessing only. Bloom remains narrow and low-intensity; tone mapping protects blacks and glass highlights; fog is achieved with scene layers rather than a decorative galaxy background.

## Acceptance Checks

- The core reads as a glass/digital organism rather than a planet.
- No project artifact uses a default sphere planet presentation.
- The scene has visible near, project, and deep-space depth at a desktop viewport.
- Camera rests off-axis and moves slowly.
- Hover retains selection behavior and reveals all specified fields.
- Build and layout tests pass after each rendered milestone.
