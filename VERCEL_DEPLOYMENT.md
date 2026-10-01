# Vercel deployment

## Included production configuration

- `vercel.json` pins the Vite build command, `dist/public` output directory, SPA fallback, API-safe rewrites, and immutable caching for bundled assets.
- `api/contact.ts` is the Vercel serverless function for the contact form.
- `client/public/assets/editorial-sculpture.jpg` is bundled in the repository; the site does not depend on Manus storage or a local filesystem path.
- The HTML shell does not include unresolved analytics placeholders.

## Deploy with Vercel

### Option 1: Vercel dashboard

1. Import the repository into Vercel.
2. Keep the detected framework as **Vite**.
3. Confirm the build command is `pnpm vite build` and the output directory is `dist/public`.
4. Add the variables listed in the **Environment variable template** section below in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_EMAIL`
   - `RESEND_FROM_EMAIL`
5. Deploy to Preview, test the contact form, then promote to Production.

### Option 2: Vercel CLI

```bash
pnpm install --frozen-lockfile
pnpm vite build
pnpm dlx vercel --prod
```

## Local production verification

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm build
pnpm vite build
```

The `pnpm vite build` command is the Vercel build path. The existing `pnpm build` command remains available for the full local Express preview bundle.

## Contact form notes

The form requires a valid Resend API key and a sender address accepted by Resend. Use a verified domain sender for production email delivery. Secrets must be added in Vercel’s environment settings and must never be committed to Git.

## Environment variable template

Set these in Vercel; do not commit a `.env` file:

```text
RESEND_API_KEY=re_your_resend_api_key
CONTACT_EMAIL=you@example.com
RESEND_FROM_EMAIL=Portfolio <onboarding@resend.dev>
```
