import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { ConfiguratorSection } from '@/features/configurator/configurator-section'

export const metadata: Metadata = {
  title: 'Конфигуратор',
  description: 'Раздел будущего конфигуратора электрогитар JM Guitars.',
}

export default function ConfiguratorPage() {
  return (
    <main id="main" tabIndex={-1}>
      <div className="hero-frame"><SiteHeader /></div>
      <ConfiguratorSection />
    </main>
  )
}
