import type { Project } from '../data/projects';

export type OrbitSlot = { id: string; position: [number, number, number]; orbitRadius: number; angle: number };

export function layoutProjects(items: Pick<Project, 'id'>[]): OrbitSlot[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  return items.map((item, index) => {
    const angle = index * goldenAngle - Math.PI / 2;
    const orbitRadius = 4.1 + Math.sqrt(index + 1) * 0.72;
    const vertical = Math.sin(index * 1.7) * 1.35;
    return { id: item.id, angle, orbitRadius, position: [Math.cos(angle) * orbitRadius, vertical, Math.sin(angle) * orbitRadius * .42 - 2.15] };
  });
}
