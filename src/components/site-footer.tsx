import Link from 'next/link'
import { additionalLinks, homeLinks, site } from '@/content/site'

const route = (href: string) => href.startsWith('#') ? '/' + href : href

export function SiteFooter() {
  return (
    <footer className="border-t border-ink">
      <div className="wrap grid-12 gap-y-12 pt-16 pb-14 sm:pt-20">
        <div className="col-span-4 sm:col-span-12 lg:col-span-5">
          <p className="h-section">{site.brand}</p>
          <Link className="link-line mt-6 inline-block text-xl font-medium" href="/#order">Черновик заявки</Link>
        </div>
        <nav className="col-span-2 sm:col-span-3 lg:col-span-2 lg:col-start-7" aria-label="Разделы сайта">
          <ul className="space-y-2.5 text-sm">
            {homeLinks.map(({ href, label }) => <li key={href}><Link href={route(href)}>{label}</Link></li>)}
          </ul>
        </nav>
        <div className="col-span-2 sm:col-span-3 lg:col-span-3">
          <ul className="space-y-2.5 text-sm">
            {additionalLinks.slice(0, 2).map(({ href, label }) => <li key={href}><Link href={route(href)}>{label}</Link></li>)}
            <li><a href="#top">К началу страницы ↑</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
