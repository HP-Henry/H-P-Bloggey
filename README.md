# H/P Bloggey

## Vercel
Choose Next.js framework preset and redeploy `main`; Vercel runs `npm run build`.

## Supabase setup (required)
Run both SQL files, in order, from `supabase/migrations/` in Supabase SQL Editor. The first creates blogs/posts and password-protected private blogs. The second enables categories, likes/favourites, member dashboard counts, column-restricted blog listing (so password hashes cannot be selected), and verified-email database checks.

Enable email confirmation in Supabase Auth. Create and confirm a test account before expecting creation or posting to work. Private blog posts are returned only after an authenticated visitor supplies the blog password; stored blog passwords are bcrypt hashes.

The signup includes a small arithmetic check and a hidden honeypot field as makeshift bot friction. This is not strong anti-bot protection and can be bypassed; enable Cloudflare Turnstile for production if available.

## Vercel variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

The previous code expected Turnstile variables; the current form uses the makeshift human check so sign-up does not require Turnstile configuration. Configure provider email redirects in Supabase Auth URL Configuration to match the deployed Vercel domain.
