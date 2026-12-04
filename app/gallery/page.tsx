import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import GalleryGrid from '@/components/GalleryGrid'
import { gallery } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'A glimpse of play, learning and discovery at Kayallan.',
}

export default function GalleryPage() {
  return (
    <>
      <PageHero kicker="Gallery" title={['Little moments, ', { text: 'big days.', accent: true }]} intro="Play, learning, creativity and fresh air: the moments that make a good day." />
      <section className="container-site pb-28 sm:pb-36">
        <GalleryGrid items={gallery} />
      </section>
    </>
  )
}
