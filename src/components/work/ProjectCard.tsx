import { covers } from '../../covers';
import type { Project } from '../../content/projects';
import { ghRepo } from '../../content/site';
import { ArrowUpRight } from '../ui/icons';

type Props = { project: Project; index: number; total: number };

const LINK =
  'inline-flex items-center gap-[6px] border-b border-current py-2 text-[16px] font-medium no-underline hover:text-blue';

export function ProjectCard({ project: p, index, total }: Props) {
  const Cover = covers[p.cover];
  return (
    <article
      aria-label={`${p.name}, project ${index + 1} of ${total}`}
      className="group flex flex-[0_0_min(84vw,500px)] snap-start flex-col overflow-hidden rounded-[22px] bg-card text-ink transition-[translate] duration-450 ease-spring hover:-translate-y-1.5"
    >
      <div className="relative aspect-[4/3] overflow-hidden [&_svg]:size-full">
        <Cover />
      </div>
      <div className="flex flex-1 flex-col gap-3 px-[26px] pt-6 pb-[26px]">
        <span className="text-[15px] font-semibold text-hi">{p.kind}</span>
        <h3 className="m-0 font-serif text-[length:clamp(28px,2.8vw,36px)] leading-[1.05] font-semibold tracking-[-.02em] [font-variation-settings:'SOFT'_100]">
          {p.name}
        </h3>
        <p className="m-0 font-serif text-[19px] leading-[1.35] font-normal">{p.line}</p>
        <p className="m-0 text-[16px] text-soft">{p.more}</p>
        {p.win && <p className="my-[1em] font-medium text-coral-text">{p.win}</p>}
        <div className="mt-auto flex flex-col gap-3">
          {p.figures.length > 0 && (
            <div className="mt-1 mb-0 flex flex-wrap gap-x-[22px] gap-y-[6px] border-t border-line pt-[14px]">
              {p.figures.map(([value, label]) => (
                <div key={label}>
                  <b className="block font-serif text-[22px] leading-[normal] font-medium text-ink">{value}</b>
                  <span className="text-[14px] text-soft">{label}</span>
                </div>
              ))}
            </div>
          )}
          <p className="m-0 text-[14px] text-soft">{p.stack}</p>
          <div className="flex flex-wrap gap-[18px] pt-[2px]">
            {p.live && (
              <a className={LINK} href={p.live}>
                Live app <ArrowUpRight />
              </a>
            )}
            <a className={LINK} href={ghRepo(p.repo)}>
              Code <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
