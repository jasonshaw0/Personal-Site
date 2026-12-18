import type { ReactNode } from 'react'
import chevron from '../assets/chevron.svg'

type SectionProps = {
  id: string
  title: string
  summary: string
  open: boolean
  onToggle: () => void
  action?: ReactNode
  children: ReactNode
}

/** Homepage section whose heading toggles the body open and closed. */
export function Section({ id, title, summary, open, onToggle, action, children }: SectionProps) {
  return <section id={id} className="section" aria-labelledby={`${id}-title`} data-open={open}>
    <div className="section-head">
      <h2 id={`${id}-title`}>
        <button type="button" className="section-toggle" aria-expanded={open} aria-controls={`${id}-body`} onClick={onToggle}>
          <img className="chevron" src={chevron} width={16} height={16} alt="" />
          <span>{title}</span>
        </button>
      </h2>
      {action}
      {!open && <p className="section-summary">{summary}</p>}
    </div>
    <div className="section-body" id={`${id}-body`} inert={!open}>
      <div className="section-inner">{children}</div>
    </div>
  </section>
}
