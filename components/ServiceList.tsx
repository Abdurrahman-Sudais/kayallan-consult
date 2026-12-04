'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { ease } from './motion/Reveal'

export default function ServiceList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="mt-16 border-t border-white/15">
      {items.map((s, i) => (
        <motion.li
          key={s.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.8, ease, delay: i * 0.05 }}
          className="group border-b border-white/15"
        >
          <Link href="/contact" className="grid items-center gap-4 py-8 sm:grid-cols-12 sm:gap-8">
            <span className="text-[13px] font-bold tracking-widest text-sun sm:col-span-1">0{i + 1}</span>
            <h3 className="font-display text-[28px] font-medium tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-3 sm:col-span-5 sm:text-[38px]">
              {s.title}
            </h3>
            <p className="text-[16px] leading-relaxed text-white/65 sm:col-span-5">{s.text}</p>
            <span className="hidden justify-end sm:col-span-1 sm:flex">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-sun group-hover:bg-sun group-hover:text-ink">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </span>
          </Link>
        </motion.li>
      ))}
    </ul>
  )
}
