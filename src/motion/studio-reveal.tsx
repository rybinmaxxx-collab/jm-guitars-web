'use client'

import { useEffect } from 'react'

export function StudioReveal() {
  useEffect(() => {
    const reveals = Array.from(document.querySelectorAll('.reveal, .rise, .fill-bar'))
    const root = document.documentElement
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduceMotion.matches || !('IntersectionObserver' in window)) return

    root.classList.add('js')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const index = reveals.indexOf(entry.target)
        reveals.slice(0, index + 1).forEach((element) => {
          element.classList.add('is-visible')
          observer.unobserve(element)
        })
      })
    }, { rootMargin: '0px 0px -6% 0px', threshold: .08 })
    reveals.forEach(element => observer.observe(element))

    return () => {
      observer.disconnect()
      root.classList.remove('js')
    }
  }, [])

  return null
}
