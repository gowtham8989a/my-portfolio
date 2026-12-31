import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'
import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'

const socials = [
  {
    icon: 'mail',
    kicker: 'Write to me',
    label: 'Email',
    handle: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: 'github',
    kicker: 'Code & experiments',
    label: 'GitHub',
    handle: profile.githubHandle,
    href: profile.github,
    external: true,
  },
  {
    icon: 'linkedin',
    kicker: 'Let’s connect',
    label: 'LinkedIn',
    handle: profile.linkedinHandle,
    href: profile.linkedin,
    external: true,
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const resetTimer = useRef(null)

  useEffect(() => {
    return () => window.clearTimeout(resetTimer.current)
  }, [])

  async function copyEmail() {
    window.clearTimeout(resetTimer.current)
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      resetTimer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard blocked — fall back to opening the user's mail client.
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-line/70"
      aria-label="Contact"
    >
      <div className="contact-glow absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 -z-10 h-80 w-[80%] -translate-x-1/2 rounded-full bg-electric/[0.06] blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-x section-pad">
        <SectionHeading
          index="05"
          label="Contact"
          note="Open to opportunities & collaboration"
        />

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* Big invitation */}
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-electric">
              [ HAVE AN IDEA? ]
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.7rem,12vw,4.2rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-fog sm:text-[clamp(3.4rem,7vw,4.8rem)] lg:text-[clamp(3.8rem,5.4vw,5rem)]">
              Let&rsquo;s build
              <br />
              something <span className="text-silver-gradient">intelligent.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-mute sm:text-[17px]">
              Have a role, a project, or a product idea in mind? My inbox is open — I would love to
              hear about it.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9">
              <a href={`mailto:${profile.email}`} className="btn-light btn-lg group">
                Say hello
                <Icon
                  name="arrowUpRight"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="btn-ghost btn-lg group"
                aria-live="polite"
              >
                <Icon
                  name={copied ? 'check' : 'copy'}
                  className={`h-4 w-4 transition-colors duration-300 ${
                    copied ? 'text-emerald-400' : 'text-mute group-hover:text-fog'
                  }`}
                />
                {copied ? 'Email copied' : 'Copy email'}
              </button>
            </div>

            <p className="mt-4 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.06em] text-dim">
              <span className="h-1 w-1 rounded-full bg-electric" aria-hidden="true" />
              {profile.email}
            </p>
          </Reveal>

          {/* Direct links */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-3.5">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer noopener' : undefined}
                  className="contact-link group flex flex-1 items-center justify-between gap-4 rounded-2xl border border-line bg-surface/70 px-5 py-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-fog/25 hover:bg-[#141518] sm:px-6"
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-ink text-fog/85 transition-colors duration-300 group-hover:border-electric/40 group-hover:text-electric">
                      <Icon name={social.icon} className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.22em] text-dim">
                        {social.kicker}
                      </span>
                      <span className="mt-1 block font-display text-[1.05rem] font-medium tracking-[-0.01em] text-fog sm:text-[1.15rem]">
                        {social.label}
                      </span>
                    </span>
                  </span>
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="hidden truncate font-mono text-[10px] text-dim sm:block sm:max-w-[190px]">
                      {social.handle}
                    </span>
                    <Icon
                      name="arrowUpRight"
                      className="h-4 w-4 shrink-0 text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fog"
                    />
                  </span>
                </a>
              ))}

              <div className="flex items-center gap-3 rounded-2xl border border-dashed border-line px-5 py-[1.15rem] font-mono text-[9.5px] uppercase tracking-[0.2em] text-soft sm:px-6">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availability}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
