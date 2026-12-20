import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';

/**
 * Sideways gallery behaviour from the reference: Prev/Next and arrow keys move one card,
 * the counter follows native scrolling (touch, trackpad, scrollbar) and pins to the last
 * card once the rail reaches its end.
 */
export function useRail(total: number) {
  const railRef = useRef<HTMLDivElement>(null);
  const curRef = useRef(0);
  const [current, setCurrent] = useState(0);

  const cards = () => [...(railRef.current?.children ?? [])] as HTMLElement[];

  const go = useCallback(
    (delta: number) => {
      const list = cards();
      const rail = railRef.current;
      let base = curRef.current;
      // At the end of a wide rail the counter reads N of N, but the last cards can't reach the
      // left edge. Step back from the card actually showing there, so Prev moves on the first press.
      if (rail && delta < 0 && list[0] && list[1]) {
        const step = list[1].offsetLeft - list[0].offsetLeft;
        if (rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 4) base = Math.ceil(rail.scrollLeft / step - 0.01);
      }
      const next = Math.max(0, Math.min(total - 1, base + delta));
      curRef.current = next;
      const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      list[next]?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'nearest', inline: 'start' });
    },
    [total],
  );

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    let raf = 0;
    const sync = () => {
      raf = 0;
      const [first, second] = cards();
      if (!first || !second) return;
      const step = second.offsetLeft - first.offsetLeft;
      const max = rail.scrollWidth - rail.clientWidth;
      const cur = rail.scrollLeft >= max - 4 ? total - 1 : Math.round(rail.scrollLeft / step);
      curRef.current = cur;
      setCurrent(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    rail.addEventListener('scroll', onScroll, { passive: true });
    sync();
    return () => {
      rail.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [total]);

  const onKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
    },
    [go],
  );

  return { railRef, current, prev: () => go(-1), next: () => go(1), onKeyDown };
}
