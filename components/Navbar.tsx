'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Logo, Mark } from './Logo'
import { nav, site } from '@/lib/site'
import { ease } from './motion/Reveal'
import { getLenis } from './motion/SmoothScroll'

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const lenis = getLenis()
    if (open) {
      lenis?.stop()
      document.body.style.overflow = 'hidden'
    } else {
      lenis?.start()
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-all duration-500 ${
            scrolled && !open ? 'border-b border-line/70 bg-paper/95 backdrop-blur-xl' : 'border-b border-transparent'
          }`}
        >
          <nav className="container-site flex h-20 items-center justify-between" aria-label="Main">
            <Link href="/" aria-label={`${site.name} home`} className="relative z-10">
              <Logo reversed={open} />
            </Link>

            <ul className="hidden items-center gap-9 lg:flex">
              {nav.map((item) => {
                const active = pathname.startsWith(item.href)
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="group relative flex items-center gap-2 text-[15px] font-semibold text-ink">
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-sun transition-transform duration-300 ${
                          active ? 'scale-100' : 'scale-0 group-hover:scale-100'
                        }`}
                      />
                      <span className="link-underline">{item.label}</span>
                    </Link>
                  </li>
                )
              })}
              <li>
                <Link href="/contact" className="btn-primary !px-6 !py-3 text-[14px]">
                  Get in touch <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-6 rounded transition-all duration-500 ${
                    open ? 'translate-y-[5px] rotate-45 bg-white' : 'bg-ink'
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] rounded transition-all duration-500 ${
                    open ? 'w-6 -translate-y-[5px] -rotate-45 bg-white' : 'w-4 bg-ink'
                  }`}
                />
              </span>
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-hidden bg-ink lg:hidden"
            initial={{ clipPath: 'circle(0% at 92% 40px)' }}
            animate={{ clipPath: 'circle(150% at 92% 40px)' }}
            exit={{ clipPath: 'circle(0% at 92% 40px)' }}
            transition={{ duration: 0.75, ease }}
          >
            <Mark tone="reversed" className="pointer-events-none absolute -bottom-16 -right-20 h-[380px] w-auto opacity-[0.06]" />
            <div className="container-site flex h-full flex-col justify-between pb-10 pt-32">
              <ul className="space-y-2">
                {[{ href: '/', label: 'Home' }, ...nav, { href: '/contact', label: 'Contact' }].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.7, ease }}
                  >
                    <Link href={item.href} className="display flex items-baseline gap-4 text-[44px] leading-[1.15] text-white">
                      <span className="w-6 font-sans text-xs font-bold tracking-widest text-sun">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="space-y-1 text-[15px] text-white/70"
              >
                <a href={site.phoneHref} className="block text-white">
                  {site.phone}
                </a>
                <a href={site.landlineHref} className="block text-white">
                  {site.landline}
                </a>
                <a href={`mailto:${site.email}`} className="block">
                  {site.email}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
