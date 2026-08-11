import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function CameraController({ targetId, onTransitionComplete }: { targetId: string | null; onTransitionComplete?: (id: string) => void }) {
  const { camera } = useThree();
  const destination = targetId ? new THREE.Vector3(0, 0, 5.4) : new THREE.Vector3(0, 1.1, 12.5);
  useFrame((_, delta) => { camera.position.lerp(destination, 1 - Math.pow(0.001, delta)); camera.lookAt(0, 0, 0); if (targetId && camera.position.distanceTo(destination) < .08) onTransitionComplete?.(targetId); });
  return null;
}
