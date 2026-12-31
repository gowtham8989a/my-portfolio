import { journeyNote, milestones } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

export default function Timeline() {
  return (
    <section id="journey" className="section-pad relative border-t border-line/70">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Education & Milestones"
          note="A path shaped by curiosity"
          title={
            <>
              The road <span className="text-silver-gradient">so far.</span>
            </>
          }
          description="Foundations, firsts, and the work that keeps shaping how I think about data and software."
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Sticky editorial note */}
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-soft">
                [ THE THREAD ]
              </p>
              <p className="mt-5 font-display text-[1.5rem] leading-[1.35] tracking-[-0.025em] text-fog sm:text-[1.7rem]">
                {journeyNote.quote}
              </p>

              <div className="mt-8 rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-dim">
                  [ Open to ]
                </p>
                <p className="mt-3 text-sm leading-relaxed text-fog/90">{journeyNote.openTo}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-electric transition-colors duration-300 hover:text-fog"
                >
                  Start a conversation
                  <Icon name="arrowDown" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Vertical timeline */}
          <div className="lg:col-span-8">
            <ol className="timeline">
              {milestones.map((milestone, index) => (
                <Reveal
                  as="li"
                  key={milestone.title}
                  delay={index * 90}
                  className="timeline-item relative grid gap-3 pb-11 pl-9 last:pb-0 sm:grid-cols-[124px_1fr] sm:gap-6 sm:pb-12 sm:pl-11"
                >
                  <span
                    className={`timeline-dot ${milestone.current ? 'timeline-dot--active' : ''}`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 sm:flex-col sm:items-start sm:gap-1.5">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.22em] ${
                        milestone.current ? 'text-electric' : 'text-fog/85'
                      }`}
                    >
                      {milestone.year}
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
                      [ {milestone.tag} ]
                    </span>
                  </div>

                  <div className="group">
                    <div className="flex items-start justify-between gap-4">
                      <h3
                        className={`font-display font-medium tracking-[-0.025em] text-fog ${
                          milestone.current
                            ? 'text-[1.4rem] sm:text-[1.75rem]'
                            : 'text-[1.3rem] sm:text-[1.55rem]'
                        }`}
                      >
                        {milestone.title}
                      </h3>
                      <span className="hidden h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-mute transition-colors duration-300 group-hover:border-electric/40 group-hover:text-electric sm:grid">
                        <Icon name={milestone.icon} className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-mute sm:text-[15px]">
                      {milestone.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
