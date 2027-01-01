import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  title: string
  action?: ReactNode
  children: ReactNode
}

export function Section({ id, title, action, children }: SectionProps) {
  return <section id={id} className="section" aria-labelledby={`${id}-title`}>
    <div className="section-head">
      <h2 id={`${id}-title`}>{title}</h2>
      {action}
    </div>
    {children}
  </section>
}
