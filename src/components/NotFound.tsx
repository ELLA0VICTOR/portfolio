import { Sky } from './hero/Sky';
import { Button } from './ui/Button';

/** 404, rendered to dist/404.html at build. Same sky, same type, one way home. */
export function NotFound() {
  return (
    <main>
      <Sky as="div">
        <div className="relative z-2 px-(--edge) pt-[112px] md:pt-[clamp(118px,17vh,180px)]">
          <p className="m-0 text-[length:clamp(17px,1.5vw,20px)] leading-[1.5] font-medium text-peach">404</p>
          <h1 className="mt-[18px] mb-0 font-serif text-[length:clamp(44px,12.5vw,76px)] leading-[1.02] font-[620] tracking-[-.025em] [font-variation-settings:'SOFT'_50,'opsz'_144] md:text-[length:clamp(48px,6.6vw,104px)]">
            Page not found
          </h1>
          <div className="mt-[26px] flex flex-wrap gap-[10px]">
            <Button variant="solid" href="/">
              Back to the portfolio
            </Button>
          </div>
        </div>
      </Sky>
    </main>
  );
}
