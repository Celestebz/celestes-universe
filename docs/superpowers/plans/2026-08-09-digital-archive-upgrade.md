# Digital Archive Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the existing solar-system scene into a holographic digital portfolio archive without changing its data or interaction architecture.

**Architecture:** Retain the existing Canvas, `projects.ts`, orbit layout, hover, click and transition contracts. Replace only visual scene components, adding purpose-specific layers for a glass core, near/deep-space structures, project artifacts, camera motion and render treatment.

**Tech Stack:** Next.js, TypeScript, Three.js, React Three Fiber, Drei, Vitest.

## Global Constraints

- Preserve `projects.ts`, `layoutProjects.ts`, `Planet` props and `CameraController` selection API.
- Do not render default opaque sphere planets or a physical solar system.
- Use a near/project/deep Z hierarchy and restrained deep purple/electric blue palette.
- Verify every visual task using a fresh local-browser screenshot before starting the next task.

---

### Task 1: Holographic Core

**Files:** Modify `src/components/CorePlanet.tsx`.

**Interfaces:** Preserve `CorePlanet(): JSX.Element`.

- [ ] Replace opaque terrain and cloud shader layers with physical glass shell, Fresnel rim, internal line flow, scan plane and volume particles.
- [ ] Run `npm run build` and restart `npm run dev` after the build.
- [ ] Capture a screenshot and confirm that the core reads as a digital artifact rather than a planet.

### Task 2: Three-layer Digital Space

**Files:** Modify `src/components/Galaxy.tsx`, `src/components/Nebula.tsx`, `src/components/StarField.tsx`; create `src/components/DeepSpace.tsx` and `src/components/NearSpace.tsx`.

**Interfaces:** `Galaxy` remains the scene composer; all new components are visual-only.

- [ ] Add near particles and UI fragments, deep wireframe structures and incomplete rings, and slow low-contrast fog.
- [ ] Run the targeted layout test and capture a screenshot showing separate Z layers.

### Task 3: Cinematic Offset Camera

**Files:** Modify `src/components/CameraController.tsx`, `src/components/Galaxy.tsx`.

**Interfaces:** Preserve `{ targetId, onTransitionComplete? }`.

- [ ] Set an offset rest position and add low-amplitude breathing, parallax and drift while retaining damped selection travel.
- [ ] Capture a screenshot with pointer centered and verify that the composition is not perfectly symmetric.

### Task 4: Project Artifacts

**Files:** Modify `src/components/Planet.tsx`, `src/app/globals.css`.

**Interfaces:** Preserve `Planet({ project, slot, onSelect })`.

- [ ] Replace sphere geometry with per-style abstract artifact geometry and holographic markers.
- [ ] Show PROJECT index, title, category, year and Explore arrow only while hovered.
- [ ] Capture normal and hover screenshots, confirming click/hover contract remains intact.

### Task 5: Render Treatment

**Files:** Modify `src/components/UniverseScene.tsx`, `package.json` only if postprocessing requires a dependency.

**Interfaces:** Preserve `UniverseScene(): JSX.Element` and page structure.

- [ ] Add low-intensity bloom and ACES tone mapping; do not introduce UI or routing changes.
- [ ] Run `npm test -- src/lib/layoutProjects.test.ts` and `npm run build`, restart dev server, then capture final screenshot.
