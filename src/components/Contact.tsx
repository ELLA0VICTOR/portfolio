import { site } from '../content/site';
import { useAbujaClock } from '../hooks/useAbujaClock';
import { reveal } from '../lib/reveal';

const FOOT_LINK = 'inline-block py-[6px] no-underline hover:text-white hover:underline';

export function Contact() {
  const clock = useAbujaClock();
  return (
    <footer className="band relative overflow-hidden bg-deep text-on" id="contact">
      <div className="mx-auto max-w-[1240px]">
        <h2
          {...reveal(0)}
          className="m-0 font-serif text-[length:clamp(44px,6.6vw,104px)] leading-[1.02] font-[620] tracking-[-.025em] [font-variation-settings:'SOFT'_50,'opsz'_144]"
        >
          Get in touch
        </h2>
        <a
          {...reveal(1)}
          className="mt-[26px] inline-block border-b-2 border-coral pb-1 font-serif text-[length:clamp(22px,2.8vw,34px)] leading-[normal] font-normal no-underline hover:text-white"
          href={`mailto:${site.email}`}
        >
          {site.email}
        </a>
        <div
          {...reveal(2)}
          className="mt-[clamp(56px,8vw,110px)] flex flex-wrap justify-between gap-5 border-t border-[rgba(247,245,239,.2)] pt-[22px] text-[15px] text-haze"
        >
          <span>
            Victor Ella, Abuja. <span data-clock>{clock}</span>
          </span>
          <ul className="m-0 flex list-none flex-wrap gap-[22px] p-0">
            <li>
              <a className={FOOT_LINK} href={site.github}>
                GitHub
              </a>
            </li>
            <li>
              <a className={FOOT_LINK} href={site.linkedin}>
                LinkedIn
              </a>
            </li>
            <li>
              <a className={FOOT_LINK} href={site.x}>
                X
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
