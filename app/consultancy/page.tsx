import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/PageHero'
import SplitHeading from '@/components/motion/SplitHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import EnquiryForm from '@/components/EnquiryForm'
import ServiceList from '@/components/ServiceList'
import { consultancyServices } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Consultancy',
  description:
    'Practical consultancy for childcare settings, schools, small businesses and families: business advice, policy & compliance, training and strategic planning.',
}

const steps = [
  { n: '01', title: 'Listen', text: 'We start with a conversation: your goals, your setting, what’s getting in the way.' },
  { n: '02', title: 'Diagnose', text: 'We look closely at how things work today and find what matters most.' },
  { n: '03', title: 'Plan', text: 'Clear priorities, practical actions and realistic timelines, written down.' },
  { n: '04', title: 'Support', text: 'We stay alongside you while it happens, adjusting as you go.' },
]

const audiences = ['Nurseries & childminders', 'Schools', 'Small businesses', 'New ventures', 'Parents & carers']

export default function ConsultancyPage() {
  return (
    <>
      <PageHero
        kicker="Consultancy"
       
        title={['Advice that moves\nyou ', { text: 'forward.', accent: true }]}
        intro="Practical, experienced guidance and tailored solutions for a stronger tomorrow, for childcare settings, schools, small businesses and families."
      >
        <Reveal delay={0.55}>
          <ul className="mt-10 flex flex-wrap gap-2">
            {audiences.map((a) => (
              <li key={a} className="rounded-full border border-line bg-white px-4 py-2 text-[14px] font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </PageHero>

      <section className="container-site pb-28 sm:pb-36">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ['/images/consult-1.jpg', 'A consultant talking through plans with a client'],
            ['/images/consult-2.jpg', 'A planning workshop at a whiteboard'],
            ['/images/consult-3.jpg', 'Notes and plans on a meeting table'],
          ].map(([src, alt], i) => (
            <Reveal key={src} delay={i * 0.1}>
              <div className={`relative aspect-[3/4] overflow-hidden bg-ink ${['rounded-full', 'rounded-tr-[999px]', 'rounded-[40px]'][i]}`}>
                <Image src={src} alt={alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-28 text-white sm:py-36">
        <div className="container-site">
          <p className="kicker !text-white/70">Services</p>
          <SplitHeading className="display mt-6 text-[40px] leading-[1.02] !text-white sm:text-[60px]" parts={['How we can ', { text: 'help.', accent: true }]} />
          <ServiceList items={consultancyServices} />
        </div>
      </section>

      <section className="container-site py-28 sm:py-36">
        <p className="kicker">Our approach</p>
        <SplitHeading className="display mt-6 max-w-3xl text-[40px] leading-[1.02] sm:text-[60px]" parts={['Expert advice. ', { text: 'Real solutions.', accent: true }]} />
        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <StaggerItem key={s.n} className="group relative overflow-hidden rounded-[28px] border border-line bg-white p-8">
              <span className="font-display text-[64px] font-semibold leading-none tracking-[-0.04em] text-ink/10 transition-colors duration-500 group-hover:text-sun">
                {s.n}
              </span>
              <h3 className="mt-8 font-display text-[26px] font-semibold tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{s.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-site pb-28 sm:pb-36">
        <div className="grid gap-12 rounded-[40px] bg-paper-deep p-8 sm:p-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker">Start a conversation</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[56px]" parts={['Tell us what ', { text: 'you need.', accent: true }]} />
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-ink-muted">A short message is enough. We&apos;ll come back with next steps.</p>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm defaultInterest="Consultancy" />
          </div>
        </div>
      </section>
    </>
  )
}
