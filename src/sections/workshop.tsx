'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { workshopPhotos } from '@/content/media'
import { useStickyGrid } from '@/motion/use-sticky-grid'

export function Workshop() {
  const section = useRef<HTMLElement>(null)
  useStickyGrid(section)

  return (
    <section ref={section} id="workshop" className="block block--main" aria-labelledby="workshop-title">
      <div className="block__wrapper">
        <div className="content">
          <h2 id="workshop-title" className="content__title">Мастерская</h2>
          <p className="content__description">Фотографии мастерской появятся здесь.</p>
          <a className="content__button" href="#order">К черновику заявки</a>
        </div>
        <div className="gallery">
          <ul className="gallery__grid" aria-hidden={workshopPhotos.every(photo => photo === null) || undefined}>
            {workshopPhotos.map((photo, index) => (
              <li className="gallery__item" key={index}>
                {photo ? <Image {...photo} className="gallery__image" /> : <span className="gallery__image" />}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
