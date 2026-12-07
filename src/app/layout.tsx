import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteFooter } from '@/components/site-footer'
import { site } from '@/content/site'
import '@/styles/studio.css'
import '@/styles/hero-a.css'
import '@/styles/portfolio.css'
import '@/styles/workshop.css'
import '@/styles/jm.css'

export const metadata: Metadata = {
  title: { default: 'JM Guitars — Знакомые формы. Свой характер.', template: '%s — JM Guitars' },
  description: site.description,
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" id="top">
      <body className="bg-paper text-ink">
        <a className="sr-only z-[70] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3" href="#main">К содержанию</a>
        {children}
        <SiteFooter />
      </body>
    </html>
  )
}
