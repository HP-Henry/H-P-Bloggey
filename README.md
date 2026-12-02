# H/P Bloggey

H/P Bloggey is a static JavaScript website that can be deployed to Vercel using the included `vercel.json` configuration. Import the GitHub repository into Vercel; no build command is required for the current static files.

## Included improvements

- Vercel static-site configuration and baseline response headers.
- Twenty browser-selectable colour schemes, including **H/P Original**.
- Terms and Conditions and Privacy Policy pages.
- A signup honeypot as a lightweight spam signal. This is **not** CAPTCHA and is not sufficient bot protection for a public production service.
- A visible notice explaining that seeded posts/accounts are automated sample content, not verified real-user posts.

## Production readiness and security limitations

The existing application is a browser-only `localStorage` app. It does not have a trusted server, database, verified email flow, server-side authorization, secure password storage, or persistent cross-device accounts. The existing admin login and moderation behavior run in client-side JavaScript and therefore cannot be treated as secure. A password embedded in frontend code is public to every visitor. Do not deploy the current account/admin functionality for real users or put the requested admin password in source code; if a real credential has been used or committed, rotate it.

The requested email verification, robust bot checks (for example, CAPTCHA/Turnstile verification on a server), private-blog password enforcement, account blocking/deletion, blogging restrictions, and trustworthy admin analytics require a backend and persistent database. They have **not** been represented as securely implemented by this static-site change. Before enabling real registrations, choose and configure a backend/auth provider, move admin authorization and moderation to server-side endpoints with role checks, store password hashes (never plaintext), and apply database access policies. Use provider environment variables/secrets in Vercel; never ship service-role keys or admin credentials to the browser.

The legal pages are a starter draft, not legal advice. Review them for the actual operator, contact details, applicable jurisdiction, data retention, age limits, and configured providers before launch. The privacy notice deliberately discloses current browser-only storage limitations.
