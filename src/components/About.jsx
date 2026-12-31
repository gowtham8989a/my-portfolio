import { about } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="container-x">
        <SectionHeading index="01" label="About" note="Data · Code · Craft" />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Sticky editorial intro */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-soft">
                [ WHO I AM ]
              </p>
              <h2 className="mt-5 font-display text-[2rem] font-semibold leading-[1.06] tracking-[-0.035em] text-fog sm:text-[2.45rem] lg:text-[2.7rem]">
                Curious about <span className="text-silver-gradient">intelligence.</span>
                <br />
                Serious about <span className="text-silver-gradient">craft.</span>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-mute sm:text-base">
                {about.lead}
              </p>

              <dl className="mt-8 grid gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-2">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-dim">
                      {fact.label}
                    </dt>
                    <dd className="mt-1.5 text-[13.5px] leading-snug text-fog/90">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Narrative */}
          <div className="lg:col-span-7 lg:pl-4 xl:pl-10">
            <Reveal delay={80}>
              <p className="font-display text-[1.35rem] leading-[1.42] tracking-[-0.02em] text-fog sm:text-[1.6rem] lg:text-[1.7rem]">
                {about.statement}
              </p>

              <div className="mt-7 space-y-5 text-[15px] leading-[1.8] text-mute sm:text-base">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.2em] text-mute/80">
                {['Evidence-led', 'Detail-obsessed', 'Product-minded'].map((trait) => (
                  <li key={trait} className="flex items-center gap-2">
                    <span className="text-electric" aria-hidden="true">
                      +
                    </span>
                    {trait}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-5">
          {about.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 90} className="h-full">
              <article className="card group flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-ink text-electric transition-all duration-300 group-hover:border-electric/40 group-hover:bg-electric/10">
                    <Icon name={pillar.icon} className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-dim">
                    {pillar.index}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.2rem] font-medium tracking-[-0.015em] text-fog">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mute">{pillar.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
