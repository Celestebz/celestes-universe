import { useMemo } from 'react';
import * as THREE from 'three';

export default function StarField() {
  const positions = useMemo(() => { const array = new Float32Array(900 * 3); for (let i = 0; i < 900; i++) { const r = 14 + Math.random() * 18; const a = Math.random() * Math.PI * 2; array[i * 3] = Math.cos(a) * r; array[i * 3 + 1] = (Math.random() - .5) * 18; array[i * 3 + 2] = Math.sin(a) * r - 4; } return array; }, []);
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} /></bufferGeometry><pointsMaterial color="#c7c4e8" size={0.028} transparent opacity={0.58} sizeAttenuation /></points>;
}
