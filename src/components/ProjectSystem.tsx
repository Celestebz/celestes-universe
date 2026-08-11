import { useState } from 'react';
import { projects } from '../data/projects';
import { layoutProjects } from '../lib/layoutProjects';
import Planet from './Planet';
import OrbitPath from './OrbitPath';
import CameraController from './CameraController';

export default function ProjectSystem() { const [selected, setSelected] = useState<string | null>(null); const slots = layoutProjects(projects); return <><group>{[5.1, 6.2, 7.15].map((radius) => <OrbitPath key={radius} radius={radius} />)}{projects.map((project, i) => <Planet key={project.id} project={project} slot={slots[i]} onSelect={setSelected} />)}</group><CameraController targetId={selected} /></>; }
