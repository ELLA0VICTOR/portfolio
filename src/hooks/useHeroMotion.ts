import { useEffect, type RefObject } from 'react';

/**
 * Hero motion, ported from the reference script:
 * - the scene's data-depth layers drift with the pointer (eased, 0.08 per frame)
 * - each heading word gains weight, softness and lift as the pointer nears it
 * - on narrow screens the scene anchors to its right edge so the rock stays in view
 * Pointer effects run only with a fine pointer and without prefers-reduced-motion.
 */
export function useHeroMotion(
  heroRef: RefObject<HTMLElement | null>,
  sceneRef: RefObject<SVGSVGElement | null>,
  headingRef: RefObject<HTMLElement | null>,
) {
  // scene framing: xMax on phones, xMid on wider screens
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const mq = matchMedia('(max-width: 860px)');
    const fit = () => scene.setAttribute('preserveAspectRatio', mq.matches ? 'xMaxYMax slice' : 'xMidYMax slice');
    fit();
    mq.addEventListener('change', fit);
    return () => mq.removeEventListener('change', fit);
  }, [sceneRef]);

  useEffect(() => {
    const hero = heroRef.current;
    const scene = sceneRef.current;
    const heading = headingRef.current;
    if (!hero || !scene || !heading) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    if (still || !fine) return;

    const layers = [...scene.querySelectorAll<SVGGElement>('[data-depth]')];
    const words = [...heading.querySelectorAll<HTMLElement>('[data-word]')];
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      for (const layer of layers) {
        const d = Number(layer.dataset.depth);
        layer.style.transform = `translate(${(x * d).toFixed(2)}px,${(y * d * 0.4).toFixed(2)}px)`;
      }
      raf = Math.abs(tx - x) > 0.001 || Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
      for (const w of words) {
        const b = w.getBoundingClientRect();
        const dist = Math.hypot(e.clientX - (b.left + b.width / 2), e.clientY - (b.top + b.height / 2));
        const t = Math.max(0, 1 - dist / 320);
        w.style.fontVariationSettings = `"SOFT" ${50 + t * 50}, "opsz" 144, "wght" ${Math.round(620 + t * 180)}`;
        w.style.transform = `translateY(${(-t * 6).toFixed(1)}px)`;
      }
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
      for (const w of words) {
        w.style.fontVariationSettings = '';
        w.style.transform = '';
      }
    };

    hero.addEventListener('pointermove', onMove);
    hero.addEventListener('pointerleave', onLeave);
    return () => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [heroRef, sceneRef, headingRef]);
}
