import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { cta } from '../content'

export function Cta() {
  const formRef = useRef<HTMLFormElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const honeypotRef = useRef<HTMLInputElement>(null)

  const [statusText, setStatusText] = useState('')
  const [statusClass, setStatusClass] = useState('status')
  const [hasError, setHasError] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const form = formRef.current
    const email = emailRef.current
    if (!form || !email) return

    const onInput = () => setHasError(false)
    email.addEventListener('input', onInput)

    const handler = (e: Event) => {
      if (e.target !== form) return
      e.preventDefault()
      e.stopImmediatePropagation()

      setStatusClass('status')
      setStatusText('')
      setHasError(false)

      const value = email.value.trim()
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setHasError(true)
        setStatusClass('status is-error')
        setStatusText('Please enter a valid email address.')
        email.focus()
        return
      }

      setSubmitting(true)
      setStatusClass('status')
      setStatusText('Signing you up…')

      fetch('https://report.goodstuffdesigns.co.za/v1/forms/newsletter-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: value,
          honeypot: honeypotRef.current?.value ?? '',
        }),
      })
        .then((res) => {
          if (res.status === 202) {
            setStatusClass('status is-ok')
            setStatusText('Thank you! Please check your inbox to confirm your subscription.')
            form.reset()
            setHasError(false)
          } else if (res.status === 409) {
            setStatusClass('status is-ok')
            setStatusText('You are already subscribed.')
            form.reset()
          } else if (res.status === 429) {
            setStatusClass('status is-error')
            setStatusText('Too many attempts right now. Please wait a bit and try again.')
          } else if (res.status === 400) {
            setStatusClass('status is-error')
            setStatusText('That email could not be accepted. Please check it and try again.')
          } else {
            setStatusClass('status is-error')
            setStatusText('Something went wrong. Please try again later.')
          }
        })
        .catch(() => {
          setStatusClass('status is-error')
          setStatusText('Could not reach the server. Please try again later.')
        })
        .finally(() => {
          setSubmitting(false)
        })
    }

    document.addEventListener('submit', handler, true)
    return () => {
      document.removeEventListener('submit', handler, true)
      email.removeEventListener('input', onInput)
    }
  }, [])

  const statusColor = statusClass.includes('is-ok')
    ? 'text-accent-2'
    : statusClass.includes('is-error')
      ? 'text-accent-3'
      : 'text-muted'

  return (
    <section id="cta" className="scroll-mt-24 py-12">
      <Container>
        <Reveal>
          <div className="depth relative overflow-hidden rounded-[32px] bg-surface px-6 py-20 text-center shadow-glow sm:px-12 sm:py-28">
            <Aurora intensity={0.8} />
            <div aria-hidden className="grid-lines absolute inset-0" />
            <div aria-hidden className="noise pointer-events-none absolute inset-0" />
            <div className="relative mx-auto max-w-xl">
              <h2 className="text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[52px]">{cta.title}</h2>
              <p className="mt-4 text-[16px] text-muted sm:text-[18px]">{cta.description}</p>

              <form ref={formRef} id="signup-form" noValidate className="mx-auto mt-8 flex max-w-md flex-col gap-2 sm:flex-row">
                <label className="sr-only" htmlFor="f-email">
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="f-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder={cta.placeholder}
                  className={`depth relative h-13 min-w-0 w-full rounded-control-lg bg-bg/60 px-5 text-[15px] text-fg placeholder:text-faint backdrop-blur focus:outline-none focus:[--depth-edge:rgb(255_122_69/0.7)] sm:w-auto sm:flex-1 ${hasError ? 'ring-2 ring-accent-3' : ''}`}
                />

                <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }} aria-hidden="true">
                  <label htmlFor="f-website">Website</label>
                  <input ref={honeypotRef} id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                <Button size="lg" type="submit" disabled={submitting} className="w-full sm:w-auto">
                  {submitting ? 'Signing you up…' : cta.button}
                  <ArrowRight />
                </Button>
              </form>

              <p id="form-status" className={`mt-3 text-[13px] ${statusColor} status ${statusClass}`} role="status">
                {statusText}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}