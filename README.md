# AKA TECH V2.0 — design revision

Astro 5 / TypeScript. Existing routes and official logo assets retained. Install dependencies with `npm install`, then `npm run dev`. Build with `SITE_URL=https://your-confirmed-domain npm run build`. Commit the reviewed lockfile. Serve dist/ using NGINX.

## Contact email
The server sends inquiries to info@akatech.com.mm. Configure SITE_URL (exact public HTTPS origin), SMTP_HOST, SMTP_PORT (587 or 465), SMTP_USER, SMTP_PASS, CONTACT_FROM (authorized sender), optionally CONTACT_PORT (3001). Never commit credentials. Run `npm run contact` with these environment variables under a restricted service account. Proxy /api/contact to 127.0.0.1:3001. For local development the Astro proxy forwards this route to port 3001; set SITE_URL=http://localhost:4321 for the contact server. Static hosting alone cannot send mail. Verify SMTP delivery and privacy/retention, TLS, rate limits and abuse controls before publishing. Backend rate limit is shared behind a reverse proxy; configure per-client limits at NGINX.

## Revision notes
Digital circuit animation with pointer spotlight, removed body logo marks, circular favicon, aligned content containers, About page and navigation order, hover disclosure menus, differentiated card illustrations, technology platform lists, and simplified template expressions. Vision and mission from Company Profile. No new dependencies. Version remains 2.0.0.

## Validation and limitations
Dependency installation blocked by DNS resolution of npm registry in authoring environment. Astro compiler/build and browser tests not completed; UnknownCompilerError cannot be confirmed resolved without the original stack trace and successful build. SMTP delivery not tested. Privacy notice remains draft. Review mobile, keyboard, reduced motion, contrast, all 17 routes and 404, SEO, Lighthouse and contact delivery before deployment. No measured performance or accessibility claims. Techbot review required.
