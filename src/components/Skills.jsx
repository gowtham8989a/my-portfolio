import { skillGroups } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

/* Explicit column spans keep the bento grid balanced: 5+3+4 / 7+5 = 12 */
const spanById = {
  'ai-ml': 'lg:col-span-5',
  languages: 'lg:col-span-3',
  data: 'lg:col-span-4',
  web: 'lg:col-span-7',
  tools: 'lg:col-span-5',
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative border-t border-line/70">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Skills & Stack"
          note="Tools I use to think & ship"
          title={
            <>
              A stack built for{' '}
              <span className="text-silver-gradient">thinking and shipping.</span>
            </>
          }
          description="From training a model to shipping the interface around it — here is the toolkit I reach for."
        />

        <div className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={index * 70} className={`${spanById[group.id]} h-full`}>
              <article
                className={`skill-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line p-6 transition-all duration-300 hover:-translate-y-1 hover:border-fog/15 sm:p-7 ${
                  group.featured ? 'bg-[#121316]' : 'bg-surface'
                }`}
              >
                {group.featured ? (
                  <>
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-electric/[0.08] blur-3xl"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-electric/50 to-transparent"
                      aria-hidden="true"
                    />
                  </>
                ) : null}

                <div className="relative flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-300 ${
                        group.featured
                          ? 'border-electric/25 bg-electric/10 text-electric'
                          : 'border-line bg-ink text-fog/80 group-hover:text-electric'
                      }`}
                    >
                      <Icon name={group.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className="font-display text-[1.08rem] font-medium tracking-[-0.015em] text-fog">
                      {group.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-soft">
                    {group.index}
                  </span>
                </div>

                <p className="relative mt-4 text-sm leading-relaxed text-mute">{group.blurb}</p>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className={`skill-chip ${
                        group.featured && skillIndex === 0 ? 'skill-chip--hero' : ''
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">
            <span className="text-electric" aria-hidden="true">
              +
            </span>
            Also exploring — LLM applications, MLOps &amp; creative web experiments
          </p>
        </Reveal>
      </div>
    </section>
  )
}
