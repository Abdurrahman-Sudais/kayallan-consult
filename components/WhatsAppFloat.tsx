'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { waMessages, whatsappWith } from '@/lib/site'

const HOVER = { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const }

export default function WhatsAppFloat() {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.6, type: 'spring', stiffness: 260, damping: 20 }}
    >
      {/* Ground shadow: shrinks and fades as the button floats up, like it's hovering */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -bottom-3 left-1/2 h-2.5 w-12 rounded-full bg-ink/25 blur-[5px]"
        style={{ x: '-50%' }}
        animate={reduce ? undefined : { scaleX: [1, 0.7, 1], opacity: [0.55, 0.25, 0.55] }}
        transition={HOVER}
      />

      <motion.div animate={reduce ? undefined : { y: [0, -9, 0] }} transition={HOVER}>
        {/* Soft pulse ring */}
        {!reduce && (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full bg-sage"
            animate={{ scale: [1, 1.45], opacity: [0.35, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', repeatDelay: 1.2 }}
          />
        )}

        <motion.a
          href={whatsappWith(waMessages.general)}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative flex h-16 min-w-[64px] items-center overflow-hidden rounded-full bg-sage px-[18px] text-white shadow-[0_16px_34px_-12px_rgba(20,33,61,0.6)] sm:h-[72px] sm:min-w-[72px] sm:px-[21px]"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 sm:h-[30px] sm:w-[30px]" fill="currentColor" aria-hidden>
            <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.4 9.4 0 0 1 2.77 6.7c0 5.23-4.25 9.46-9.47 9.46zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2.01.52 3.97 1.52 5.69L.55 23.62l6.04-1.58a11.36 11.36 0 0 0 5.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
          </svg>
          <span className="ml-0 max-w-0 overflow-hidden whitespace-nowrap text-[16px] font-bold opacity-0 transition-all duration-500 ease-out group-hover:ml-3 group-hover:max-w-[160px] group-hover:pr-1 group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-[160px] group-focus-visible:pr-1 group-focus-visible:opacity-100">
            Chat with us
          </span>
        </motion.a>
      </motion.div>
    </motion.div>
  )
}
