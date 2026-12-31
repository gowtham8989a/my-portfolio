import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'

const sectionIds = ['home', ...navLinks.map((link) => link.id)]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  /* Scroll progress + condensed header state */
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(y > 24)
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  /* Highlight the nav item for the section crossing the viewport's centre band */
  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!('IntersectionObserver' in window) || sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  /* Mobile menu: scroll lock, Escape to close, auto-close at desktop width */
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const media = window.matchMedia('(min-width: 1024px)')
    const closeIfDesktop = () => {
      if (media.matches) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    media.addEventListener('change', closeIfDesktop)
    closeIfDesktop()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      media.removeEventListener('change', closeIfDesktop)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'border-b border-line/80 bg-ink/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* Reading progress hairline */}
        <div className="absolute inset-x-0 top-0 h-px overflow-hidden" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-electric/50 via-fog to-electric transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <nav
          aria-label="Primary"
          className="container-x flex h-16 items-center justify-between gap-4 lg:h-[76px]"
        >
          <a
            href="#home"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-2.5 rounded-full sm:gap-3"
          >
            <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-fog/15 bg-surface font-display text-[12px] font-semibold tracking-[-0.02em] text-fog transition-colors duration-300 group-hover:border-electric/50">
              {profile.initials}
              <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-electric" />
            </span>
            <span className="whitespace-nowrap font-display text-sm font-medium tracking-[-0.015em] text-fog sm:text-[15px]">
              Gowtham Alagarsamy
            </span>
            <span className="sr-only">— back to top</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`group relative rounded-full px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] transition-colors duration-300 xl:px-5 ${
                    isActive ? 'text-fog' : 'text-mute hover:text-fog'
                  }`}
                >
                  <span
                    className={`mr-1.5 text-[9px] transition-colors duration-300 ${
                      isActive ? 'text-electric' : 'text-dim group-hover:text-electric/80'
                    }`}
                  >
                    {link.index}
                  </span>
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-1/2 h-px -translate-x-1/2 bg-electric transition-all duration-300 ${
                      isActive ? 'w-5 opacity-100' : 'w-0 opacity-0 group-hover:w-3 group-hover:opacity-60'
                    }`}
                  />
                </a>
              )
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-5 lg:flex">
            <a
              href="#contact"
              className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-mute transition-colors duration-300 hover:text-fog xl:inline-flex"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </a>
            <a href="#contact" className="btn-light btn-sm group">
              Let&rsquo;s talk
              <Icon
                name="arrowUpRight"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 text-fog transition-colors duration-300 hover:border-fog/30"
            >
              <Icon name={open ? 'close' : 'menu'} className="h-[18px] w-[18px]" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-x-0 bottom-0 top-16 z-40 transition-all duration-300 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <div
          className="absolute inset-0 bg-ink/95 backdrop-blur-2xl"
          onClick={closeMenu}
          aria-hidden="true"
        />
        <div
          className={`relative flex h-full flex-col overflow-y-auto px-5 pb-8 pt-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 ${
            open ? 'translate-y-0' : '-translate-y-3'
          }`}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className="group flex items-center justify-between gap-4 border-b border-line/70 py-5"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-[10px] tracking-[0.2em] ${
                        isActive ? 'text-electric' : 'text-dim'
                      }`}
                    >
                      {link.index}
                    </span>
                    <span
                      className={`font-display text-[1.9rem] font-medium leading-none tracking-[-0.035em] transition-colors duration-300 group-hover:text-electric ${
                        isActive ? 'text-fog' : 'text-fog/80'
                      }`}
                    >
                      {link.label}
                    </span>
                  </span>
                  <Icon
                    name="arrowUpRight"
                    className="h-4 w-4 text-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric"
                  />
                </a>
              )
            })}
          </nav>

          <div className="mt-auto space-y-5 border-t border-line/70 pt-6">
            <p className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {profile.availability}
            </p>
            <a
              href={`mailto:${profile.email}`}
              onClick={closeMenu}
              className="block break-all font-display text-lg font-medium text-fog transition-colors hover:text-electric"
            >
              {profile.email}
            </a>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pb-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer noopener"
                onClick={closeMenu}
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mute transition-colors hover:text-fog"
              >
                <Icon name="github" className="h-3.5 w-3.5" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                onClick={closeMenu}
                className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-mute transition-colors hover:text-fog"
              >
                <Icon name="linkedin" className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
