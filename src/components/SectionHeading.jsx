import Reveal from './Reveal.jsx'

/**
 * Editorial section masthead: bracketed index + label, hairline rule,
 * optional oversized title and supporting note.
 */
export default function SectionHeading({ index, label, note, title, description }) {
  return (
    <Reveal>
      <div className="flex items-center justify-between gap-6 border-b border-line pb-4">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-mute sm:text-[11px]">
          <span className="text-electric">[{index}]</span>
          <span className="h-px w-7 bg-line sm:w-10" aria-hidden="true" />
          <span className="text-fog/90">{label}</span>
        </div>
        {note ? (
          <span className="hidden text-right font-mono text-[10px] uppercase tracking-[0.2em] text-dim md:block">
            {note}
          </span>
        ) : null}
      </div>

      {title || description ? (
        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
          {title ? (
            <h2 className="font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-fog sm:text-[2.6rem] lg:col-span-7 lg:text-[3.2rem]">
              {title}
            </h2>
          ) : null}
          {description ? (
            <p className="max-w-md text-[15px] leading-relaxed text-mute lg:col-span-5 lg:justify-self-end lg:text-base">
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
    </Reveal>
  )
}
