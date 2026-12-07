import Link from 'next/link'

export function ConfiguratorSection() {
  return (
    <section className="wrap grid-12 gap-y-8 pt-16 pb-24 sm:pt-24 sm:pb-32" aria-labelledby="configurator-page-title">
      <div className="col-span-4 sm:col-span-7">
        <h1 id="configurator-page-title" className="display text-5xl sm:text-7xl">Конфигуратор</h1>
      </div>
      <div className="col-span-4 border-t border-ink pt-5 sm:col-span-5">
        <p className="lead">Этот раздел зарезервирован для будущего конфигуратора гитар.</p>
        <Link className="btn btn-ink mt-8" href="/#order">К черновику заявки</Link>
      </div>
    </section>
  )
}
