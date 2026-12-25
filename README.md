# NearMART Frontend

React (Create React App) frontend for NearMART, deployed on Vercel.

## Requirements
- Node.js 20+ (LTS recommended)

## Local Setup

```bash
npm ci
cp .env.example .env
# Ensure .env contains: REACT_APP_API_URL=http://localhost:5000
npm start
```

On Windows PowerShell (if `npm.ps1` is blocked by execution policy), use `npm.cmd`:

```powershell
npm.cmd ci
Copy-Item .env.example .env
npm.cmd start
```

## Environment Variables

See `.env.example`:
- `REACT_APP_API_URL` — backend API base URL with no trailing slash:
  - Locally: `http://localhost:5000`
  - On Vercel: `/backend` (proxied same-origin to `https://nearmart-backend-1.onrender.com` via `vercel.json` so session cookies are first-party and work even when browsers block third-party cookies)

> `.env` is gitignored and must not be committed. Configure `REACT_APP_API_URL` directly in Vercel Project Settings → Environment Variables.

## Scripts
- `npm start` — start development server (`http://localhost:3000`)
- `npm test -- --watchAll=false` — run tests once
- `npm run build` — build production bundle into `build/`

## Deployment (Vercel)
- Framework Preset: Create React App
- Build Command: `npm run build`
- Output Directory: `build`
- SPA routing rewrite is configured in `vercel.json`.
