# H/P Bloggey setup notes

## Supabase schema required

Run `supabase/migrations/202612020001_private_blogs.sql` in the Supabase SQL Editor before using blogs. It creates row-level security policies, posts, owner-only publishing, password-hashed private blogs, and an RPC to unlock a private blog for authenticated visitors. Private blog post bodies are returned only after the password succeeds; passwords are stored as bcrypt hashes and never returned to the browser.

## Required Vercel variables

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (publishable/anon key)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY` (secret, server-only)

Enable Supabase email confirmation and configure the production redirect URL in Supabase Auth URL Configuration. Email confirmation is enforced by Supabase Auth and verified-email database checks. Configure a Cloudflare Turnstile site/widget for your domain and put the site key and secret into Vercel. Without those Turnstile keys, sign-up intentionally fails closed.

The account dashboard shows email status and personal blog counts; authenticated users can create blogs and publish to their own blogs after email verification. Private blogs are discoverable to signed-in users and require the password to read posts.

No admin password is embedded in client code. Do not reuse credentials disclosed in conversation. Review the legal pages before launch. The database migration is a prerequisite; deploying code without it shows a database setup error.
