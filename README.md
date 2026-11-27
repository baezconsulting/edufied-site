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

Optional repo variable `FTP_SERVER_DIR` if the FTP login doesn't land in the site root (e.g. `/site1/`). Defaults to `./`.
