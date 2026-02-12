'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const GOLD = '#D4AF37';
const MAROON = '#800020';
const IVORY = '#FFF8E7';

/**
 * Stylized 3D mandap - four pillars with draped fabric
 * Uses basic geometry for performance (no heavy models)
 */
export function Mandap() {
  const pillarRefs = useRef<THREE.Mesh[]>([]);
  const fabricRef = useRef<THREE.Mesh>(null);

  const pillarPositions = useMemo(
    () => [
      [-1.2, 0, 1.2],
      [1.2, 0, 1.2],
      [-1.2, 0, -1.2],
      [1.2, 0, -1.2],
    ] as [number, number, number][],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.3;
    // Gentle fabric sway
    if (fabricRef.current) {
      fabricRef.current.position.y = 0.02 * Math.sin(t);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Base platform */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[3.5, 0.1, 3.5]} />
        <meshStandardMaterial color={IVORY} roughness={0.8} metalness={0.1} />
      </mesh>

      {/* Four pillars */}
      {pillarPositions.map((pos, i) => (
        <mesh
          key={i}
          ref={(el) => {
            if (el) pillarRefs.current[i] = el;
          }}
          position={pos}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.12, 0.15, 3, 8]} />
          <meshStandardMaterial color={GOLD} roughness={0.4} metalness={0.6} />
        </mesh>
      ))}

      {/* Draped fabric canopy - stylized curved plane */}
      <mesh ref={fabricRef} position={[0, 2.8, 0]} castShadow>
        <planeGeometry args={[2.8, 2.8]} />
        <meshStandardMaterial
          color={MAROON}
          roughness={0.9}
          metalness={0}
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Decorative top arch */}
      <mesh position={[0, 3.5, 0]}>
        <torusGeometry args={[1.4, 0.08, 8, 32, Math.PI]} />
        <meshStandardMaterial color={GOLD} roughness={0.3} metalness={0.7} />
      </mesh>

      {/* Diya flames (simple emissive spheres) */}
      {pillarPositions.map((pos, i) => (
        <pointLight
          key={`light-${i}`}
          position={[pos[0], pos[1] + 2.5, pos[2]]}
          intensity={0.3}
          color={GOLD}
          distance={3}
        />
      ))}
    </group>
  );
}
