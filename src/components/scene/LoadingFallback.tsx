'use client';

/**
 * Fallback displayed while 3D assets load
 * Minimal overhead - just a colored plane
 */
export function LoadingFallback() {
  return (
    <mesh>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial color="#1a0a0a" />
    </mesh>
  );
}
