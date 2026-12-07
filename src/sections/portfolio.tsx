'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { portfolio } from '@/content/media'
import { useGridPreview } from '@/motion/use-grid-preview'

function Preview({ side }: { side: '--left' | '--right' }) {
  return (
    <div className={`product-preview ${side}`}>
      <div className="product-preview__images">
        <span className="product-preview__placeholder">Фотография пока недоступна</span>
        {portfolio.flatMap(({ cover, details }, index) => {
          const images = details.length ? details : cover ? [cover] : []
          return images.map(photo => <Image key={`${index}-${photo.src}`} {...photo} data-entry={index} />)
        })}
      </div>
      <div className="product-preview__details"><p className="product-title" /></div>
      <div className="product-preview__inside masked-preview" />
    </div>
  )
}

export function Portfolio() {
  const root = useRef<HTMLDivElement>(null)
  useGridPreview(root)
  const isEmpty = portfolio.every(entry => !entry.cover && !entry.details.length)

  return (
    <section id="portfolio" className="pt-16 pb-24 sm:pt-24 sm:pb-32" aria-labelledby="portfolio-title">
      <div className="wrap">
        <SectionHeading id="portfolio-title" index="01" aside={isEmpty ? 'Фотографии инструментов появятся здесь.' : undefined}>
          Работы
        </SectionHeading>
      </div>
      <div className="products" ref={root}>
        <ul className="products__grid">
          {portfolio.map(({ title, cover, details }, index) => (
            <li className="product" key={index} data-title={title} data-has-media={Boolean(cover || details.length)}>
              <button type="button" aria-label={`Просмотр: ${title}`} aria-pressed="false">
                <span className="product__cta" aria-hidden="true">Просмотр кадра</span>
                {cover && <Image {...cover} />}
              </button>
            </li>
          ))}
        </ul>
        <div className="products__preview" aria-hidden="true">
          <Preview side="--left" />
          <Preview side="--right" />
        </div>
        <p className="sr-only" role="status" data-preview-status />
      </div>
    </section>
  )
}
