# Ejajulla Khan Portfolio — Vercel Deployment

## Deploy
1. Upload this project to a GitHub repository.
2. In Vercel, import that repository.
3. Vercel will use the included `vercel.json`.
4. The Vite site builds to `dist/public`.
5. The `/api/contact` endpoint is provided by `api/contact.ts`.

## Contact form
For the contact form to send email, add these Vercel Environment Variables:
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `CONTACT_EMAIL`

After adding/changing environment variables, redeploy the project.

## Build configuration
- Install: `pnpm install --frozen-lockfile`
- Build: `pnpm vite build`
- Output: `dist/public`
