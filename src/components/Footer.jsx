import { profile } from '../data/portfolio.js'
import { Icon } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line/80 bg-[#090909]">
      <div className="container-x flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <a href="#home" className="group flex items-center gap-3 self-start rounded-full">
          <span className="relative grid h-9 w-9 place-items-center rounded-full border border-fog/15 bg-surface font-display text-[12px] font-semibold tracking-[-0.02em] text-fog transition-colors duration-300 group-hover:border-electric/50">
            {profile.initials}
            <span className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-electric" />
          </span>
          <span className="font-display text-[15px] font-medium tracking-[-0.015em] text-fog">
            {profile.name}
          </span>
          <span className="sr-only">— back to top</span>
        </a>

        <p className="font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.18em] text-dim">
          © 2026 {profile.name} · Built with React &amp; Tailwind CSS
        </p>

        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-mute transition-colors duration-300 hover:text-fog lg:self-auto"
        >
          Back to top
          <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-all duration-300 group-hover:border-fog group-hover:bg-fog group-hover:text-ink">
            <Icon name="arrowUp" className="h-3.5 w-3.5" />
          </span>
        </a>
      </div>
    </footer>
  )
}
