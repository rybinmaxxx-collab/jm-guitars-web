'use client'

import { useEffect, type RefObject } from 'react'
import { PreviewTimeline } from '@/motion/preview-timeline'

export function useGridPreview(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const container = root.current
    if (!container) return
    const cards = Array.from(container.querySelectorAll<HTMLElement>('.product'))
    const left = container.querySelector<HTMLElement>('.product-preview.--left')!
    const right = container.querySelector<HTMLElement>('.product-preview.--right')!
    const live = container.querySelector<HTMLElement>('[data-preview-status]')!
    const narrow = window.matchMedia('(max-width: 899px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const events = new AbortController()
    const { signal } = events

    // The preview opens over the side opposite the active card. The four
    // products there are the targets of the original translation tween.
    const leftSide = (index: number) => narrow.matches ? index < 4 : index % 4 < 2
    let previewLeft: PreviewTimeline
    let previewRight: PreviewTimeline
    function build() {
      previewLeft = new PreviewTimeline(left, cards.filter((_, index) => leftSide(index)))
      previewRight = new PreviewTimeline(right, cards.filter((_, index) => !leftSide(index)))
    }
    build()

    let active: number | null = null
    let pinned: number | null = null
    let hoverTimer: ReturnType<typeof setTimeout>
    let resizeTimer: ReturnType<typeof setTimeout>

    const controller = (index: number) => leftSide(index) ? previewRight : previewLeft

    function close() {
      clearTimeout(hoverTimer)
      if (pinned !== null) cards[pinned].querySelector('button')!.setAttribute('aria-pressed', 'false')
      if (active !== null) controller(active).hide(reduced.matches)
      active = pinned = null
      live.textContent = ''
    }
    function show(index: number) {
      if (active !== null && active !== index) controller(active).hide(reduced.matches)
      active = index
      controller(index).show(index, cards[index].dataset.title ?? '', reduced.matches)
    }
    function delayedPreview(index: number) {
      clearTimeout(hoverTimer)
      hoverTimer = setTimeout(() => show(index), 100)
    }

    cards.forEach((card, index) => {
      const button = card.querySelector('button')!
      card.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse' && pinned === null) delayedPreview(index)
      }, { signal })
      card.addEventListener('pointerleave', () => {
        if (pinned === null && !button.matches(':focus-visible')) close()
      }, { signal })
      button.addEventListener('focus', () => {
        if (!button.matches(':focus-visible')) return
        if (pinned !== null && pinned !== index) close()
        if (pinned === null) delayedPreview(index)
      }, { signal })
      button.addEventListener('blur', () => {
        if (pinned === null) close()
      }, { signal })
      button.addEventListener('click', () => {
        if (pinned === index) {
          close()
          return
        }
        close()
        pinned = index
        button.setAttribute('aria-pressed', 'true')
        show(index)
        live.textContent = card.dataset.hasMedia === 'true'
          ? `Открыт просмотр: ${card.dataset.title}.`
          : `${card.dataset.title}. Фотография пока недоступна.`
      }, { signal })
    })

    document.addEventListener('pointerdown', (event) => {
      if (event.target instanceof Element && !event.target.closest('.product')) close()
    }, { signal })
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close()
    }, { signal })
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        close()
        previewLeft.destroy()
        previewRight.destroy()
        build()
      }, 100)
    }, { signal })
    reduced.addEventListener('change', close, { signal })

    return () => {
      events.abort()
      clearTimeout(resizeTimer)
      close()
      previewLeft.destroy()
      previewRight.destroy()
    }
  }, [root])
}
