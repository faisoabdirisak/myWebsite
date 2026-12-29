# Publishing the portfolio

Build from the portfolio directory with npm run build and publish dist.

## Contact

On Netlify, enable form detection and configure notifications for the contact form. The included netlify.toml enables the Netlify submission path at build time. Check a real submission in the Forms dashboard after deploying.

On Vercel or another host, set VITE_FORM_ENDPOINT to a verified public form submission URL that accepts URL-encoded fields and returns an HTTP error for failed submissions. Redeploy after changing build variables. Without a configured endpoint, visitors send their draft through their own email app.

Never put private keys in VITE_ variables.

## Domain and social preview

Connect a domain you control in the hosting dashboard, apply the DNS records provided by the host, then set VITE_SITE_URL to the full HTTPS origin and rebuild. Verify the social.jpg preview and the downloadable PDF on the production domain.
