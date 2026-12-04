'use client'

import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ease } from '../motion/Reveal'

/**
 * The brand mark at hero scale. Its three shapes become frames:
 * the pillar and the leaf hold photographs, the sun stays a sun.
 * Positions are the exact Figma geometry expressed in percentages
 * of the mark's 156 × 160 bounding box.
 */
export default function HeroK() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sunY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const pillarImgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const leafImgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  const d = reduce ? 0 : 1

  return (
    <div ref={ref} className="relative mx-auto aspect-[156/160] w-full max-w-[560px]">
      {/* Pillar */}
      <div className="absolute left-0 top-0 h-full w-[28.2%] overflow-hidden rounded-full bg-ink">
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { y: '101%' }}
          animate={{ y: '0%' }}
          transition={{ duration: 1.2 * d, ease, delay: 0.25 * d }}
        >
          <motion.div className="absolute inset-[-8%_0]" style={{ y: pillarImgY }}>
            <Image src="/images/hero-pillar.jpg" alt="A joyful child with paint on her face" fill priority sizes="(min-width: 1024px) 160px, 28vw" className="object-cover" />
          </motion.div>
        </motion.div>
      </div>

      {/* Leaf */}
      <motion.div
        className="absolute bottom-0 left-[35.9%] h-[62.5%] w-[64.1%] overflow-hidden rounded-tr-full bg-sage"
        initial={reduce ? false : { clipPath: 'circle(0% at 0% 100%)' }}
        animate={{ clipPath: 'circle(142% at 0% 100%)' }}
        transition={{ duration: 1.4 * d, ease, delay: 0.55 * d }}
      >
        <motion.div className="absolute inset-[-6%_0]" style={{ y: leafImgY }}>
          <Image src="/images/hero-leaf.jpg" alt="Three young friends laughing together" fill priority sizes="(min-width: 1024px) 360px, 64vw" className="object-cover object-[50%_35%]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-tr from-sage/25 via-transparent to-transparent mix-blend-multiply" />
      </motion.div>

      {/* Sun */}
      <motion.div className="absolute right-0 top-0 h-[40.5%] w-[41.5%]" style={{ y: sunY }}>
        <motion.div
          className="h-full w-full rounded-full bg-sun"
          initial={reduce ? false : { scale: 0 }}
          animate={reduce ? { scale: 1 } : { scale: 1, y: [0, -10, 0] }}
          transition={{
            scale: { type: 'spring', stiffness: 120, damping: 14, delay: 1.1 * d },
            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.2 },
          }}
        />
      </motion.div>
    </div>
  )
}
