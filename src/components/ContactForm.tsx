import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { profile } from '../content'
import send from '../assets/send.svg'

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const firstField = useRef<HTMLInputElement>(null)
  const anotherButton = useRef<HTMLButtonElement>(null)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    setError('')
    try {
      const response = await fetch(profile.contactEndpoint, {
        method: 'POST',
        body: JSON.stringify(Object.fromEntries(data)),
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(20000),
      })
      const result: unknown = await response.json().catch(() => null)
      if (!response.ok || !result || typeof result !== 'object' || !('ok' in result) || result.ok !== true) {
        const detail = result && typeof result === 'object' && 'error' in result && typeof result.error === 'string' ? result.error : ''
        throw new Error(detail || 'Your message wasn’t sent. Please try again, or reach me on LinkedIn.')
      }
      form.reset()
      setStatus('success')
      requestAnimationFrame(() => anotherButton.current?.focus())
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error && err.name !== 'TimeoutError' && err.name !== 'TypeError' ? err.message : 'The connection dropped before your message was sent. Please try again, or reach me on LinkedIn.')
    }
  }

  if (status === 'success') return <div className="contact-success" role="status">
    <p>Thanks, your message is in my inbox. I’ll get back to you soon.</p>
    <button ref={anotherButton} type="button" className="text-link" onClick={() => { setStatus('idle'); requestAnimationFrame(() => firstField.current?.focus()) }}>Write another message</button>
  </div>

  const sending = status === 'sending'
  return <form className="contact-form" onSubmit={submit} action={profile.contactEndpoint} method="POST" aria-describedby="contact-intro">
    <div className="form-trap" aria-hidden="true"><label>Leave this empty<input name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
    <div className="form-row">
      <label className="field"><span>Name</span><input ref={firstField} name="name" autoComplete="name" required maxLength={120} disabled={sending} /></label>
      <label className="field"><span>Your Email</span><input name="email" type="email" autoComplete="email" required maxLength={254} disabled={sending} /></label>
    </div>
    <label className="field"><span>Message</span><textarea name="message" rows={5} required maxLength={8000} disabled={sending} /></label>
    <div className="form-actions">
      <button className="send-button" type="submit" disabled={sending} aria-label={sending ? 'Sending' : 'Send to my inbox'}>
        <img src={send} width={24} height={24} alt="" />
        <span>{sending ? 'sending…' : 'to my inbox'}</span>
      </button>
    </div>
    {status === 'error' && <p className="form-error" role="alert">{error} <a href={profile.linkedin}>Open LinkedIn ↗</a></p>}
  </form>
}
