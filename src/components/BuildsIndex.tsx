import { builds } from '../content/builds';
import { ghRepo, site } from '../content/site';
import { reveal } from '../lib/reveal';
import { Button } from './ui/Button';
import { ArrowGo } from './ui/icons';

export function BuildsIndex() {
  return (
    <section className="band" id="index" aria-labelledby="index-h">
      <div className="mx-auto max-w-[1240px]">
        <h2
          {...reveal(0)}
          id="index-h"
          className="mt-0 mb-2 font-serif text-[length:clamp(34px,4.2vw,52px)] leading-[1.05] font-normal tracking-[-.02em]"
        >
          More builds
        </h2>
        <p {...reveal(1)} className="mt-0 mb-8 max-w-[50ch] text-soft">
          Hackathon entries and side projects. Each one links to its code.
        </p>
        <ul className="m-0 list-none border-t border-line p-0">
          {builds.map((b) => (
            <li key={b.repo} {...reveal(0)} className="border-b border-line">
              <a
                href={ghRepo(b.repo)}
                className="group/row grid grid-cols-[minmax(0,1fr)_1.6em] items-baseline gap-x-3 gap-y-1 px-1 py-5 no-underline [transition:padding_.35s_cubic-bezier(.2,.8,.2,1),background-color_.25s] hover:ps-[18px] hover:pe-0 hover:bg-row-hover md:grid-cols-[minmax(0,13em)_minmax(0,1fr)_minmax(0,15em)_2.5em] md:gap-5"
              >
                <span className="col-start-1 font-serif text-[24px] leading-[1.1] font-medium tracking-[-.01em] md:col-auto">
                  {b.name}
                </span>
                <span className="col-start-1 text-soft md:col-auto">{b.what}</span>
                <span className="col-start-1 text-[14px] text-soft md:col-auto">{b.stack}</span>
                <ArrowGo className="col-start-2 row-start-1 size-[22px] justify-self-end transition-transform duration-300 group-hover/row:translate-x-1 group-hover/row:-translate-y-1 group-hover/row:text-blue md:col-auto md:row-auto" />
              </a>
            </li>
          ))}
        </ul>
        <Button variant="outline" className="mt-7" href={`${site.github}?tab=repositories`}>
          {`All ${site.repoCount} repositories on GitHub`}
        </Button>
      </div>
    </section>
  );
}
