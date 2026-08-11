# Celeste's Universe Phase 1 Design

## Goal

Create a cinematic, full-screen digital galaxy home page where Celeste's work is represented by a central creation planet and dynamically generated project planets.

## Visual Direction

The experience is a quiet, high-end spatial exhibition: near-black space, ink-blue and violet nebula light, restrained typography and deliberately slow movement. It must read as a designed digital artwork rather than a game, dashboard, template, or generic WebGL demo. The supplied reference establishes the composition: a luminous central planet, six surrounding worlds, fine orbital paths, sparse labels, and extensive negative space.

## Phase 1 Scope

- Full-screen universe home scene.
- Procedural central planet: displaced surface, drifting cloud layer, thin atmosphere, rim-lit contour, slow 42-second rotation.
- Six data-driven project planets with individual visual identities: rings, haze, fissures, irregular silhouettes, or subtle particle halos.
- Dynamic spiral-orbit layout that remains usable for 10, 50, and 100 projects.
- Three spatial layers: distant star/nebula field, orbital midground, and foreground dust/parallax.
- Cinematic pointer parallax, hover focus label, and a slow click-to-target camera transition API.
- Minimal cinematic UI: brand, About link, menu mark, and exploration cue.

## Architecture

`src/data/projects.ts` is the only source of project content. `layoutProjects()` converts project IDs and indexes to deterministic polar coordinates, so no scene component contains project coordinates. `Galaxy` composes rendering layers; `Planet` renders a reusable project world from data; `CorePlanet` owns the bespoke hero material; `CameraController` exposes a target transition contract without navigating in Phase 1.

## Interaction Model

Pointer movement subtly shifts the camera target without allowing free camera control. Hovering a project planet enlarges it gently, increases its emissive response, and reveals a small name/category caption. Clicking sets the camera transition target and moves the camera along a damped cinematic path; Phase 2 will use the completed callback to route to `/project/[id]`.

## Quality Constraints

- No cards, primary CTA buttons, dashboard patterns, generic gradient backgrounds, or fixed project coordinates.
- No project name appears in components; placeholders live only in `projects.ts`.
- Preserve accessibility with keyboard focusable project targets and reduced-motion handling.
- Rendering must degrade gracefully by disabling expensive post-processing on low pixel-density screens.

## Verification

Unit tests cover deterministic layout and project data validity. A production build checks TypeScript and route compilation. Manual scene review checks the reference composition at desktop viewport width, label legibility, slow movement, layer separation, and click/hover behavior.
