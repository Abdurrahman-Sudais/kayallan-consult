import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import HeroK from '@/components/home/HeroK'
import FounderK from '@/components/FounderK'
import SplitHeading from '@/components/motion/SplitHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import ScrollText from '@/components/motion/ScrollText'
import Magnetic from '@/components/motion/Magnetic'
import Marquee from '@/components/Marquee'
import Faq from '@/components/Faq'
import EnquiryForm from '@/components/EnquiryForm'
import { Glyph, glyphCycle } from '@/components/Shapes'
import { childcareProgrammes, consultancyServices, faqs, site, values, waMessages, whatsappWith } from '@/lib/site'

const day = [
  { time: 'Morning', title: 'Arrive & settle', text: 'A warm welcome, a familiar face and time to ease into the day.' },
  { time: 'Mid-morning', title: 'Learning through play', text: 'Stories, numbers, music and make-believe. Learning that feels like fun.' },
  { time: 'Midday', title: 'Lunch together', text: 'Nutritious, home-style food shared around the table.' },
  { time: 'Afternoon', title: 'Rest, then outdoors', text: 'Quiet time for little ones, then fresh air, games and creative play.' },
  { time: 'Home time', title: 'Stories & hand-over', text: 'A calm end to the day, and a proper chat with you about it.' },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="kicker">Ofsted registered · South London</p>
            </Reveal>
            <SplitHeading
              as="h1"
              onMount
              delay={0.15}
              className="display mt-7 text-[52px] leading-[0.98] sm:text-[76px] lg:text-[92px]"
              parts={['Care that helps\nthem ', { text: 'grow.', accent: true }]}
            />
            <Reveal delay={0.5}>
              <p className="mt-8 max-w-[30rem] text-[18px] leading-relaxed text-ink-muted sm:text-[19px]">
                Ofsted-registered childcare for ages 0 to 16 that gives you real peace of mind, and expert consultancy that helps nurseries,
                schools and small businesses grow.
              </p>
            </Reveal>
            <Reveal delay={0.65}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Magnetic>
                  <Link href="/contact" className="btn-primary">
                    Book a visit <ArrowRight className="h-4 w-4" />
                  </Link>
                </Magnetic>
                <Link href="/consultancy" className="btn-ghost">
                  Consultancy services
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.8}>
              <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
                {[
                  ['Ofsted', 'Registered setting'],
                  ['0–16', 'Ages we care for'],
                  ['Meals', 'Included every day'],
                ].map(([k, v]) => (
                  <div key={v}>
                    <dt className="font-display text-[28px] font-semibold tracking-[-0.03em]">{k}</dt>
                    <dd className="mt-1 text-[13px] text-ink-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <HeroK />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-ink py-8 text-white" aria-label="What we offer">
        <Marquee items={['Early Years', 'After School Care', 'Holiday Club', 'Business Consultancy', 'Policy & Compliance', 'Training', 'Strategic Planning']} />
      </section>

      {/* STATEMENT */}
      <section className="container-site py-28 sm:py-40">
        <p className="kicker">Our belief</p>
        <ScrollText
          className="display mt-8 max-w-5xl text-[34px] leading-[1.12] sm:text-[52px] lg:text-[64px]"
          text="We look after children the way we’d want our own looked after, and we help the people who care for them do it brilliantly."
          accentWords={['brilliantly']}
        />
      </section>

      {/* TWO HALVES */}
      <section className="container-site pb-28 sm:pb-36">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="kicker">Two halves, one family</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['What we ', { text: 'do', accent: true }]} />
          </div>
          <Reveal>
            <p className="max-w-md text-[17px] leading-relaxed text-ink-muted">
              Hands-on childcare and expert advice, from one trusted team. Each side makes the other better.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Link href="/childcare" className="group relative flex h-full flex-col overflow-hidden rounded-[36px] bg-sage-soft p-8 sm:p-12">
              <div className="flex items-start justify-between">
                <span className="kicker !text-sage-deep before:!bg-sage">Childcare</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <h3 className="display mt-8 max-w-sm text-[36px] leading-[1.05] sm:text-[44px]">A second home, full of discovery.</h3>
              <ul className="mt-8 space-y-3">
                {childcareProgrammes.map((p) => (
                  <li key={p.slug} className="flex items-center justify-between border-b border-sage/20 pb-3 text-[16px] font-semibold">
                    {p.title} <span className="text-[13px] font-medium text-ink-muted">{p.age}</span>
                  </li>
                ))}
              </ul>
              <div className="relative mt-10 aspect-[5/4] w-[78%] self-end overflow-hidden rounded-tr-full">
                <Image src="/images/early-years.jpg" alt="A toddler playing with a toy camera" fill sizes="(min-width:1024px) 40vw, 80vw" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-105" />
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.12}>
            <Link href="/consultancy" className="group relative flex h-full flex-col overflow-hidden rounded-[36px] bg-ink p-8 text-white sm:p-12">
              <div className="flex items-start justify-between">
                <span className="kicker !text-white/70">Consultancy</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sun text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
              <h3 className="display mt-8 max-w-sm text-[36px] leading-[1.05] !text-white sm:text-[44px]">Advice that moves you forward.</h3>
              <ul className="mt-8 space-y-3">
                {consultancyServices.slice(0, 4).map((s) => (
                  <li key={s.title} className="border-b border-white/15 pb-3 text-[16px] font-semibold">
                    {s.title}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex items-end gap-4 self-end">
                <span className="mb-2 h-20 w-20 rounded-full bg-sun" />
                <div className="relative aspect-[1/2] w-32 overflow-hidden rounded-full sm:w-36">
                  <Image src="/images/consult-3.jpg" alt="Notes and plans on a meeting table" fill sizes="160px" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110" />
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* A DAY WITH US */}
      <section className="bg-white py-28 sm:py-36">
        <div className="container-site grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="kicker">A typical day</p>
              <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Rhythm, routine\nand ', { text: 'room to play.', accent: true }]} />
              <Reveal>
                <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-ink-muted">
                  Children thrive on a day that feels familiar, with plenty of space for surprises.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="relative mt-10 hidden aspect-square w-60 overflow-hidden rounded-full lg:block">
                  <Image src="/images/g-3.jpg" alt="Children reading together" fill sizes="240px" className="object-cover" />
                </div>
              </Reveal>
            </div>
          </div>
          <ol className="relative lg:col-span-7">
            <span className="absolute bottom-6 left-[11px] top-6 w-px bg-line" aria-hidden />
            {day.map((s, i) => (
              <Reveal as="li" key={s.title} className="relative grid grid-cols-[24px_1fr] gap-7 pb-14 last:pb-0">
                <span className="relative mt-2 flex h-6 w-6 items-center justify-center rounded-full bg-white">
                  <Glyph kind={glyphCycle[i % 3]} className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-sun-deep">{s.time}</p>
                  <h3 className="display mt-2 text-[30px] sm:text-[36px]">{s.title}</h3>
                  <p className="mt-2 max-w-md text-[16px] leading-relaxed text-ink-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* VALUES */}
      <section className="container-site py-28 sm:py-36">
        <div className="max-w-3xl">
          <p className="kicker">Why families choose us</p>
          <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Small things, done ', { text: 'properly.', accent: true }]} />
        </div>
        <Stagger className="mt-16 grid gap-px overflow-hidden rounded-[32px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {values.map((v, i) => (
            <StaggerItem key={v.title} className="group bg-paper p-8 transition-colors duration-500 hover:bg-white">
              <Glyph kind={glyphCycle[i % 3]} className="h-9 w-9 transition-transform duration-500 group-hover:-translate-y-1" />
              <h3 className="mt-10 font-display text-[22px] font-semibold tracking-[-0.02em]">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* FOUNDER */}
      <section className="relative overflow-hidden bg-sun-soft/60 py-28 sm:py-36">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <FounderK src="/images/kay-leaf.jpg" alt={`${site.founder}, founder of Kayallan`} className="mx-auto max-w-[420px]" />
          </div>
          <div className="lg:col-span-7">
            <p className="kicker">Meet the founder</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.04] sm:text-[56px]" parts={['Two passions,\n', { text: 'one roof.', accent: true }]} />
            <Reveal>
              <p className="mt-8 max-w-xl text-[18px] leading-relaxed text-ink-muted">
                Kayallan was founded by {site.founder} to bring together two things that belong side by side: caring for
                children, and helping the people and organisations who look after them to grow.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/about" className="mt-10 inline-flex items-center gap-2 text-[16px] font-bold">
                <span className="link-underline">Our story</span> <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site grid gap-14 py-28 sm:py-36 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="kicker">Questions</p>
          <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[56px]" parts={['Good to ', { text: 'know.', accent: true }]} />
        </div>
        <div className="lg:col-span-8">
          <Faq items={faqs} />
        </div>
      </section>

      {/* CONTACT */}
      <section className="container-site pb-28 sm:pb-36">
        <div className="grid gap-12 rounded-[40px] bg-paper-deep p-8 sm:p-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="kicker">Visit us</p>
            <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[56px]" parts={['Come and ', { text: 'say hello.', accent: true }]} />
            <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-ink-muted">
              Book a visit, ask a question or tell us about your setting. We&apos;d love to hear from you.
            </p>
            <div className="mt-10 space-y-4 text-[16px]">
              <p className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-sun-deep" />
                {site.address.line1}, {site.address.line2}, {site.address.city} {site.address.postcode}
              </p>
              <a href={whatsappWith(waMessages.visit)} target="_blank" rel="noreferrer" className="link-underline inline-block font-bold">
                WhatsApp {site.phone}
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
