import { useMemo } from 'react';
import * as THREE from 'three';
export default function OrbitPath({ radius }: { radius: number }) { const geometry = useMemo(() => { const points = Array.from({ length: 96 }, (_, i) => { const a = (i / 95) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius * .56); }); return new THREE.BufferGeometry().setFromPoints(points); }, [radius]); return <lineSegments rotation-x={0.02}><primitive object={geometry} attach="geometry" /><lineBasicMaterial color="#7770bb" transparent opacity={.11} /></lineSegments>; }
