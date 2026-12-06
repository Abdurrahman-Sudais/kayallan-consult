import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import PageHero from '@/components/PageHero'
import SplitHeading from '@/components/motion/SplitHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import { Glyph, glyphCycle } from '@/components/Shapes'
import EnquiryForm from '@/components/EnquiryForm'
import { childcareProgrammes, everyDay } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Childcare',
  description: 'Ofsted-registered childcare for ages 0–16 in South London: Early Years, After School Care and Holiday Club. Book a visit today.',
}

const masks = ['rounded-tr-[999px]', 'rounded-full', 'rounded-[999px_999px_32px_32px]']

export default function ChildcarePage() {
  return (
    <>
      <PageHero
        kicker="Childcare"
       
        title={['A second home,\nfull of ', { text: 'discovery.', accent: true }]}
        intro="Warm, safe and engaging care for children from birth to 16, where they learn, play and grow, with nutritious meals, caring staff and a setting built around them."
      />

      <section className="container-site space-y-24 pb-28 sm:space-y-36 sm:pb-36">
        {childcareProgrammes.map((p, i) => (
          <article key={p.slug} id={p.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-12">
            <Reveal className={`lg:col-span-6 ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className={`relative aspect-[4/3.4] overflow-hidden ${masks[i % 3]} bg-sage-soft`}>
                <Image src={p.image} alt={p.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
            <div className={`lg:col-span-5 ${i % 2 ? 'lg:col-start-1' : 'lg:col-start-8'}`}>
              <Reveal>
                <p className="flex items-center gap-3 text-[12px] font-extrabold uppercase tracking-[0.2em] text-sage-deep">
                  <span className="font-display text-[15px] italic normal-case tracking-normal text-ink-muted">0{i + 1}</span>
                  {p.age}
                </p>
              </Reveal>
              <SplitHeading className="display mt-4 text-[44px] leading-[1] sm:text-[60px]" parts={[p.title]} />
              <Reveal delay={0.1}>
                <p className="mt-6 text-[18px] leading-relaxed text-ink-muted">{p.summary}</p>
                <ul className="mt-8 space-y-3">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-[16px] font-semibold">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sage text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link href="#enquire" className="mt-10 inline-flex items-center gap-2 font-bold">
                  <span className="link-underline">Ask about a place</span> <ArrowRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-sage text-white">
        <div className="container-site py-28 sm:py-36">
          <p className="kicker !text-white/80 before:!bg-sun">Every day includes</p>
          <SplitHeading className="display mt-6 max-w-3xl text-[40px] leading-[1.02] !text-white sm:text-[60px]" parts={['The essentials, ', { text: 'always.', accent: true }]} />
          <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {everyDay.map((e, i) => (
              <StaggerItem key={e.title} className="rounded-[28px] bg-white/10 p-8 backdrop-blur">
                <Glyph kind={glyphCycle[i % 3]} className="h-8 w-8" color={i % 3 === 0 ? '#FFFFFF' : undefined} />
                <h3 className="mt-10 font-display text-[24px] font-semibold tracking-[-0.02em]">{e.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/80">{e.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="enquire" className="container-site scroll-mt-24 py-28 sm:py-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker">Places</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[56px]" parts={['Come and ', { text: 'see us.', accent: true }]} />
            <Reveal>
              <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-ink-muted">
                The best way to know if we&apos;re right for your family is to visit. Tell us a little about your child and we&apos;ll be in touch.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm defaultInterest="Childcare" />
          </div>
        </div>
      </section>
    </>
  )
}
