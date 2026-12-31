import { hero, profile } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'

export default function Hero() {
  const [firstName, ...rest] = profile.name.split(' ')
  const lastName = rest.join(' ')

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="hero-compact relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-6 pt-24 sm:pb-8 sm:pt-28 lg:pt-32"
    >
      {/* Atmosphere */}
      <div className="grid-overlay absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-glow absolute -right-[20%] top-0 -z-10 h-[85%] w-[80%]" aria-hidden="true" />
      <div
        className="absolute left-0 top-0 -z-10 h-72 w-72 rounded-full bg-fog/[0.035] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x flex flex-1 flex-col">
        {/* Top editorial meta row */}
        <div
          className="hero-rise flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.24em] text-soft sm:text-[10px]"
          style={{ '--delay': '0ms' }}
        >
          <span>{hero.metaLeft}</span>
          <span className="hidden h-px flex-1 bg-line/80 sm:block" aria-hidden="true" />
          <span>{hero.metaRight}</span>
        </div>

        {/* Main hero grid */}
        <div className="hero-main grid flex-1 items-center gap-10 py-9 sm:gap-12 sm:py-12 lg:grid-cols-12 lg:gap-6 lg:py-10">
          {/* Copy */}
          <div className="lg:col-span-7 xl:col-span-7">
            <div
              className="hero-rise flex flex-wrap items-center gap-x-4 gap-y-3"
              style={{ '--delay': '70ms' }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-fog/85 sm:text-[10px]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-electric sm:text-[11px]">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="hero-name mt-6 font-display text-[clamp(3.3rem,13.2vw,5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-fog sm:mt-7 sm:text-[clamp(4.4rem,10vw,6rem)] lg:text-[clamp(4.5rem,6.9vw,6.7rem)]">
              <span className="hero-rise block" style={{ '--delay': '130ms' }}>
                {firstName}
              </span>
              <span className="hero-rise block" style={{ '--delay': '210ms' }}>
                <span className="name-gradient">{lastName}</span>
                <span className="text-electric">.</span>
              </span>
            </h1>

            <p
              className="hero-headline hero-rise mt-7 max-w-[36rem] font-display text-[1.3rem] font-normal leading-[1.28] tracking-[-0.02em] text-fog sm:mt-8 sm:text-[1.55rem] lg:text-[1.72rem]"
              style={{ '--delay': '300ms' }}
            >
              I turn complex data into{' '}
              <span className="text-silver-gradient">intelligent systems</span> — with rigor,
              craft, and clean code.
            </p>

            <p
              className="hero-rise mt-4 max-w-[33rem] text-[15px] leading-relaxed text-mute sm:text-base"
              style={{ '--delay': '360ms' }}
            >
              {hero.support}
            </p>

            <div
              className="hero-cta hero-rise mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
              style={{ '--delay': '430ms' }}
            >
              <a href="#work" className="btn-light group">
                View Work
                <Icon
                  name="arrowDown"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
              <a href="#contact" className="btn-ghost group">
                Contact
                <Icon
                  name="arrowUpRight"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="lg:col-span-5 xl:col-span-5">
            <div
              className="hero-portrait hero-rise relative mx-auto w-full max-w-[330px] sm:max-w-[390px] lg:max-w-[420px] xl:max-w-[440px]"
              style={{ '--delay': '260ms' }}
            >
              {/* Halo + orbit rings behind the portrait */}
              <div className="portrait-halo absolute -inset-x-12 -inset-y-10 -z-10" aria-hidden="true" />
              <div
                className="pointer-events-none absolute left-1/2 top-[43%] -z-10 h-[114%] w-[114%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fog/[0.06]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute left-1/2 top-[43%] -z-10 h-[136%] w-[136%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-fog/[0.045]"
                aria-hidden="true"
              />

              <figure className="portrait-frame relative aspect-[4/5] w-full">
                <img
                  src={`${import.meta.env.BASE_URL}images/portrait.webp`}
                  alt={`Portrait of ${profile.name} in a dark suit against a deep charcoal backdrop`}
                  width="1320"
                  height="1650"
                  fetchPriority="high"
                  decoding="async"
                  className="portrait-img h-full w-full object-cover object-center"
                />
                <div className="portrait-vignette absolute inset-0" aria-hidden="true" />
              </figure>

              {/* Corner ticks */}
              <span className="pointer-events-none absolute -left-3 -top-3 h-6 w-6 border-l border-t border-fog/25 sm:-left-5 sm:-top-5" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-3 -right-3 h-6 w-6 border-b border-r border-fog/25 sm:-bottom-5 sm:-right-5" aria-hidden="true" />

              {/* Floating focus card */}
              <div className="absolute bottom-[9%] left-1.5 rounded-2xl border border-white/10 bg-[#0E0F12]/80 px-4 py-3 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.95)] backdrop-blur-md sm:-left-4 sm:bottom-[11%] lg:-left-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-electric/25 bg-electric/10 text-electric">
                    <Icon name="spark" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.22em] text-soft">
                      Currently
                    </p>
                    <p className="mt-0.5 whitespace-nowrap font-display text-[12.5px] font-medium tracking-[-0.005em] text-fog sm:text-[13px]">
                      Building intelligent systems
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating availability chip */}
              <div className="absolute -right-2 top-[6%] hidden rounded-full border border-white/10 bg-[#0E0F12]/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-fog/90 backdrop-blur-md sm:block">
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-electric align-middle" />
                AI · Data · Code
              </div>

              {/* Vertical editorial mark (wide screens) */}
              <span
                className="absolute -right-9 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[9px] uppercase tracking-[0.36em] text-dim xl:block"
                aria-hidden="true"
              >
                [ 2026 — Portfolio ]
              </span>
            </div>
          </div>
        </div>

        {/* Credibility strip */}
        <div
          className="hero-rise grid border-t border-line/80 sm:grid-cols-3"
          style={{ '--delay': '520ms' }}
        >
          {hero.facts.map((fact, index) => (
            <div
              key={fact.label}
              className={`flex flex-col gap-1.5 py-4 sm:px-6 sm:py-5 ${
                index === 0 ? 'sm:pl-0' : ''
              } ${index === hero.facts.length - 1 ? 'sm:pr-0' : ''} ${
                index !== hero.facts.length - 1
                  ? 'border-b border-line/70 sm:border-b-0 sm:border-r sm:border-line/70'
                  : ''
              }`}
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-dim">
                {fact.label}
              </span>
              <span className="font-display text-[14px] font-medium leading-snug tracking-[-0.005em] text-fog/90 sm:text-[15px]">
                {fact.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
