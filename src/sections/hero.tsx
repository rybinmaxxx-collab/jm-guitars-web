import Image from 'next/image'
import { SiteHeader } from '@/components/site-header'
import { heroImage } from '@/content/media'
import { site } from '@/content/site'

export function Hero() {
  return (
    <div className="hero-frame">
      <section className="hero a" aria-labelledby="hero-title">
        <SiteHeader home />
        <div className="content">
          <div className="eyebrow">Мастерская электрогитар</div>
          <h1 id="hero-title">Знакомые формы.<br /><em>Свой характер.</em></h1>
        </div>
        <Image {...heroImage} className="guitar" unoptimized loading="eager" />
        <div className="bottomcopy">
          <p>{site.description}</p>
          <div className="actions">
            <a className="cta button--calypso" href="#order"><span>Обсудить свою гитару</span></a>
            <a className="sub" href="#portfolio">Смотреть работы</a>
          </div>
        </div>
        <div className="foot">
          <span>JM / Иллюстрация инструмента</span>
          <a href="#portfolio">01 — Портфолио</a>
        </div>
      </section>
    </div>
  )
}
