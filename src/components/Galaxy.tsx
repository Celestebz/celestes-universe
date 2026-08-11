'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import StarField from './StarField';
import Nebula from './Nebula';
import CorePlanet from './CorePlanet';
import ProjectSystem from './ProjectSystem';

export default function Galaxy() {
  const group = useRef<THREE.Group>(null);
  useFrame(({ pointer }) => { if (group.current) { group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.035, 0.025); group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.018, 0.025); } });
  return <><color attach="background" args={['#03030a']} /><ambientLight intensity={0.12} /><directionalLight position={[-4, 5, 5]} intensity={2.8} color="#a8bbff" /><pointLight position={[1, 1, 3]} intensity={18} distance={16} color="#a681ff" /><group ref={group}><Nebula /><StarField /><Sparkles count={80} scale={[18, 10, 14]} size={1.1} speed={0.08} opacity={0.3} color="#b5a4ff" /><CorePlanet /><ProjectSystem /></group><OrbitControls enablePan={false} enableZoom={false} enableRotate={false} /> </>;
}
