import { useEffect, useRef, useState } from 'react'
import { cta, recaptchaSiteKey, contactEndpoint } from '../site.js'

const field =
  'w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none'

// Loads Google reCAPTCHA v2 (the visible "I'm not a robot" checkbox) once.
function loadRecaptcha() {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha)
  if (!window.__recaptchaPromise) {
    window.__recaptchaPromise = new Promise((resolve, reject) => {
      window.__onRecaptchaLoad = () => resolve(window.grecaptcha)
      const s = document.createElement('script')
      s.src = 'https://www.google.com/recaptcha/api.js?onload=__onRecaptchaLoad&render=explicit'
      s.async = true
      s.onerror = reject
      document.head.appendChild(s)
    })
  }
  return window.__recaptchaPromise
}

export default function Contact({ interest = 'EDIS' }) {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const box = useRef(null)
  const widget = useRef(null)

  useEffect(() => {
    if (!recaptchaSiteKey || !box.current) return
    let cancelled = false
    loadRecaptcha()
      .then((g) => {
        if (!cancelled && widget.current === null) {
          widget.current = g.render(box.current, { sitekey: recaptchaSiteKey, theme: 'dark' })
        }
      })
      .catch(() => setError('The reCAPTCHA could not load. Please refresh the page.'))
    return () => {
      cancelled = true
    }
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!recaptchaSiteKey) {
      setStatus('unconnected')
      return
    }
    const token = widget.current !== null ? window.grecaptcha.getResponse(widget.current) : ''
    if (!token) {
      setError('Please check the “I’m not a robot” box.')
      return
    }

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const res = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, recaptchaToken: token }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.ok) throw new Error(json.error || 'Something went wrong. Please try again.')
      form.reset()
      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setError(err.message)
    } finally {
      if (widget.current !== null) window.grecaptcha.reset(widget.current)
    }
  }

  return (
    <section id="contact" className="bg-indigo px-6 py-20 text-white lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-4xl leading-[1.1] font-medium sm:text-5xl">{cta.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-[#e1e3f4]">{cta.body}</p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Name
            <input name="name" required maxLength={120} autoComplete="name" className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Email
            <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold sm:col-span-2">
            District or organization
            <input name="organization" maxLength={200} autoComplete="organization" className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold sm:col-span-2">
            Interested in
            <select name="interest" className={`${field} [&>option]:text-ink`} defaultValue={interest}>
              <option>EDIS</option>
              <option>CALPADS Rules Validation Tool</option>
              <option>Veda</option>
              <option>Balanced Classroom Generator</option>
              <option>Services</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold sm:col-span-2">
            Message
            <textarea name="message" rows="4" maxLength={5000} className={field} />
          </label>

          {/* Honeypot: hidden from people, bots tend to fill it. */}
          <label aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            Leave this empty
            <input name="company_website" tabIndex={-1} autoComplete="off" />
          </label>

          <div ref={box} className="min-h-[78px] sm:col-span-2" />

          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="rounded-full bg-yellow px-8 py-4 font-semibold text-ink transition-colors hover:bg-white disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Contact Us'}
            </button>
            <p role="status" className="text-sm text-[#e1e3f4]">
              {status === 'sent' && 'Thanks! We’ll be in touch soon.'}
              {status === 'unconnected' && 'This form isn’t connected yet.'}
              {error}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
