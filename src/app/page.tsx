import { Enquiry } from '@/features/enquiry/enquiry'
import { StudioReveal } from '@/motion/studio-reveal'
import { ConfiguratorLink, Customization } from '@/sections/customization'
import { FAQ } from '@/sections/faq'
import { Hero } from '@/sections/hero'
import { Portfolio } from '@/sections/portfolio'
import { Workshop } from '@/sections/workshop'

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      {/* Keep the preceding sections above the workshop's original entrance parallax. */}
      <div className="relative z-10 bg-paper">
        <Hero />
        <Portfolio />
        <Customization />
        <ConfiguratorLink />
      </div>
      <Workshop />
      <FAQ />
      <Enquiry />
      <StudioReveal />
    </main>
  )
}
