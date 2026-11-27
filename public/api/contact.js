// Contact form endpoint: POST /api/contact.js
// Runs on SmarterASP under IIS + iisnode. Plain CommonJS with only built-in modules,
// so nothing needs installing on the server.
//
// Settings come from config.json beside this file. The deploy workflow writes it from
// GitHub secrets/variables; it is never committed, and web.config blocks downloading it.
//   sendgridApiKey   SendGrid API key (Mail Send permission only)
//   recaptchaSecret  Google reCAPTCHA v3 secret key
//   recaptchaMinScore optional, 0.0-1.0 (default 0.5); lower scores are rejected
//   from             verified SendGrid sender, e.g. "Edufied Website <noreply@edufied.com>"
//   to               recipient(s), comma-separated

const http = require('http')
const https = require('https')
const path = require('path')
const fs = require('fs')

function loadConfig() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'config.json'), 'utf8'))
  } catch {
    return {}
  }
}

function postJson(url, payload, headers) {
  return new Promise((resolve, reject) => {
    const body = typeof payload === 'string' ? payload : JSON.stringify(payload)
    const req = https.request(
      url,
      { method: 'POST', headers: { 'Content-Length': Buffer.byteLength(body), ...headers }, timeout: 15000 },
      (res) => {
        let data = ''
        res.on('data', (c) => (data += c))
        res.on('end', () => resolve({ status: res.statusCode, body: data }))
      },
    )
    req.on('timeout', () => req.destroy(new Error('timeout')))
    req.on('error', reject)
    req.end(body)
  })
}

// reCAPTCHA v3: valid token, our action, and a score at or above the cutoff.
async function verifyRecaptcha(secret, token, ip, minScore) {
  const form = new URLSearchParams({ secret, response: token, remoteip: ip || '' }).toString()
  const res = await postJson('https://www.google.com/recaptcha/api/siteverify', form, {
    'Content-Type': 'application/x-www-form-urlencoded',
  })
  try {
    const r = JSON.parse(res.body)
    return r.success === true && r.action === 'contact' && typeof r.score === 'number' && r.score >= minScore
  } catch {
    return false
  }
}

// Strip line breaks from single-line fields and cap their length.
const line = (v, max) => String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max)
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

function send(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(obj))
}

http
  .createServer(async (req, res) => {
    // TEMPORARY diagnostics: GET /api/contact.js?diag=1 checks outbound HTTPS to Google and
    // SendGrid (SendGrid call is read-only: lists the key's permission scopes). Sends no email
    // and returns only status codes and timings. Remove once the form is confirmed working.
    if (req.method === 'GET' && /[?&]diag=1\b/.test(req.url || '')) {
      const cfg = loadConfig()
      const probe = async (fn) => {
        const t = Date.now()
        try {
          const r = await fn()
          return { status: r.status, ms: Date.now() - t }
        } catch (e) {
          return { error: String(e && e.message), ms: Date.now() - t }
        }
      }
      const getJson = (url, headers) =>
        new Promise((resolve, reject) => {
          const r = https.request(url, { method: 'GET', headers, timeout: 15000 }, (rs) => {
            rs.resume()
            rs.on('end', () => resolve({ status: rs.statusCode }))
          })
          r.on('timeout', () => r.destroy(new Error('timeout')))
          r.on('error', reject)
          r.end()
        })
      return send(res, 200, {
        node: process.version,
        configKeys: Object.keys(cfg).filter((k) => cfg[k]),
        google: await probe(() =>
          postJson('https://www.google.com/recaptcha/api/siteverify', 'secret=x&response=x', {
            'Content-Type': 'application/x-www-form-urlencoded',
          }),
        ),
        sendgrid: await probe(() =>
          getJson('https://api.sendgrid.com/v3/scopes', { Authorization: `Bearer ${cfg.sendgridApiKey || ''}` }),
        ),
      })
    }

    if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'Method not allowed' })

    let raw = ''
    req.on('data', (c) => {
      raw += c
      if (raw.length > 20000) req.destroy()
    })
    req.on('end', async () => {
      const cfg = loadConfig()
      if (!cfg.sendgridApiKey || !cfg.recaptchaSecret || !cfg.from || !cfg.to) {
        return send(res, 503, { ok: false, error: 'Form is not configured yet.' })
      }

      let f
      try {
        f = JSON.parse(raw)
      } catch {
        return send(res, 400, { ok: false, error: 'Invalid request.' })
      }

      // Honeypot: real visitors never fill this hidden field.
      if (f.company_website) return send(res, 200, { ok: true })

      const name = line(f.name, 120)
      const email = line(f.email, 200)
      const organization = line(f.organization, 200)
      const interest = line(f.interest, 80)
      const message = String(f.message || '').trim().slice(0, 5000)

      if (!name || !isEmail(email)) return send(res, 400, { ok: false, error: 'Please enter your name and a valid email.' })

      const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim()
      try {
        const minScore = Number.isFinite(Number(cfg.recaptchaMinScore)) ? Number(cfg.recaptchaMinScore) : 0.5
        if (!(await verifyRecaptcha(cfg.recaptchaSecret, String(f.recaptchaToken || ''), ip, minScore))) {
          return send(res, 400, {
            ok: false,
            error: 'We couldn’t verify your submission. Please try again, or email us at support@edufied.com.',
          })
        }

        const to = String(cfg.to)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .map((address) => ({ email: address }))
        const fromMatch = String(cfg.from).match(/^\s*(.*?)\s*<([^>]+)>\s*$/)
        const from = fromMatch ? { name: fromMatch[1], email: fromMatch[2] } : { email: String(cfg.from).trim() }

        const text = [
          `Name: ${name}`,
          `Email: ${email}`,
          `District or organization: ${organization || '-'}`,
          `Interested in: ${interest || '-'}`,
          '',
          message || '(no message)',
        ].join('\n')

        const sg = await postJson(
          'https://api.sendgrid.com/v3/mail/send',
          {
            personalizations: [{ to }],
            from,
            reply_to: { email, name },
            subject: line(`Website inquiry: ${interest || 'General'} - ${name}`, 200),
            content: [{ type: 'text/plain', value: text }],
          },
          { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.sendgridApiKey}` },
        )
        if (sg.status >= 200 && sg.status < 300) return send(res, 200, { ok: true })
        return send(res, 502, { ok: false, error: 'Could not send right now. Please try again later.' })
      } catch {
        return send(res, 502, { ok: false, error: 'Could not send right now. Please try again later.' })
      }
    })
  })
  .listen(process.env.PORT)
