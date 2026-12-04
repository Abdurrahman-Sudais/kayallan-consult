import Link from 'next/link'
import { Mark } from '@/components/Logo'

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[80vh] flex-col items-start justify-center pt-28">
      <Mark className="h-16 w-auto" />
      <h1 className="display mt-10 text-[56px] leading-none sm:text-[88px]">
        This page has <span className="accent">wandered off.</span>
      </h1>
      <p className="mt-6 max-w-md text-[18px] text-ink-muted">Let&apos;s get you somewhere familiar.</p>
      <Link href="/" className="btn-primary mt-10">
        Back to home
      </Link>
    </section>
  )
}
