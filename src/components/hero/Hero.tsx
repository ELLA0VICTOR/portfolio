import { useRef } from 'react';
import { site } from '../../content/site';
import { useHeroMotion } from '../../hooks/useHeroMotion';
import { Button } from '../ui/Button';
import { ArrowDown } from '../ui/icons';
import { Nav } from '../Nav';
import { Sky } from './Sky';

const SERIF_DISPLAY =
  "font-serif font-[620] leading-[1.02] tracking-[-.025em] [font-variation-settings:'SOFT'_50,'opsz'_144]";

/** A heading word that reacts to the pointer (see useHeroMotion). */
function Word({ children }: { children: string }) {
  return (
    <span
      data-word
      className="inline-block [transition:font-variation-settings_.35s,transform_.35s_cubic-bezier(.2,.8,.2,1)]"
    >
      {children}
    </span>
  );
}

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<SVGSVGElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useHeroMotion(heroRef, sceneRef, headingRef);

  return (
    <Sky id="top" ref={heroRef} sceneRef={sceneRef}>
      <Nav />
      <div className="relative z-2 grid grid-cols-1 items-end gap-[22px] px-(--edge) pt-[112px] md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-[clamp(24px,4vw,64px)] md:pt-[clamp(118px,17vh,180px)]">
        <div>
          <h1
            ref={headingRef}
            id="name"
            aria-label="Hi, I'm Victor Ella"
            className={`m-0 text-[length:clamp(44px,12.5vw,76px)] md:text-[length:clamp(48px,6.6vw,104px)] ${SERIF_DISPLAY}`}
          >
            <Word>Hi,</Word> <Word>I&rsquo;m</Word>
            <br />
            <Word>Victor</Word> <Word>Ella</Word>
          </h1>
          <p className="mt-[18px] mb-0 pl-[.3em] text-[length:clamp(17px,1.5vw,20px)] leading-[1.5] font-medium text-peach">
            Software engineer
          </p>
        </div>
        <div className="md:pb-[.6em]">
          <p className="m-0 max-w-[30ch] text-[length:clamp(17px,1.45vw,20px)] leading-[1.5] text-mist">
            I build AI agents, developer tools, mobile apps and onchain products. I&rsquo;m based in Abuja, Nigeria.
          </p>
          <div className="mt-[26px] flex flex-wrap gap-[10px]">
            <Button variant="solid" href="#work">
              See the work <ArrowDown />
            </Button>
            <Button href={site.github}>GitHub</Button>
            <Button href={site.linkedin}>LinkedIn</Button>
          </div>
        </div>
      </div>
    </Sky>
  );
}
