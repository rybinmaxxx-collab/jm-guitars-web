import { faq } from '@/content/site'

export function FAQ() {
  return (
    <section id="faq" className="wrap py-24 sm:py-32" aria-labelledby="faq-title">
      <div className="grid-12 gap-y-8">
        <div className="col-span-4 sm:col-span-12 lg:col-span-4">
          <p className="label">Вопросы</p>
          <h2 id="faq-title" className="h-section mt-2">Перед заявкой</h2>
        </div>
        <div className="col-span-4 border-t border-ink sm:col-span-12 lg:col-span-8">
          {faq.map(({ question, answer }) => (
            <details className="acc" key={question}>
              <summary>{question}<span className="acc-icon" aria-hidden="true" /></summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-mute">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
