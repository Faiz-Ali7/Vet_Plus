import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Services } from '@/components/sections/services'
import { CinematicMarquee } from '@/components/sections/cinematic-marquee'
import { Testimonials } from '@/components/sections/testimonials'
import { WhyUs } from '@/components/sections/why-us'
import { Gallery } from '@/components/sections/gallery'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <CinematicMarquee />
      <Testimonials />
      <WhyUs />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  )
}
