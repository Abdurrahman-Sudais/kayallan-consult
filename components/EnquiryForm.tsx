'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { site, whatsappWith } from '@/lib/site'

type Status = 'idle' | 'sending' | 'sent' | 'fallback' | 'error'

export default function EnquiryForm({ defaultInterest = 'Childcare' }: { defaultInterest?: string }) {
  const [status, setStatus] = useState<Status>('idle')
  const [summary, setSummary] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    if (data.company) return // honeypot
    const topic = data.interest === 'Something else' ? '' : ` about ${data.interest.toLowerCase()}`
    const text = [
      `Hi Kay, this is ${data.name}. I'm getting in touch${topic}.`,
      data.message,
      `You can reach me on ${[data.phone, data.email].filter(Boolean).join(' or ')}.`,
    ].join('\n\n')
    setSummary(text)
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.status === 503) return setStatus('fallback')
      if (!res.ok) throw new Error()
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent')
    return (
      <div className="rounded-[28px] bg-white p-10 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage text-white">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="display mt-6 text-3xl">Thank you.</h3>
        <p className="mt-3 text-ink-muted">We&apos;ve received your message and will be in touch shortly.</p>
      </div>
    )

  if (status === 'fallback' || status === 'error')
    return (
      <div className="rounded-[28px] bg-white p-10">
        <h3 className="display text-3xl">Almost there.</h3>
        <p className="mt-3 text-ink-muted">
          {status === 'error' ? 'Something went wrong sending your message. ' : ''}
          Send it straight to us instead. It only takes a tap.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={whatsappWith(summary)} target="_blank" rel="noreferrer" className="btn bg-sage text-white hover:bg-sage-deep">
            Send on WhatsApp
          </a>
          <a href={`mailto:${site.email}?subject=${encodeURIComponent('Enquiry from the website')}&body=${encodeURIComponent(summary)}`} className="btn-ghost">
            Send by email
          </a>
        </div>
      </div>
    )

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="sm:col-span-1">
        <span className="sr-only">Your name</span>
        <input required name="name" placeholder="Your name" className="field" autoComplete="name" />
      </label>
      <label>
        <span className="sr-only">Email</span>
        <input required type="email" name="email" placeholder="Email address" className="field" autoComplete="email" />
      </label>
      <label>
        <span className="sr-only">Phone</span>
        <input type="tel" name="phone" placeholder="Phone (optional)" className="field" autoComplete="tel" />
      </label>
      <label>
        <span className="sr-only">I&apos;m interested in</span>
        <select name="interest" defaultValue={defaultInterest} className="field appearance-none">
          <option>Childcare</option>
          <option>Consultancy</option>
          <option>Both</option>
          <option>Something else</option>
        </select>
      </label>
      <label className="sm:col-span-2">
        <span className="sr-only">Message</span>
        <textarea required name="message" rows={5} placeholder="Tell us a little about what you need…" className="field resize-none" />
      </label>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-ink-muted">We&apos;ll get back to you as soon as we can.</p>
        <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:opacity-60">
          {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Send enquiry
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}
