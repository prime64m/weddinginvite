'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { SceneContent } from './SceneContent';
import { LoadingFallback } from './LoadingFallback';

/**
 * Main 3D canvas wrapper - uses dynamic import to avoid SSR issues with Three.js
 * Camera orbits slowly on idle, parallax on scroll handled by parent
 */
export function Scene({ scrollProgress = 0 }: { scrollProgress?: number }) {
  return (
    <div className="canvas-container">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <SceneContent scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
