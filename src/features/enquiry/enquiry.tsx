'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Arrow } from '@/components/arrow'
import { formatDraft, initialDraft, stepHeadings, stepTitles, validateStep, type DraftErrors, type TextField } from './draft'
import { DraftResult } from './draft-result'
import { BudgetStep, ContactStep, DetailsStep, InstrumentStep, ReviewStep, StepTabs } from './steps'

const review = stepTitles.length - 1

export function Enquiry() {
  const [draft, setDraft] = useState(initialDraft)
  const [active, setActive] = useState(0)
  const [reached, setReached] = useState(0)
  const [errors, setErrors] = useState<DraftErrors>({})
  const [prepared, setPrepared] = useState(false)
  const focusTarget = useRef<string>(null)

  useEffect(() => {
    if (!focusTarget.current) return
    const target = document.getElementById(focusTarget.current)
    focusTarget.current = null
    if (!target) return
    target.focus({ preventScroll: true })
    if (target.getBoundingClientRect().top < 12 || target.getBoundingClientRect().bottom > window.innerHeight) {
      target.scrollIntoView({ block: 'center', behavior: 'instant' })
    }
  }, [active, errors, prepared])

  function goTo(step: number, issues: DraftErrors = {}) {
    const invalid = Object.keys(issues)[0]
    focusTarget.current = invalid ? 'draft-' + invalid : 'step-heading'
    setErrors(issues)
    setActive(step)
    setReached(current => Math.max(current, step))
  }

  function update(field: TextField, value: string) {
    const updated = { ...draft, [field]: value }
    setDraft(updated)
    if (errors[field]) setErrors(current => ({ ...current, [field]: validateStep(active, updated)[field] }))
  }

  function toggle(value: string) {
    setDraft(current => ({
      ...current,
      subjects: current.subjects.includes(value) ? current.subjects.filter(subject => subject !== value) : [...current.subjects, value],
    }))
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (active < review) {
      const issues = validateStep(active, draft)
      if (Object.keys(issues).length) goTo(active, issues)
      else goTo(active + 1)
      return
    }
    for (let step = 0; step < review; step++) {
      const issues = validateStep(step, draft)
      if (!Object.keys(issues).length) continue
      goTo(step, issues)
      return
    }
    focusTarget.current = 'draft-result'
    setPrepared(true)
  }

  const props = { draft, errors, update }

  return (
    <section id="order" className="wrap border-t border-ink py-16 sm:py-24" aria-labelledby="order-title">
      <div className="grid-12 gap-y-10">
        <div className="col-span-4 sm:col-span-12 lg:col-span-5">
          <h2 id="order-title" className="h-section">Черновик заявки</h2>
          <p className="mt-6 max-w-md text-mute">Опишите будущую гитару и сохраните ответы в текстовый файл. Данные остаются в браузере.</p>
        </div>
        <div className="col-span-4 min-w-0 sm:col-span-12 lg:col-span-7">
          {prepared ? (
            <DraftResult text={formatDraft(draft)} edit={() => { goTo(review); setPrepared(false) }} />
          ) : (
            <div className="border border-ink bg-sheet">
              <StepTabs active={active} reached={reached} goTo={goTo} titles={stepTitles} />
              <p className="sr-only" aria-live="polite">Шаг {active + 1} из {stepTitles.length}. {stepTitles[active]}</p>
              <form className="px-5 pt-8 pb-6 sm:px-8 sm:pb-8" onSubmit={advance} noValidate data-enquiry>
                <h3 id="step-heading" className="text-2xl font-medium tracking-[-0.02em] focus:outline-none" tabIndex={-1}>{stepHeadings[active]}</h3>
                {active === 0 && <InstrumentStep {...props} toggle={toggle} />}
                {active === 1 && <BudgetStep {...props} />}
                {active === 2 && <DetailsStep {...props} />}
                {active === 3 && <ContactStep {...props} />}
                {active === review && <ReviewStep draft={draft} edit={goTo} />}
                <div className="step-actions mt-10 flex justify-between gap-3 border-t border-rule pt-6">
                  {active > 0 && <button className="btn btn-line" type="button" onClick={() => goTo(active - 1)}>Назад</button>}
                  <button className="btn btn-ink ml-auto" type="submit">{active === review ? 'Подготовить черновик' : active === 3 ? 'Проверить' : 'Далее'} <Arrow /></button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
