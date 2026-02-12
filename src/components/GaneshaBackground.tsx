'use client';

import { useState } from 'react';

/**
 * Lord Ganesha in the background - auspicious for Indian weddings
 * Add your own image at public/images/ganesha.png for custom artwork
 * Fallback: auspicious ॐ symbol
 */
export function GaneshaBackground() {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[-2] flex items-center justify-center opacity-[0.15]"
      aria-hidden
    >
      <div className="relative flex h-full w-full max-w-2xl items-center justify-center">
        {!imgError && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src="/images/ganesha.svg"
            alt=""
            className="h-auto max-h-[65vh] w-auto object-contain"
            onError={() => setImgError(true)}
          />
        )}
        {imgError && (
          <div
            className="flex items-center justify-center text-[18rem] leading-none text-royal-gold/25 md:text-[22rem]"
            style={{ fontFamily: 'serif' }}
          >
            ॐ
          </div>
        )}
      </div>
    </div>
  );
}
