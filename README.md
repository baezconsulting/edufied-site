# Edufied website

New site combining edufied.com and edis.io. React + Vite + Tailwind CSS + Motion. Static site, no database.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Deploy to SmarterASP.NET

Deployment is automatic: every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and uploads `dist/` to SmarterASP.NET over FTPS using lftp. Old build files in `assets/` are removed; nothing else on the server is deleted. You can also run it by hand from the repo's **Actions** tab.

Required GitHub repo secrets (Settings → Secrets and variables → Actions):

- `FTP_HOST` – FTP host from the SmarterASP control panel (e.g. `winXXXX.site4now.net`)
- `FTP_USERNAME` (or `FTP_USER`) / `FTP_PASSWORD` – the site's FTP account

## Contact form (SendGrid + reCAPTCHA)

The form posts to `/api/contact.js`, a small Node script (no dependencies) that SmarterASP runs through iisnode. It verifies Google reCAPTCHA v3 and sends the message through SendGrid. The deploy writes the keys into `api/config.json` on the server; `api/web.config` blocks downloading it, and it is never committed.

Secrets:
- `SENDGRID_API_KEY` – SendGrid API key with Mail Send permission only
- `RECAPTCHA_SECRET_KEY` – reCAPTCHA v3 secret key

Variables:
- `RECAPTCHA_SITE_KEY` – reCAPTCHA v3 site key (public)
- `CONTACT_FROM` – optional, verified SendGrid sender (default `noreply@edufied.com`)
- `RECAPTCHA_MIN_SCORE` – optional, 0.0–1.0 cutoff for v3 scores (default `0.5`); raise it if spam gets through, lower it if real people are blocked
- `CONTACT_TO` – optional, where submissions go; separate several with commas (default `support@edufied.com`)

Optional repo variable `FTP_SERVER_DIR` if the FTP login doesn't land in the site root (e.g. `/site1/`). Defaults to `./`.
