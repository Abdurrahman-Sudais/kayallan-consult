import { site } from '@/lib/site'

type MarkProps = {
  className?: string
  tone?: 'colour' | 'reversed' | 'mono'
  title?: string
}

/**
 * The Kayallan mark: a geometric K built from three shapes.
 * Pillar (structure / consultancy), sun (the child), leaf (growth).
 * Geometry matches the Figma master: one 12-unit gap, sun flush with
 * the pillar top and the leaf's outer edge.
 */
export function Mark({ className = '', tone = 'colour', title }: MarkProps) {
  const pillar = tone === 'reversed' ? '#FFFFFF' : '#14213D'
  const sun = tone === 'mono' ? '#14213D' : '#F5A623'
  const leaf = tone === 'mono' ? '#14213D' : '#4E9A5B'
  return (
    <svg
      viewBox="22 20 156 160"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="22" y="20" width="44" height="160" rx="22" fill={pillar} />
      <circle cx="145.6" cy="52.4" r="32.4" fill={sun} />
      <path d="M78 180 V80 A100 100 0 0 1 178 180 Z" fill={leaf} />
    </svg>
  )
}

export function Logo({ reversed = false, className = '' }: { reversed?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Mark className="h-10 w-auto shrink-0" tone={reversed ? 'reversed' : 'colour'} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[27px] font-semibold tracking-[-0.035em] ${reversed ? 'text-white' : 'text-ink'}`}
        >
          {site.shortName}
        </span>
        <span
          className={`mt-1 text-[7.5px] font-bold uppercase tracking-[0.36em] ${reversed ? 'text-white/80' : 'text-ink/75'}`}
        >
          Consult &amp; Childcare
        </span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  )
}
