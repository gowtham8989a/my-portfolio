import { useId } from 'react'
import { featuredProject, projects, profile } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

/* ------------------------------------------------------------------ */
/*  Abstract cover art — retinal scan (featured project)              */
/* ------------------------------------------------------------------ */
function RetinaCover({ label }) {
  const uid = useId().replace(/:/g, '')
  const irisId = `iris-${uid}`

  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[330px]">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-soft">
        <span>[ Retinal scan ]</span>
        <span className="flex items-center gap-1.5 text-electric/90">
          <span className="h-1 w-1 animate-pulse rounded-full bg-electric motion-reduce:animate-none" />
          Live
        </span>
      </div>

      <div className="relative mt-4 aspect-square w-full">
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label={`Abstract retinal scan artwork representing ${label}`}
        >
          <defs>
            <radialGradient id={irisId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0B1220" />
              <stop offset="34%" stopColor="#1C3975" />
              <stop offset="60%" stopColor="#88AEFF" />
              <stop offset="76%" stopColor="#2E4E8F" />
              <stop offset="100%" stopColor="#0E1626" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`ring-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EDEDED" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#8FB5FF" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#EDEDED" stopOpacity="0.1" />
            </linearGradient>
            <radialGradient id={`wash-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8FB5FF" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#8FB5FF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#8FB5FF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="160" cy="160" r="150" fill={`url(#wash-${uid})`} />

          {/* Instrument dial ticks */}
          {Array.from({ length: 48 }).map((_, i) => {
            const angle = (i / 48) * Math.PI * 2
            const major = i % 4 === 0
            const inner = major ? 134 : 140
            const outer = 147
            return (
              <line
                key={i}
                x1={160 + Math.cos(angle) * inner}
                y1={160 + Math.sin(angle) * inner}
                x2={160 + Math.cos(angle) * outer}
                y2={160 + Math.sin(angle) * outer}
                stroke="#EDEDED"
                strokeOpacity={major ? 0.3 : 0.12}
                strokeWidth="1"
              />
            )
          })}

          {/* Crosshair guides */}
          <line x1="14" y1="160" x2="306" y2="160" stroke="#8FB5FF" strokeOpacity="0.16" strokeDasharray="2 6" />
          <line x1="160" y1="14" x2="160" y2="306" stroke="#8FB5FF" strokeOpacity="0.14" strokeDasharray="2 6" />

          <circle cx="160" cy="160" r="128" fill="none" stroke={`url(#ring-${uid})`} strokeWidth="1" />
          <circle
            cx="160"
            cy="160"
            r="116"
            fill="none"
            stroke="#EDEDED"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="2 6"
            className="retina-orbit"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
          <circle
            cx="160"
            cy="160"
            r="108"
            fill="none"
            stroke="#8FB5FF"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="74 604"
            className="retina-orbit-reverse"
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />
          <circle cx="160" cy="160" r="88" fill="none" stroke="#EDEDED" strokeOpacity="0.1" />

          {/* Iris */}
          <circle cx="160" cy="160" r="76" fill={`url(#${irisId})`} />
          <circle
            cx="160"
            cy="160"
            r="62"
            fill="none"
            stroke="#C4D8FF"
            strokeOpacity="0.35"
            strokeWidth="12"
            strokeDasharray="1 4"
          />
          <circle cx="160" cy="160" r="73" fill="none" stroke="#B9D1FF" strokeOpacity="0.5" strokeWidth="1.2" />
          <circle cx="160" cy="160" r="42" fill="#05070B" stroke="#8FB5FF" strokeOpacity="0.6" strokeWidth="1.2" />
          <circle cx="160" cy="160" r="30" fill="none" stroke="#8FB5FF" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="1 4" />
          <circle cx="160" cy="160" r="13" fill="#010203" />
          {/* Specular highlights */}
          <circle cx="137" cy="133" r="8" fill="#EDEDED" fillOpacity="0.8" />
          <circle cx="130" cy="147" r="2.5" fill="#EDEDED" fillOpacity="0.45" />
          <circle cx="192" cy="184" r="4" fill="#8FB5FF" fillOpacity="0.9" />
          <circle cx="118" cy="168" r="2" fill="#B9D1FF" fillOpacity="0.6" />

          {/* Scanning reticle */}
          <path
            d="M16 38V16h22M282 16h22v22M304 282v22h-22M38 304H16v-22"
            fill="none"
            stroke="#EDEDED"
            strokeOpacity="0.3"
          />
        </svg>
      </div>

      <div className="mt-5 flex items-end justify-between gap-4 border-t border-line pt-4">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-soft">
            Test accuracy
          </p>
          <p className="mt-1 font-display text-[2rem] font-semibold leading-none tracking-[-0.035em] text-fog sm:text-[2.25rem]">
            99.79<span className="text-electric">%</span>
          </p>
        </div>
        <div className="space-y-0.5 text-right font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-dim">
          <p>cataract</p>
          <p>glaucoma</p>
          <p>retinopathy</p>
          <p className="text-fog/80">normal</p>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Featured project card                                             */
/* ------------------------------------------------------------------ */
function FeaturedCard({ project }) {
  return (
    <Reveal>
      <article className="project-card group relative overflow-hidden rounded-[28px] border border-line bg-surface transition-colors duration-500 hover:border-[#343840]">
        <div
          className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px bg-gradient-to-r from-transparent via-fog/25 to-transparent"
          aria-hidden="true"
        />

        <div className="grid lg:grid-cols-12">
          {/* Cover */}
          <div className="project-visual relative flex min-h-[330px] items-center justify-center overflow-hidden border-b border-line bg-[#0B0C0F] p-6 sm:min-h-[420px] sm:p-9 lg:order-1 lg:col-span-5 lg:min-h-[560px] lg:border-r lg:border-b-0 lg:p-10">
            <div className="project-cover-grid absolute inset-0" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-electric/[0.09] blur-3xl transition-opacity duration-700 group-hover:opacity-100 lg:opacity-70"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0B0C0F] to-transparent"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full">
              <div className="flex justify-center">
                <RetinaCover label={project.title} />
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="flex flex-col justify-between gap-8 p-6 sm:p-9 lg:order-2 lg:col-span-7 lg:p-10 xl:p-12">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric">
                  [ {project.label} ]
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-fog/80">
                  <span className="h-1 w-1 rounded-full bg-electric" aria-hidden="true" />
                  {project.status}
                </span>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <span
                  className="mt-1.5 hidden shrink-0 font-mono text-[11px] tracking-[0.18em] text-dim sm:block"
                  aria-hidden="true"
                >
                  /{project.index}
                </span>
                <div>
                  <h3 className="font-display text-[1.75rem] font-semibold leading-[1.06] tracking-[-0.035em] text-fog sm:text-[2.15rem] lg:text-[2.35rem]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-mute/80 sm:text-[11px]">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mute sm:text-base">
                {project.description}
              </p>

              <div className="mt-6 flex max-w-xl gap-3 rounded-2xl border border-electric/15 bg-electric/[0.045] px-4 py-3.5">
                <Icon name="spark" className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                <p className="text-sm leading-relaxed text-fog/90">{project.highlight}</p>
              </div>
            </div>

            <div>
              <dl className="grid grid-cols-3 gap-3 border-y border-line py-5 sm:gap-5">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col-reverse">
                    <dt className="mt-1.5 font-mono text-[8.5px] uppercase leading-snug tracking-[0.16em] text-dim sm:text-[9px]">
                      {metric.label}
                    </dt>
                    <dd className="font-display text-[1.2rem] font-medium leading-none tracking-[-0.025em] text-fog sm:text-[1.5rem]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="btn-light group"
                >
                  {project.linkLabel}
                  <Icon
                    name="arrowUpRight"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-dim">
                  [ {project.footnote} ]
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/*  Project card                                                      */
/* ------------------------------------------------------------------ */
function ProjectCard({ project, number, delay }) {
  return (
    <Reveal delay={delay} className="h-full">
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer noopener"
        className="project-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-fog/20 hover:bg-[#131416] hover:shadow-[0_30px_70px_-45px_rgba(0,0,0,0.95)] sm:p-7"
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-electric/[0.08] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-ink text-fog/80 transition-all duration-300 group-hover:border-electric/40 group-hover:text-electric">
              <Icon name={project.icon} className="h-5 w-5" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-soft" aria-hidden="true">
              /{String(number).padStart(2, '0')}
            </span>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-mute transition-all duration-300 group-hover:border-fog group-hover:bg-fog group-hover:text-ink">
            <Icon name="arrowUpRight" className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </span>
        </div>

        <p className="relative mt-7 font-mono text-[9.5px] uppercase tracking-[0.22em] text-soft">
          [ {project.category} ]
        </p>
        <h3 className="relative mt-2.5 font-display text-[1.35rem] font-medium tracking-[-0.02em] text-fog sm:text-[1.5rem]">
          {project.title}
        </h3>
        <p className="relative mt-3 flex-1 text-sm leading-relaxed text-mute">{project.description}</p>

        <div className="relative mt-7 flex flex-wrap gap-2 border-t border-line pt-5">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
      </a>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/*  GitHub call-to-action card                                        */
/* ------------------------------------------------------------------ */
function GitHubCard({ number, delay }) {
  return (
    <Reveal delay={delay} className="h-full">
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer noopener"
        className="project-card group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-dashed border-line bg-[#0D0E11] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 sm:p-7"
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-electric/10 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-ink text-fog/80 transition-all duration-300 group-hover:border-electric/40 group-hover:text-electric">
              <Icon name="github" className="h-5 w-5" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.2em] text-soft" aria-hidden="true">
              /{String(number).padStart(2, '0')}
            </span>
          </div>
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-mute transition-all duration-300 group-hover:border-fog group-hover:bg-fog group-hover:text-ink">
            <Icon name="arrowUpRight" className="h-4 w-4" />
            <span className="sr-only">(opens in a new tab)</span>
          </span>
        </div>

        <p className="relative mt-7 font-mono text-[9.5px] uppercase tracking-[0.22em] text-electric/85">
          [ More on GitHub ]
        </p>
        <h3 className="relative mt-2.5 font-display text-[1.35rem] font-medium tracking-[-0.02em] text-fog sm:text-[1.5rem]">
          Always building something new.
        </h3>
        <p className="relative mt-3 flex-1 text-sm leading-relaxed text-mute">
          New experiments in AI, data science, and full-stack development are always in progress.
          Explore the repos — or check back soon for the next build.
        </p>

        <div className="relative mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-soft transition-colors group-hover:text-fog">
            <Icon name="github" className="h-3.5 w-3.5" />
            github.com/gowtham8989a
          </span>
          <span className="grid shrink-0 grid-cols-3 gap-1" aria-hidden="true">
            {Array.from({ length: 9 }).map((_, i) => (
              <span
                key={i}
                className={`h-1 w-1 rounded-full ${i % 3 === 0 ? 'bg-electric/70' : 'bg-fog/15'}`}
              />
            ))}
          </span>
        </div>
      </a>
    </Reveal>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                           */
/* ------------------------------------------------------------------ */
export default function Projects() {
  return (
    <section id="work" className="section-pad relative border-t border-line/70">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Selected Work"
          note="Deep Learning · Full-Stack · Open Source"
          title={
            <>
              Selected work,
              <br className="hidden sm:block" /> built to{' '}
              <span className="text-silver-gradient">matter.</span>
            </>
          }
          description="A deep learning system for retinal disease detection, plus React interfaces, full-stack storefronts, and backend services — built and shared on GitHub."
        />

        {/* Featured case study */}
        <div className="mt-12 lg:mt-16">
          <FeaturedCard project={featuredProject} />
        </div>

        {/* More projects */}
        <Reveal className="mt-12 flex items-center justify-between gap-6 border-b border-line pb-4 lg:mt-16">
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-soft sm:text-[11px]">
            <span className="text-electric">[ + ]</span>
            <span className="h-px w-7 bg-line sm:w-10" aria-hidden="true" />
            <span className="text-fog/90">More projects</span>
          </div>
          <span className="hidden text-right font-mono text-[10px] uppercase tracking-[0.2em] text-soft md:block">
            Open source · GitHub
          </span>
        </Reveal>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              number={index + 2}
              delay={index * 70}
            />
          ))}
          <GitHubCard number={projects.length + 2} delay={projects.length * 70} />
        </div>
      </div>
    </section>
  )
}
