/** Small glyphs drawn from the mark's three shapes, used as icons and bullets. */
type Kind = 'pillar' | 'sun' | 'leaf'

export function Glyph({ kind, className = '', color }: { kind: Kind; className?: string; color?: string }) {
  if (kind === 'pillar')
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <rect x="8" y="2" width="8" height="20" rx="4" fill={color ?? '#14213D'} />
      </svg>
    )
  if (kind === 'sun')
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden>
        <circle cx="12" cy="12" r="9" fill={color ?? '#F5A623'} />
      </svg>
    )
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M3 21 V3 A18 18 0 0 1 21 21 Z" fill={color ?? '#4E9A5B'} />
    </svg>
  )
}

export const glyphCycle: Kind[] = ['pillar', 'sun', 'leaf']

/** Separator for marquees: the three shapes in a row. */
export function Trio({ className = 'h-4' }: { className?: string }) {
  return (
    <span className="inline-flex items-center gap-1" aria-hidden>
      <Glyph kind="pillar" className={className} color="currentColor" />
      <Glyph kind="sun" className={className} />
      <Glyph kind="leaf" className={className} />
    </span>
  )
}
