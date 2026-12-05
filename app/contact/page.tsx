import type { Metadata } from 'next'
import { ArrowUpRight, Mail, MapPin, Phone, PhoneCall } from 'lucide-react'
import Instagram from '@/components/InstagramIcon'
import PageHero from '@/components/PageHero'
import EnquiryForm from '@/components/EnquiryForm'
import { Reveal } from '@/components/motion/Reveal'
import { site, waMessages, whatsappWith } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${site.name}: WhatsApp ${site.phone}, landline ${site.landline}, ${site.address.line1}, ${site.address.line2}, London ${site.address.postcode}.`,
}

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: 'Mobile & WhatsApp', value: site.phone, href: site.phoneHref },
    { icon: PhoneCall, label: 'Landline', value: site.landline, href: site.landlineHref },
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Instagram, label: 'Instagram', value: site.instagram, href: site.instagramHref },
    {
      icon: MapPin,
      label: 'Address',
      value: `${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postcode}`,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
    },
  ]
  return (
    <>
      <PageHero kicker="Contact" title={['Book a place or ', { text: 'enquire today.', accent: true }]} intro="Whether it's a visit, a question about places or a consultancy project, we'd love to hear from you." />

      <section className="container-site grid gap-12 pb-24 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-5">
          <Reveal>
            <a href={whatsappWith(waMessages.general)} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-[28px] bg-sage p-7 text-white">
              <span>
                <span className="block text-[12px] font-extrabold uppercase tracking-[0.2em] text-white/80">Fastest reply</span>
                <span className="display mt-2 block text-[30px] !text-white">Chat on WhatsApp</span>
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </Reveal>
          {rows.map((r, i) => (
            <Reveal key={r.label} delay={0.05 * (i + 1)}>
              <a href={r.href} target={r.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex items-start gap-5 rounded-[24px] border border-line bg-white p-6 transition-colors hover:border-ink">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sun-soft text-ink">
                  <r.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[12px] font-extrabold uppercase tracking-[0.2em] text-ink-muted">{r.label}</span>
                  <span className="mt-1 block break-words text-[17px] font-semibold">{r.value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <div className="rounded-[36px] bg-paper-deep p-6 sm:p-10">
            <h2 className="display mb-8 text-[32px]">Send us a message</h2>
            <EnquiryForm />
          </div>
        </Reveal>
      </section>

      <section className="container-site pb-28 sm:pb-36">
        <Reveal>
          <div className="relative overflow-hidden rounded-[36px] border border-line">
            <iframe
              title="Map showing Kayallan's location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-[420px] w-full grayscale-[60%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </section>
    </>
  )
}
