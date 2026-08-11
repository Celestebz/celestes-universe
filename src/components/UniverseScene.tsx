'use client';
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import Galaxy from './Galaxy';
import UniverseHud from './UniverseHud';

export default function UniverseScene() { return <><Canvas dpr={[1, 1.7]} camera={{ position: [0, 1.1, 12.5], fov: 38 }} gl={{ antialias: true, alpha: false }}><Suspense fallback={null}><Galaxy /></Suspense></Canvas><UniverseHud /></>; }
