'use client';

import { useState, useEffect } from 'react';

/**
 * Hook to detect mobile viewport for performance optimizations
 * Reduces particle count, disables heavy effects on mobile
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return isMobile;
}
