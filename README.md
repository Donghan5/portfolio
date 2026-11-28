# Portfolio

Donghan Kim's personal site presents his projects, experience, skills, and contact details. [Live site](https://donghank.website)

## Local development

Use Node.js 22.

```sh
cd frontend
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` from `frontend/` to verify changes. GitHub Actions runs the same checks.

## Content and deployment

Update portfolio data in `frontend/src/content/`. The Vercel project uses `frontend/` as its root and serves the Vite build from `dist/`.
