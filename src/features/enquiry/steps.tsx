import type { ReactNode } from 'react'
import { customization } from '@/content/site'
import { buildSummary, type Draft, type DraftErrors, type TextField } from './draft'

export type StepProps = {
  draft: Draft
  errors: DraftErrors
  update: (field: TextField, value: string) => void
}

type FieldProps = StepProps & {
  field: TextField
  label: string
  className?: string
  type?: 'text' | 'url' | 'email'
  autoComplete?: string
  hint?: string
  limit?: number
}

function Field({ draft, errors, update, field, label, className, type = 'text', autoComplete, hint, limit = 120 }: FieldProps) {
  const id = 'draft-' + field
  const error = errors[field]
  const describedBy = [hint && id + '-hint', error && id + '-error'].filter(Boolean).join(' ') || undefined

  return (
    <div className={className} data-field>
      <label className="field-label" htmlFor={id}>{label}</label>
      <input id={id} className="input" type={type} autoComplete={autoComplete} maxLength={limit} value={draft[field]}
        required={field === 'name' || field === 'email'} aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy} onChange={(event) => update(field, event.target.value)} />
      {hint && <p className="field-hint" id={id + '-hint'}>{hint}</p>}
      {error && <p className="field-error" id={id + '-error'}>{error}</p>}
    </div>
  )
}

export function InstrumentStep(props: StepProps & { toggle: (value: string) => void }) {
  return (
    <>
      <fieldset className="mt-6">
        <legend className="field-label">Что хотите обсудить? <span className="font-normal text-mute">Можно выбрать несколько пунктов.</span></legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {customization.map(({ id, title }) => (
            <label key={id} className="choice">
              <input className="sr-only" type="checkbox" checked={props.draft.subjects.includes(id)} onChange={() => props.toggle(id)} />
              <span className="choice-box" aria-hidden="true">
                <svg className="size-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m2 6.5 2.5 2.5L10 3.5" /></svg>
              </span>
              <span className="font-medium">{title}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field {...props} field="shape" label="Форма или ориентир (по желанию)" className="mt-8" />
    </>
  )
}

export function BudgetStep(props: StepProps) {
  return (
    <>
      <Field {...props} field="budget" label="Ориентир по бюджету (по желанию)" className="mt-6" />
      <Field {...props} field="timeline" label="Желаемый срок (по желанию)" className="mt-8" />
    </>
  )
}

export function DetailsStep(props: StepProps) {
  const error = props.errors.details
  return (
    <>
      <div className="mt-6" data-field>
        <label className="field-label" htmlFor="draft-details">Что важно в инструменте?</label>
        <textarea id="draft-details" className="input" rows={6} minLength={10} maxLength={4000} required
          value={props.draft.details} aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? 'draft-details-hint draft-details-error' : 'draft-details-hint'}
          onChange={(event) => props.update('details', event.target.value)} />
        <p id="draft-details-hint" className="field-hint tnum">Минимум 10 символов · {props.draft.details.length} / 4000</p>
        {error && <p className="field-error" id="draft-details-error">{error}</p>}
      </div>
      <Field {...props} field="link" label="Ссылка на пример (по желанию)" type="url" limit={2048} className="mt-8" />
    </>
  )
}

export function ContactStep(props: StepProps) {
  return (
    <div className="mt-6 grid gap-8 sm:grid-cols-2">
      <Field {...props} field="name" label="Имя" autoComplete="name" />
      <Field {...props} field="email" label="Электронная почта" type="email" autoComplete="email" limit={254} className="sm:col-span-2" />
    </div>
  )
}

export function ReviewStep({ draft, edit }: { draft: Draft; edit: (step: number) => void }) {
  return (
    <>
      <p className="mt-2 text-mute">Сверьте ответы перед сохранением.</p>
      <dl className="mt-6 border-t border-ink" data-summary>
        {buildSummary(draft).map(({ step, label, value }) => (
          <div className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[10rem_1fr_auto] sm:gap-6" key={label}>
            <dt className="label pt-1">{label}</dt>
            <dd className="min-w-0 whitespace-pre-line">{value || '—'}</dd>
            <dd><button className="link-under text-sm text-mute hover:text-ink" type="button" onClick={() => edit(step)}>Изменить<span className="sr-only"> — {label}</span></button></dd>
          </div>
        ))}
      </dl>
    </>
  )
}

export function StepTabs({ active, reached, goTo, titles }: { active: number; reached: number; goTo: (index: number) => void; titles: readonly string[] }) {
  const items: ReactNode = titles.map((title, index) => (
    <li key={title}>
      <button type="button" className="step-tab" disabled={index > reached} aria-current={index === active ? 'step' : undefined}
        data-done={index < reached && index !== active ? '' : undefined} onClick={() => goTo(index)}>
        <span className="idx">0{index + 1}</span><span className="hidden sm:block">{title}</span><span className="sr-only sm:hidden">{title}</span>
      </button>
    </li>
  ))
  return <ol className="grid grid-cols-5 gap-2 px-5 pt-5 sm:gap-3 sm:px-8 sm:pt-7" aria-label="Шаги черновика">{items}</ol>
}
