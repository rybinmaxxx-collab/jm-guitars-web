'use client'

import { useEffect, type RefObject } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

/* Sticky Grid Scroll, Codrops. The original reveal and zoom timelines use the
 * section's own DOM root and are disposed with the App Router client boundary. */
export function useStickyGrid(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const block = root.current
    if (!block) return

    gsap.registerPlugin(ScrollTrigger)
    const motion = gsap.matchMedia()

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const wrapper = block.querySelector<HTMLElement>('.block__wrapper')!
      const content = block.querySelector<HTMLElement>('.content')!
      const title = block.querySelector<HTMLElement>('.content__title')!
      const description = block.querySelector<HTMLElement>('.content__description')!
      const button = block.querySelector<HTMLAnchorElement>('.content__button')!
      const grid = block.querySelector<HTMLElement>('.gallery__grid')!
      const items = Array.from(block.querySelectorAll<HTMLElement>('.gallery__item'))
      const columns = [0, 1, 2].map(column => items.filter((_, index) => index % 3 === column))

      block.classList.add('has-sticky-motion')
      button.tabIndex = -1
      const titleOffsetY = ((content.offsetHeight - title.offsetHeight) / 2 / content.offsetHeight) * 100
      gsap.set([description, button], { opacity: 0, pointerEvents: 'none' })
      gsap.set(title, { yPercent: titleOffsetY })

      gsap.from(wrapper, {
        yPercent: -100,
        ease: 'none',
        scrollTrigger: { trigger: block, start: 'top bottom', end: 'top top', scrub: true },
      })
      gsap.from(title, {
        opacity: 0, duration: .7, ease: 'power1.out',
        scrollTrigger: { trigger: block, start: 'top 57%', toggleActions: 'play none none reset' },
      })

      const reveal = gsap.timeline()
      const distance = window.innerHeight - (window.innerHeight - grid.offsetHeight) / 2
      columns.forEach((column, index) => {
        const fromTop = index % 2 === 0
        reveal.from(column, {
          y: distance * (fromTop ? -1 : 1),
          stagger: { each: .06, from: fromTop ? 'end' : 'start' },
          ease: 'power1.inOut',
        }, 'grid-reveal')
      })
      const zoom = gsap.timeline({ defaults: { duration: 1, ease: 'power3.inOut' } })
        .to(grid, { scale: 2.05 })
        .to(columns[0], { xPercent: -40 }, '<')
        .to(columns[2], { xPercent: 40 }, '<')
        .to(columns[1], {
          yPercent: (index: number) => (index < Math.floor(columns[1].length / 2) ? -1 : 1) * 40,
          duration: .5,
          ease: 'power1.inOut',
        }, '-=.5')

      const timeline = gsap.timeline({
        scrollTrigger: { trigger: block, start: 'top 25%', end: 'bottom bottom', scrub: true },
      })
      let contentTween: gsap.core.Timeline | undefined
      timeline.add(reveal).add(zoom, '-=.6').add(() => {
        const visible = timeline.scrollTrigger?.direction === 1
        button.tabIndex = visible ? 0 : -1
        contentTween?.kill()
        contentTween = gsap.timeline({ defaults: { overwrite: true } })
          .to(title, { yPercent: visible ? 0 : titleOffsetY, duration: .7, ease: 'power2.inOut' })
          .to([description, button], {
            opacity: visible ? 1 : 0,
            duration: .4,
            ease: `power1.${visible ? 'inOut' : 'out'}`,
            pointerEvents: visible ? 'all' : 'none',
          }, visible ? '-=90%' : '<')
      }, '-=.32')

      const lenis = new Lenis({ eventsTarget: block, lerp: .08, wheelMultiplier: 1.4 })
      lenis.on('scroll', ScrollTrigger.update)
      const tick = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tick)
      ScrollTrigger.refresh()

      return () => {
        contentTween?.kill()
        lenis.destroy()
        gsap.ticker.remove(tick)
        block.classList.remove('has-sticky-motion')
        button.removeAttribute('tabindex')
      }
    })

    return () => motion.revert()
  }, [root])
}
