# Celeste's Universe Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a cinematic, data-driven galaxy home page for Celeste's Universe.

**Architecture:** A Next.js App Router shell hosts a client-side React Three Fiber canvas. Data lives in `src/data/projects.ts`; deterministic layout utilities map any project list to orbit slots. Scene components each own a single visual layer, while the UI remains a minimal DOM overlay.

**Tech Stack:** Next.js, TypeScript, React Three Fiber, Three.js, Drei, Framer Motion, GSAP, Tailwind CSS, Vitest.

## Global Constraints

- Use only placeholder project names and descriptions from `src/data/projects.ts`.
- Never hard-code project coordinates inside scene components.
- Main planet uses procedural shader deformation and separate cloud/atmosphere meshes, not an image texture sphere.
- All camera transitions are slow, damped, and cinematic; no direct game controls.
- Every task must preserve keyboard accessibility and `prefers-reduced-motion` behavior.

---

### Task 1: Foundation and typed project data

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `tailwind.config.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Create: `src/data/projects.ts`, `src/lib/layoutProjects.ts`, `src/lib/layoutProjects.test.ts`

**Interfaces:**
- Produces `Project`, `PlanetStyle`, `projects`, and `layoutProjects(projects)`.
- `layoutProjects` returns `{ id: string; position: [number, number, number]; orbitRadius: number; angle: number }[]`.

- [ ] **Step 1: Write the failing layout test**

```ts
import { describe, expect, it } from 'vitest';
import { layoutProjects } from './layoutProjects';

it('creates a deterministic unique orbit slot for every project', () => {
  const slots = layoutProjects([{ id: 'a' }, { id: 'b' }] as never);
  expect(slots).toHaveLength(2);
  expect(slots[0].position).not.toEqual(slots[1].position);
  expect(layoutProjects([{ id: 'a' }] as never)[0]).toEqual(layoutProjects([{ id: 'a' }] as never)[0]);
});
```

- [ ] **Step 2: Run the test and verify it fails because the module does not exist.**

Run: `npm test -- src/lib/layoutProjects.test.ts`

- [ ] **Step 3: Implement the Next.js shell, typed placeholder data, and deterministic golden-angle orbit layout.**

- [ ] **Step 4: Run the targeted test and verify it passes.**

Run: `npm test -- src/lib/layoutProjects.test.ts`

### Task 2: Universe foundation (Step 1)

**Files:**
- Create: `src/components/Galaxy.tsx`, `src/components/StarField.tsx`, `src/components/Nebula.tsx`, `src/components/UniverseScene.tsx`
- Modify: `src/app/page.tsx`, `src/app/globals.css`

**Interfaces:**
- `UniverseScene` renders the canvas and DOM-safe fallback.
- `Galaxy` renders `Nebula`, `StarField`, `CorePlanet`, and `ProjectSystem`.

- [ ] **Step 1: Write a failing render test asserting the page exposes the universe landmark.**
- [ ] **Step 2: Run the test and verify the landmark is absent.**
- [ ] **Step 3: Add full viewport canvas, physically layered stars, and shader-based nebula planes.**
- [ ] **Step 4: Run test and development server; inspect desktop composition for foreground/midground/background separation.**

### Task 3: Procedural core planet (Step 2)

**Files:**
- Create: `src/components/CorePlanet.tsx`, `src/shaders/corePlanet.ts`
- Modify: `src/components/Galaxy.tsx`

**Interfaces:**
- `CorePlanet` accepts `{ active: boolean }` and renders surface, cloud shell, atmosphere, and rim light.

- [ ] **Step 1: Write a failing test that asserts the core planet exposes an accessible `data-testid="core-planet"` target.**
- [ ] **Step 2: Run test to verify target is absent.**
- [ ] **Step 3: Implement layered shader noise, Fresnel atmosphere, low-frequency cloud drift, and 42-second rotation.**
- [ ] **Step 4: Run the test and inspect the scene for non-plastic material response under key/rim lighting.**

### Task 4: Dynamic project planet system (Step 3)

**Files:**
- Create: `src/components/Planet.tsx`, `src/components/ProjectSystem.tsx`, `src/components/OrbitPath.tsx`
- Modify: `src/components/Galaxy.tsx`, `src/data/projects.ts`

**Interfaces:**
- `Planet` accepts `{ project: Project; slot: OrbitSlot; onSelect(id: string): void }`.
- `ProjectSystem` consumes `projects` and `layoutProjects(projects)` only.

- [ ] **Step 1: Write a failing test that changes the input project count and expects the same planet count.**
- [ ] **Step 2: Run test to verify the dynamic project system is absent.**
- [ ] **Step 3: Implement six unique data-defined visual styles: ringed, clouded, fissured, faceted, haloed, and ice-sheen.**
- [ ] **Step 4: Run the test and inspect all six worlds for distinct identity and restrained orbit treatment.**

### Task 5: Light field and camera interaction (Steps 4–5)

**Files:**
- Create: `src/components/CameraController.tsx`, `src/components/PlanetTransition.tsx`, `src/components/ProjectLabel.tsx`
- Modify: `src/components/Galaxy.tsx`, `src/components/Planet.tsx`

**Interfaces:**
- `CameraController` accepts `{ targetId: string | null; onTransitionComplete(id: string): void }`.
- `PlanetTransition` owns an eased camera target state and does not route in Phase 1.

- [ ] **Step 1: Write a failing test proving a selected id is sent to `onTransitionComplete` only after the transition completion callback.**
- [ ] **Step 2: Run test to verify transition API is absent.**
- [ ] **Step 3: Add damped pointer parallax, hover focus state, cinematic target travel, and cinematic labels.**
- [ ] **Step 4: Run test and manually verify no abrupt camera movement occurs.**

### Task 6: Minimal UI, performance and visual pass (Step 6)

**Files:**
- Create: `src/components/UniverseHud.tsx`
- Modify: `src/app/page.tsx`, `src/app/globals.css`, `src/components/UniverseScene.tsx`

**Interfaces:**
- `UniverseHud` exposes a brand, About link, menu mark, and exploration instruction.

- [ ] **Step 1: Write a failing accessibility test for the brand, About link, and exploration instruction.**
- [ ] **Step 2: Run test to verify these elements are absent.**
- [ ] **Step 3: Implement restrained typography, responsive canvas settings, bloom tuning, reduced motion, and focused keyboard targets.**
- [ ] **Step 4: Run all tests, lint, and `npm run build`; inspect 1440px desktop layout against the supplied composition.**

## Self-review

- The six named development steps map one-to-one to Tasks 2–6.
- Project creation remains fully data driven through `projects.ts` and `layoutProjects`.
- The plan contains no fixed project coordinates, dashboard UI, generic gradient treatment, or image-textured core planet.
- Phase 2 navigation remains represented only by the `onTransitionComplete` API.
