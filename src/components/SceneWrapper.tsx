'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect, useCallback } from 'react';

/**
 * Dynamic import of Scene to avoid SSR issues with Three.js/WebGL
 * Includes scroll progress for parallax/camera
 */
const Scene = dynamic(() => import('./scene/Scene').then((m) => ({ default: m.Scene })), {
  ssr: false,
  loading: () => <div className="canvas-container" />,
});

export function SceneWrapper() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
    setScrollProgress(progress);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return <Scene scrollProgress={scrollProgress} />;
}
