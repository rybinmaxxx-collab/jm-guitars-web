import { customization } from '@/content/site'

export const stepTitles = ['Инструмент', 'Бюджет', 'Детали', 'Контакты', 'Проверка'] as const
export const stepHeadings = ['Какой инструмент вы хотите?', 'Бюджет и сроки', 'Пожелания к инструменту', 'Ваши контакты', 'Проверьте черновик'] as const

export type Draft = {
  shape: string
  subjects: string[]
  budget: string
  timeline: string
  details: string
  link: string
  name: string
  email: string
}

export type TextField = Exclude<keyof Draft, 'subjects'>
export type DraftErrors = Partial<Record<TextField, string>>

export const initialDraft: Draft = {
  shape: '', subjects: [], budget: '', timeline: '', details: '', link: '', name: '', email: '',
}

export function validateStep(step: number, draft: Draft): DraftErrors {
  if (step === 2) {
    const errors: DraftErrors = {}
    if (draft.details.trim().length < 10) errors.details = 'Опишите пожелания. Минимум 10 символов.'
    if (draft.link.trim()) {
      try {
        const url = new URL(draft.link.trim())
        if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Unsupported protocol')
      } catch {
        errors.link = 'Введите полную ссылку, начиная с https://.'
      }
    }
    return errors
  }
  if (step === 3) {
    const errors: DraftErrors = {}
    if (!draft.name.trim()) errors.name = 'Укажите имя.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = 'Введите адрес в формате name@example.com.'
    return errors
  }
  return {}
}

export function buildSummary(draft: Draft) {
  const subjects = customization.filter(item => draft.subjects.includes(item.id)).map(item => item.title).join(', ')
  return [
    { step: 0, label: 'Форма или ориентир', value: draft.shape.trim() },
    { step: 0, label: 'Что обсудить', value: subjects },
    { step: 1, label: 'Бюджет', value: draft.budget.trim() },
    { step: 1, label: 'Желаемый срок', value: draft.timeline.trim() },
    { step: 2, label: 'Пожелания', value: draft.details.trim() },
    { step: 2, label: 'Ссылка на пример', value: draft.link.trim() },
    { step: 3, label: 'Имя', value: draft.name.trim() },
    { step: 3, label: 'Электронная почта', value: draft.email.trim() },
  ]
}

export function formatDraft(draft: Draft) {
  return ['JM Guitars — черновик заявки', ...buildSummary(draft)
    .filter(row => row.value)
    .map(row => `${row.label}: ${row.value}`)].join('\n\n')
}

export function downloadDraft(text: string) {
  const url = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/plain;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'JM-Guitars-draft.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
