import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import FounderK from '@/components/FounderK'
import SplitHeading from '@/components/motion/SplitHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal'
import ScrollText from '@/components/motion/ScrollText'
import { Glyph, glyphCycle } from '@/components/Shapes'
import { site, values } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: `The story behind ${site.name}, founded by ${site.founder}.`,
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
       
        title={['Consulting today.\n', { text: 'Nurturing tomorrow.', accent: true }]}
        intro={`${site.name} brings professional consultancy and high-quality childcare together, in one trusted place.`}
      />

      <section className="container-site grid items-center gap-16 pb-28 sm:pb-36 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <FounderK src="/images/kay-leaf.jpg" alt={site.founder} className="mx-auto max-w-[460px]" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="kicker">Our founder</p>
          <SplitHeading className="display mt-6 text-[44px] leading-[1.02] sm:text-[60px]" parts={[site.founder]} />
          <Reveal>
            <div className="mt-8 space-y-5 text-[18px] leading-relaxed text-ink-muted">
              <p>
                Kayallan began with a simple idea: the people who care for children, and the organisations around them,
                deserve the same attention as the children themselves.
              </p>
              <p>
                So we do both. Our childcare gives parents real peace of mind: a warm, safe, Ofsted-registered setting
                where children are known by name, eat well and come home happy. Our consultancy helps nurseries, schools
                and small businesses grow with confidence, from policies and inspections to strategy and training.
              </p>
              <p>Two halves of one idea, and each makes the other stronger.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink py-28 text-white sm:py-40">
        <div className="container-site">
          <p className="kicker !text-white/60">Our promise</p>
          <ScrollText
            className="display mt-10 max-w-5xl text-[34px] leading-[1.12] !text-white sm:text-[52px] lg:text-[60px]"
            text="When you leave your child with us, you should be able to stop worrying and get on with your day. Every child known by name. Every parent kept in the loop. Every organisation we advise left stronger than we found it."
            accentWords={['worrying', 'stronger']}
          />
        </div>
      </section>

      <section className="container-site py-28 sm:py-36">
        <p className="kicker">What we stand for</p>
        <SplitHeading className="display mt-6 text-[40px] leading-[1.02] sm:text-[60px]" parts={['Because every child ', { text: 'and every family', accent: true }, ' matters.']} />
        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <StaggerItem key={v.title} className="rounded-[28px] border border-line bg-white p-8">
              <Glyph kind={glyphCycle[i % 3]} className="h-9 w-9" />
              <h3 className="mt-8 font-display text-[24px] font-semibold tracking-[-0.02em]">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{v.text}</p>
            </StaggerItem>
          ))}
          <StaggerItem className="flex flex-col justify-between rounded-[28px] bg-sun p-8">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.2em]">Ofsted registered</p>
            <p className="mt-8 font-display text-[44px] font-semibold tracking-[-0.03em]">{site.ofsted}</p>
          </StaggerItem>
        </Stagger>
      </section>
    </>
  )
}
