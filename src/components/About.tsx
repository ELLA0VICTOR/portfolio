import { facts, stack } from '../content/site';
import { reveal } from '../lib/reveal';

export function About() {
  return (
    <section className="band bg-paper" id="about" aria-labelledby="about-h">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="about-h" className="sr-only">
          About
        </h2>
        <div className="grid grid-cols-1 items-end gap-[clamp(28px,5vw,80px)] md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <p
            {...reveal(0)}
            className="m-0 max-w-[24ch] font-serif text-[length:clamp(28px,3.6vw,50px)] leading-[1.14] font-light tracking-[-.015em] [font-variation-settings:'SOFT'_60,'opsz'_96]"
          >
            I build software from the architecture down to the tests. Most of what you&rsquo;ll see here started at a
            hackathon.
          </p>
          <dl {...reveal(1)} className="m-0 grid gap-0 border-t border-line">
            {facts.map((f) => (
              <div
                key={f.term}
                className="grid grid-cols-1 gap-[2px] border-b border-line py-[14px] sm:grid-cols-[8.5em_minmax(0,1fr)] sm:gap-4"
              >
                <dt className="text-soft">{f.term}</dt>
                <dd className="m-0">{f.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-[clamp(48px,6vw,88px)] border-t border-line pt-7" role="group" aria-label="Stack">
          <h3
            {...reveal(0)}
            className="mt-0 mb-6 font-serif text-[length:clamp(28px,3vw,40px)] leading-[1.05] font-semibold tracking-[-.02em]"
          >
            Stack
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {stack.map((s, i) => (
              <div key={s.group} {...reveal(i + 1)}>
                <h4 className="mt-0 mb-2 text-[15px] font-semibold text-hi">{s.group}</h4>
                <p className="m-0 text-[16px] leading-[1.5]">{s.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
