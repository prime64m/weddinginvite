'use client';

import { useState, useEffect } from 'react';

/**
 * Reads guest name from URL param for personalization
 * Usage: /?name=John or /?guest=Sarah
 */
export function useGuestName() {
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name') || params.get('guest');
    if (name && name.trim()) {
      setGuestName(name.trim());
    }
  }, []);

  return guestName;
}
