'use client'

import { useRef, useState } from 'react'
import { downloadDraft } from './draft'

export function DraftResult({ text, edit }: { text: string; edit: () => void }) {
  const [status, setStatus] = useState('')
  const field = useRef<HTMLTextAreaElement>(null)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Черновик скопирован.')
    } catch {
      field.current?.focus()
      field.current?.select()
      setStatus('Текст выделен. Скопируйте его с клавиатуры или из меню устройства.')
    }
  }

  return (
    <div className="border border-ink bg-sheet p-6 sm:p-10">
      <h3 id="draft-result" className="text-2xl font-medium" tabIndex={-1}>Черновик готов</h3>
      <div className="mt-6">
        <label className="field-label" htmlFor="draft-text">Текст заявки</label>
        <textarea id="draft-text" className="input" rows={8} ref={field} value={text} readOnly data-draft-text />
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn btn-ink" onClick={() => downloadDraft(text)}>Скачать .txt</button>
        <button type="button" className="btn btn-line" onClick={copy}>Скопировать</button>
        <button type="button" className="btn btn-line" onClick={edit}>К проверке</button>
      </div>
      <p className="mt-3 text-sm text-mute" role="status">{status}</p>
    </div>
  )
}
