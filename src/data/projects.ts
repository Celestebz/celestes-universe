export type PlanetStyle = 'ringed' | 'clouded' | 'fissured' | 'faceted' | 'haloed' | 'ice';

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  cover: string;
  images: string[];
  url: string;
  tags: string[];
  planetStyle: PlanetStyle;
  size: number;
};

export const projects: Project[] = [1, 2, 3, 4, 5, 6].map((index, i) => ({
  id: `project-${String(index).padStart(2, '0')}`,
  name: `[PROJECT_NAME_${String(index).padStart(2, '0')}]`,
  category: `[PROJECT_CATEGORY_${String(index).padStart(2, '0')}]`,
  description: `[PROJECT_DESCRIPTION_${String(index).padStart(2, '0')}]`,
  cover: '', images: [], url: '#', tags: [`[TAG_${index}_01]`, `[TAG_${index}_02]`],
  planetStyle: (['ringed', 'clouded', 'fissured', 'faceted', 'haloed', 'ice'] as PlanetStyle[])[i],
  size: 0.55 + (i % 3) * 0.12,
}));
