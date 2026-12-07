'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { additionalLinks, homeLinks, site } from '@/content/site'

export function SiteHeader({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const hrefFor = (href: string) => href.startsWith('#') && !home ? '/' + href : href

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 721px)')
    const previousOverflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }

    document.addEventListener('keydown', closeOnEscape)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.documentElement.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return (
    <header id="site-header" className="site-header" data-open={open || undefined}>
      <nav className="nav" aria-label="Основное меню">
        <Link className="brand" href={home ? '#top' : '/'} aria-label="JM Guitars, на главную">{site.brand}</Link>
        <div className="navlinks">
          {homeLinks.map(({ href, label }) => <Link key={href} href={hrefFor(href)}>{label}</Link>)}
        </div>
        <button ref={button} type="button" className="menu-button border border-ink px-3.5" aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Закрыть' : 'Меню'}
          <svg className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M2 5.5h12M2 10.5h12" />
          </svg>
        </button>
      </nav>
      <nav id="mobile-menu" className="mobile-menu overflow-y-auto border-t border-rule bg-paper" hidden={!open} aria-label="Мобильное меню">
        <ul className="pt-4 pb-8">
          {[...homeLinks, ...additionalLinks].map(({ href, label }) => (
            <li key={href}>
              <Link className="mobile-link" href={hrefFor(href)} onClick={() => setOpen(false)}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
