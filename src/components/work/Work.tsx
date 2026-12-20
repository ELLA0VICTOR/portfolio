import { projects } from '../../content/projects';
import { useRail } from '../../hooks/useRail';
import { reveal } from '../../lib/reveal';
import { ChevronLeft, ChevronRight } from '../ui/icons';
import { ProjectCard } from './ProjectCard';

const ARROW =
  'grid size-[52px] cursor-pointer place-items-center rounded-full border border-[rgba(247,245,239,.5)] bg-transparent text-on transition-colors duration-200 hover:bg-on hover:text-blue [&_svg]:size-5';

export function Work() {
  const total = projects.length;
  const { railRef, current, prev, next, onKeyDown } = useRail(total);

  return (
    <section className="band bg-blue px-0 text-on" id="work" aria-labelledby="work-h">
      <div className="px-(--edge)">
        <div {...reveal(0)} className="mb-[clamp(28px,4vw,48px)] flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2
              id="work-h"
              className="m-0 font-serif text-[length:clamp(34px,4.2vw,52px)] leading-[1.05] font-normal tracking-[-.02em]"
            >
              Selected work
            </h2>
            <p className="mt-2 mb-0 max-w-[44ch] text-lilac">
              Ten projects from my GitHub: web, mobile, agents and onchain apps.
            </p>
          </div>
          <div className="flex gap-[10px]">
            <button type="button" className={ARROW} aria-label="Previous project" onClick={prev}>
              <ChevronLeft />
            </button>
            <button type="button" className={ARROW} aria-label="Next project" onClick={next}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={railRef}
        {...reveal(1)}
        role="region"
        tabIndex={0}
        aria-label="Selected projects, scroll sideways"
        onKeyDown={onKeyDown}
        className="rail flex snap-x snap-mandatory scroll-px-(--edge) gap-[clamp(16px,2vw,28px)] overflow-x-auto overscroll-x-contain px-(--edge) pt-[6px] pb-7 focus-visible:-outline-offset-3"
      >
        {projects.map((p, i) => (
          <ProjectCard key={p.repo} project={p} index={i} total={total} />
        ))}
      </div>
      <p {...reveal(2)} className="mt-[6px] mb-0 px-(--edge) text-[15px] text-lilac" aria-live="polite">
        {`Project ${current + 1} of ${total}`}
      </p>
    </section>
  );
}
