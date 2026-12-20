import type { ReactNode, Ref } from 'react';
import { cx } from '../../lib/cx';
import { SkylineScene } from './SkylineScene';

type Props = {
  id?: string;
  className?: string;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
  /** header for the home hero; div where the page's <main> wraps it (404) */
  as?: 'header' | 'div';
  sceneRef?: Ref<SVGSVGElement>;
};

/** The blue-hour backdrop: sky gradient, skyline scene and stars. Used by the hero and the 404. */
export function Sky({ id, className, children, ref, sceneRef, as: Tag = 'header' }: Props) {
  return (
    <Tag
      // header and div share every member the hero needs (getBoundingClientRect, events)
      ref={ref as Ref<HTMLDivElement>}
      id={id}
      className={cx('relative min-h-[max(700px,100svh)] overflow-hidden bg-(image:--sky) text-on', className)}
    >
      <SkylineScene
        ref={sceneRef}
        className="absolute inset-x-0 bottom-0 h-[clamp(230px,40vh,380px)] w-full md:h-[clamp(320px,58vh,620px)]"
      />
      <div
        className="absolute inset-x-0 top-0 bottom-[40%] bg-(image:--stars) opacity-75 dark:opacity-100"
        aria-hidden="true"
      />
      {children}
    </Tag>
  );
}
