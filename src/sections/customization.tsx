import Link from 'next/link'
import { Arrow } from '@/components/arrow'
import { SectionHeading } from '@/components/section-heading'
import { customization } from '@/content/site'

export function Customization() {
  return (
    <section id="customization" className="wrap pb-24 sm:pb-32" aria-labelledby="services-title">
      <SectionHeading id="services-title" index="02" aside={<a className="group inline-flex items-center gap-2 hover:text-ink sm:float-end" href="#order">К черновику заявки <Arrow /></a>}>
        Свой инструмент
      </SectionHeading>
      <ul className="mt-10 border-t border-rule sm:mt-14">
        {customization.map(({ id, title, description }, index) => (
          <li key={id} className="reveal border-b border-rule">
            <a href="#order" className="group grid-12 items-baseline gap-y-2 py-7 sm:py-9">
              <span className="idx col-span-4 sm:col-span-1">{String.fromCharCode(65 + index)}</span>
              <span className="col-span-4 flex items-center gap-3 text-3xl font-medium tracking-[-0.035em] transition-transform duration-500 ease-out-quint group-hover:translate-x-2 motion-reduce:transition-none sm:col-span-4 sm:text-4xl lg:text-5xl">{title}</span>
              <span className="col-span-4 text-mute sm:col-span-5">{description}</span>
              <span className="col-span-4 hidden justify-self-end text-ink sm:col-span-2 sm:inline-flex"><Arrow /></span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ConfiguratorLink() {
  return (
    <section className="wrap pb-24 sm:pb-32" aria-labelledby="configurator-title">
      <SectionHeading id="configurator-title" index="03" aside={<Link className="group inline-flex items-center gap-2 hover:text-ink sm:float-end" href="/configurator">Открыть раздел <Arrow /></Link>}>
        Конфигуратор
      </SectionHeading>
    </section>
  )
}
