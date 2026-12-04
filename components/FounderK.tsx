'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { ease } from './motion/Reveal'

/**
 * Founder portrait laid out on the exact geometry of the Kayallan mark
 * (156 × 160 box, same percentages as the hero): slim ink pillar, amber sun,
 * and the leaf, the largest shape, holding the photo.
 */
export default function FounderK({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const reduce = useReducedMotion()
  const view = { once: true, margin: '0px 0px -15% 0px' } as const

  return (
    <div className={`relative aspect-[156/160] w-full ${className}`}>
      <motion.div
        className="absolute left-0 top-0 h-full w-[28.2%] origin-bottom rounded-full bg-ink"
        initial={reduce ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={view}
        transition={{ duration: 1.1, ease }}
      />
      <motion.div
        className="absolute bottom-0 left-[35.9%] h-[62.5%] w-[64.1%] overflow-hidden rounded-tr-full bg-sage"
        initial={reduce ? false : { clipPath: 'circle(0% at 0% 100%)' }}
        whileInView={{ clipPath: 'circle(142% at 0% 100%)' }}
        viewport={view}
        transition={{ duration: 1.3, ease, delay: 0.2 }}
      >
        <Image src={src} alt={alt} fill sizes="(min-width:1024px) 300px, 60vw" className="object-cover" />
      </motion.div>
      <motion.div
        className="absolute right-0 top-0 h-[40.5%] w-[41.5%] rounded-full bg-sun"
        initial={reduce ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={view}
        transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.6 }}
      />
    </div>
  )
}
