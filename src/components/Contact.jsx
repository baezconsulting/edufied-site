import { useState } from 'react'
import { cta, formspreeId } from '../site.js'

const field =
  'w-full rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-white placeholder:text-white/60 focus:border-white focus:outline-none'

export default function Contact({ interest = 'EDIS' }) {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    if (!formspreeId) {
      setStatus('unconnected')
      return
    }
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('Request failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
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
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold">
            Email
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold sm:col-span-2">
            District or organization
            <input name="organization" autoComplete="organization" className={field} />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold sm:col-span-2">
            Interested in
            <select name="interest" className={`${field} [&>option]:text-ink`} defaultValue={interest}>
              <option>EDIS</option>
              <option>CALPADS Rules Validation Tool</option>
              <option>Veda</option>
              <option>Services</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-semibold sm:col-span-2">
            Message
            <textarea name="message" rows="4" className={field} />
          </label>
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
              {status === 'error' && 'Something went wrong. Please try again.'}
              {status === 'unconnected' && 'This form isn’t connected yet.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
