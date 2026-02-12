'use client';

import { useRef } from 'react';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Mandap } from './Mandap';
import { GoldParticles } from './GoldParticles';
import { FlowerPetals } from './FlowerPetals';
import { Lighting } from './Lighting';
import { Names3D } from './Names3D';

interface SceneContentProps {
  scrollProgress: number;
}

/**
 * Orchestrates all 3D scene elements
 * - Slow camera orbit on idle (when scrollProgress ~0)
 * - Parallax/depth based on scroll
 * - Mandap, particles, lighting
 */
export function SceneContent({ scrollProgress }: SceneContentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const isMobile = useIsMobile();
  const particleCount = isMobile ? 30 : 80;
  const petalCount = isMobile ? 15 : 30;

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    // Slow orbital camera movement - subtle when at top
    const orbitSpeed = 0.05;
    const orbitRadius = 8;
    const baseAngle = time * orbitSpeed;

    // Blend between orbit and scroll-driven camera
    const scrollInfluence = Math.min(scrollProgress * 2, 1);
    const orbitBlend = 1 - scrollInfluence * 0.7;

    state.camera.position.x = Math.sin(baseAngle) * orbitRadius * orbitBlend;
    state.camera.position.z = Math.cos(baseAngle) * orbitRadius * orbitBlend;
    state.camera.position.y = 2 + scrollProgress * 1.5;
    state.camera.lookAt(0, 1.5, 0);
    state.camera.updateProjectionMatrix();

    // Parallax: subtle scene rotation based on scroll
    if (groupRef.current) {
      groupRef.current.rotation.y = scrollProgress * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <Lighting />
      <Mandap />
      <Names3D />
      <GoldParticles count={particleCount} />
      <FlowerPetals count={petalCount} />
    </group>
  );
}
