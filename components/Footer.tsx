import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Instagram from '@/components/InstagramIcon'
import { Logo, Mark } from './Logo'
import { nav, site, waMessages, whatsappWith } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Mark tone="reversed" className="pointer-events-none absolute -right-24 -top-10 h-[520px] w-auto opacity-[0.04]" />

      <div className="container-site relative pb-10 pt-24">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="kicker !text-white/60">Let&apos;s talk</p>
            <h2 className="display mt-6 max-w-xl text-[44px] leading-[1.02] !text-white sm:text-[64px]">
              Every child deserves to be <span className="accent !text-sun">known.</span>
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="btn-sun">
                Chat on WhatsApp <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link href="/contact" className="btn border border-white/25 text-white hover:bg-white hover:text-ink">
                Send an enquiry
              </Link>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6">
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.22em] text-white/50">Explore</h3>
              <ul className="mt-5 space-y-3">
                {[{ href: '/', label: 'Home' }, ...nav, { href: '/contact', label: 'Contact' }].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-underline text-[16px] text-white/85 hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.22em] text-white/50">Visit &amp; contact</h3>
              <ul className="mt-5 space-y-4 text-[15px] text-white/85">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                  <span>
                    {site.address.line1}, {site.address.line2}
                    <br />
                    {site.address.city} {site.address.postcode}
                  </span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                  <span className="flex flex-col gap-1">
                    <a href={site.phoneHref} className="link-underline self-start">
                      {site.phone} <span className="text-white/50">(mobile)</span>
                    </a>
                    <a href={site.landlineHref} className="link-underline self-start">
                      {site.landline} <span className="text-white/50">(landline)</span>
                    </a>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                  <a href={`mailto:${site.email}`} className="link-underline break-all">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
                  <a href={site.instagramHref} target="_blank" rel="noreferrer" className="link-underline">
                    {site.instagram}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Logo reversed />
          <p className="text-[13px] text-white/50">
            Ofsted registered · {site.ofsted} · © {new Date().getFullYear()} {site.name}
          </p>
        </div>
        <p className="mt-6 text-[12px] leading-relaxed text-white/40">
          {site.company.name} is a company registered in England &amp; Wales, company no. {site.company.number}. Registered office:{' '}
          {site.address.line1}, {site.address.line2}, {site.address.city} {site.address.postcode}.
        </p>
      </div>
    </footer>
  )
}
