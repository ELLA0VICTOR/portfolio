import type { CSSProperties } from 'react';

/** Props that opt a block into the scroll reveal; step staggers siblings by 90 ms each. */
export const reveal = (step = 0) => ({
  'data-reveal': '',
  style: { '--reveal-step': step } as CSSProperties,
});
