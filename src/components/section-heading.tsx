import type { ReactNode } from 'react'

export function SectionHeading({ id, index, children, aside }: {
  id: string
  index: string
  children: ReactNode
  aside?: ReactNode
}) {
  return (
    <div className="grid-12 items-baseline gap-y-3 border-t border-ink pt-5">
      <p className="idx col-span-1 sm:col-span-3">{index}</p>
      <h2 id={id} className="h-section col-span-3 sm:col-span-6">{children}</h2>
      {aside && <div className="col-span-4 text-sm text-mute sm:col-span-3">{aside}</div>}
    </div>
  )
}
