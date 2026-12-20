import { useEffect } from 'react';

/**
 * Scroll reveal: blocks marked data-reveal fade and rise in, after a short delay, as they enter
 * the viewport. Progressive enhancement only:
 * - the prerendered HTML shows everything (no JS = no hiding)
 * - blocks already on screen at load are never hidden, so nothing flashes
 * - prefers-reduced-motion skips the effect entirely
 * Stagger within a group comes from --reveal-step on each element (see index.css).
 */
export function useScrollReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove('reveal-pending');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );

    const fold = window.innerHeight;
    for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
      if (el.getBoundingClientRect().top < fold) continue; // already visible: leave it alone
      el.classList.add('reveal-pending');
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
}
