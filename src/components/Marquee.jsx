import { Icon } from './Icons.jsx'

const items = [
  'Machine Learning',
  'Deep Learning',
  'Data Science',
  'Python',
  'React',
  'Tailwind CSS',
  'Full-Stack',
  'REST APIs',
  'Open Source',
]

/**
 * Infinite editorial ticker. The track holds two identical lists and slides
 * exactly -50%, so the loop is seamless. Pauses on hover, still for reduced motion.
 */
export default function Marquee() {
  return (
    <div
      className="marquee relative select-none overflow-hidden border-y border-line bg-[#0C0C0C] py-4"
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-8 px-8 font-mono text-[10px] uppercase tracking-[0.28em] text-mute/80 sm:text-[11px]"
              >
                <span>{item}</span>
                <Icon name="spark" className="h-3 w-3 shrink-0 text-electric/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
