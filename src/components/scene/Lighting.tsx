'use client';

import { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Warm cinematic lighting for Indian wedding aesthetic
 * - Key light: warm golden (mandap focus)
 * - Fill: soft rose/maroon tint
 * - Rim: subtle gold for bloom feel
 */
export function Lighting() {
  const goldColor = useMemo(() => new THREE.Color('#D4AF37'), []);
  const warmWhite = useMemo(() => new THREE.Color('#FFF8E7'), []);
  const roseTint = useMemo(() => new THREE.Color('#E8B4B8'), []);

  return (
    <>
      {/* Main key light - warm golden from above-left */}
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.2}
        color={goldColor}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-far={50}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />

      {/* Fill light - soft ivory from right */}
      <directionalLight position={[-4, 4, 4]} intensity={0.4} color={warmWhite} />

      {/* Rim/back light - golden glow */}
      <directionalLight position={[0, 6, -6]} intensity={0.6} color={goldColor} />

      {/* Ambient - rose tint for warmth */}
      <ambientLight intensity={0.3} color={roseTint} />

      {/* Subtle point lights for mandap pillars (diyas feel) */}
      <pointLight position={[-1.5, 2, 1]} intensity={0.5} color={goldColor} distance={8} />
      <pointLight position={[1.5, 2, 1]} intensity={0.5} color={goldColor} distance={8} />
    </>
  );
}
