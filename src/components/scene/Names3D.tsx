'use client';

import { Suspense } from 'react';
import { Text3D } from '@react-three/drei';
import { WEDDING_CONFIG } from '@/config/wedding';

// Typeface.json format - works with Text3D (from Three.js examples)
const FONT_URL = 'https://unpkg.com/three@0.160.0/examples/fonts/helvetiker_regular.typeface.json';

/**
 * 3D gold text for Bride & Groom names
 * Uses Text3D for extruded geometry with gold material
 */
export function Names3D() {
  const goldMat = (
    <meshStandardMaterial
      color="#D4AF37"
      metalness={0.8}
      roughness={0.2}
      emissive="#8B6914"
      emissiveIntensity={0.2}
    />
  );

  return (
    <group position={[0, 3.5, 2]} scale={[0.4, 0.4, 0.4]}>
      <Suspense fallback={null}>
        <Text3D font={FONT_URL} size={0.5} height={0.1} curveSegments={12} position={[-0.5, 0.25, 0]}>
          {WEDDING_CONFIG.groomName}
          {goldMat}
        </Text3D>
        <Text3D font={FONT_URL} size={0.2} height={0.05} curveSegments={8} position={[0, 0, 0]}>
          &
          <meshStandardMaterial color="#FFF8E7" metalness={0.2} roughness={0.6} />
        </Text3D>
        <Text3D font={FONT_URL} size={0.5} height={0.1} curveSegments={12} position={[0.5, -0.25, 0]}>
          {WEDDING_CONFIG.brideName}
          {goldMat}
        </Text3D>
      </Suspense>
    </group>
  );
}
