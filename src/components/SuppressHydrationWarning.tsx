'use client';

import { useEffect } from 'react';

/**
 * Suppresses hydration warnings caused by browser extensions
 * Only runs in development mode
 */
export function SuppressHydrationWarning() {
  useEffect(() => {
    // Only suppress in development
    if (process.env.NODE_ENV !== 'development') return;

    const originalError = console.error;
    console.error = (...args) => {
      // Filter out hydration warnings caused by browser extensions
      const message = args[0]?.toString() || '';
      const suppressPatterns = [
        'Hydration failed',
        'hydrating',
        'server rendered HTML',
        'did not match',
        'cz-shortcut-listen',
        'data-gr-ext',
        'There was an error while hydrating',
        'Hydration completed but contains mismatches',
        "A tree hydrated but some attributes",
      ];

      const shouldSuppress = suppressPatterns.some(pattern => 
        message.includes(pattern)
      );

      if (!shouldSuppress) {
        originalError.apply(console, args);
      }
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  return null;
}
