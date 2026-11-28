# Dhanlaxmi RO

A responsive React 19 + Tailwind CSS 4 website for water purifier sales and service enquiries. Built with Vite.

## Run locally

```powershell
# From the project root, terminal 1:
cd backend
npm.cmd install
npm.cmd run dev
# From the project root, terminal 2:
cd frontend
npm.cmd install
npm.cmd run dev
```

## Production build

```powershell
npm.cmd run build
cd ../backend
npm.cmd install
npm.cmd start
```

## Included

- Responsive navigation and mobile menu
- Home and commercial product filters
- Repair, filter replacement, installation and maintenance enquiry options
- Accessible native dialog, required fields and Indian mobile number validation
- Direct enquiry emails through a backend Nodemailer API and downloadable enquiry text
- Expandable FAQs, reduced-motion support and custom branding

## Business information to connect

The product catalogue uses clearly marked illustrative models. Replace the `products` data in `src/data/catalogue.js` with the actual inventory and verified specifications. The supplied phone, email and Khora Bisal, Jaipur address are configured in `src/business.js`. Confirm additional service areas and prices before launch. WhatsApp uses the supplied contact number; postcode and business hours remain unset until provided.

Production enquiry forms post to `https://api.dhanlaxmiro.services/api/enquiries`. In local development, forms post to `/api/enquiries` and Vite proxies to that same live API without forwarding the local Origin header. Production still requires the updated CORS backend to be deployed. The public `VITE_API_URL` variable overrides the backend origin; set it to `http://localhost:3001` to test against a local backend. Restart Vite or rebuild after changing it. The backend validates the details and sends email to dhanlaxmiroo@gmail.com using Gmail SMTP. Success is displayed only after SMTP accepts the email. An enquiry does not confirm an appointment. Direct call links use +917742612442.

For static hosting, upload the complete `dist/` directory so every generated route has its own `index.html`. Apache hosts also need the included `.htaccess` and `AllowOverride` enabled. Nginx configuration in `../deploy/nginx.conf` resolves direct page URLs and refreshes to their generated HTML. Unknown URLs retain the custom 404 page.

## Visual asset

`public/images/purifier-hero.png` was created with the built-in image generation tool for this website. It is an illustrative visual, not a photograph of actual inventory.

Generation prompt: Premium reverse osmosis water purifier website hero photograph, landscape 1536x1024. A photorealistic modern white and midnight navy blue wall mounted domestic water purifier, softly rounded rectangular white housing, deep navy glossy central glass panel, tiny subtle cyan indicator, elegant chrome dispensing tap and a clear glass of water below. Pale stone kitchen counter, airy modern kitchen, pale aqua daylight, leafy plant at far right, soft photographic shadows. Product at right center, entirely visible. No people, text, branding, logos or watermarks.

## Jaipur SEO

The production build pre-renders eight pages with unique metadata, structured data and internal service links. Images use responsive WebP variants; fonts are self-hosted.

```powershell
npm.cmd run build
npm.cmd run seo:check
```

Configure the real domain and verified public business details using `.env.example` before deployment. Canonical URLs, absolute sharing URLs and sitemap.xml are generated when the real HTTPS domain is set. LocalBusiness markup uses the owner-supplied address and phone; an unknown postcode is omitted. See [the SEO launch guide](docs/SEO-LAUNCH.md) for hosting, 404 responses, Search Console, Google Business Profile and the remaining enquiry integration.

The content data now lives in `src/content.js`; SEO output is managed in `src/seo.js`. Generated HTML is in `dist/`. The Node server serves these pages and the email API, returning 404 for unknown routes.

## Email backend

Requires Node.js 22 or newer. The owner-supplied Gmail credentials are configured locally in ignored `../backend/.env`. Use `../backend/.env.example` as a template on another machine, and enter a Gmail app password in `SMTP_PASS`. Never put credentials in a `VITE_` variable or copy `.env` to a public directory.

From `../backend`, `npm.cmd run email:verify` checks SMTP authentication without sending an email. `npm.cmd test` checks request validation, wildcard CORS, preflight requests, rate limits, refreshed page routes and SMTP failure handling using a fake mailer.

Development uses two terminals: `npm.cmd run dev` in `../backend` and `npm.cmd run dev` in this frontend folder. Vite forwards `/api` to port 3001. Keep PORT=3001 for this default proxy.

For production, the API allows all origins. Set `VITE_API_URL=https://api.dhanlaxmiro.services` in the frontend environment, run `npm.cmd run build` in `frontend`, then `npm.cmd start` in `backend`. The Node server serves both `dist/` and `/api/enquiries`. Set PORT to the host's assigned port. If a trusted reverse proxy is used, set `TRUST_PROXY_HOPS` to the exact number of trusted hops so rate limiting uses customer IPs. Do not enable it on a directly exposed server. Rate limits are kept in memory; multiple instances require a shared store or gateway rate limit.

If using separate static hosting, configure that host to reverse-proxy `/api/` to this running Node backend. Uploading only `dist/` does not provide email functionality. Gmail SMTP port 465 must be reachable from the backend host.

Requests cannot choose the sender or recipient. The backend sends HTML and plain-text enquiries only to ENQUIRY_TO (default SMTP_USER), with up to five submissions per IP per 15 minutes. No customer email field is collected, so acknowledgements appear on screen rather than being emailed to customers.

Implementation follows the [official Nodemailer SMTP documentation](https://nodemailer.com/smtp/).

## Frontend structure

`src/App.jsx` composes the shared layout and selects the page. `src/pages/` contains home and not-found pages; `src/components/` contains shared UI, the service landing page and enquiry dialog. Homepage sections live in `src/components/home/`. Product and service catalogue data lives in `src/data/catalogue.js`; page content remains in `src/content.js`. The hooks in `src/hooks/` manage enquiries, section navigation and mobile menu behavior.

## Booking email design

Service bookings and other enquiries use the branded HTML notification in `../backend/templates/enquiry-email.js`, with a plain-text alternative. The notification includes an enquiry reference, India-local receipt time, requirement, customer details and notes, plus Call and WhatsApp links. Customer content is HTML-escaped. Delivery goes to the configured business inbox; no customer email is collected.

From `../backend`, run `npm.cmd run email:preview` to generate `backend/.qa/email-preview.html` with sample details. Open that file in a browser to review the design. This preview command sends no email. Both the backend (`npm.cmd run dev` in `backend`) and frontend (`npm.cmd run dev` in `frontend`) must be running during development.

## SEO verification

The configured public origin is https://dhanlaxmiro.services. Run `npm.cmd run seo:check` after building to validate metadata, schema, image dimensions, canonical URLs, sitemap and internal links. Run `npm.cmd run seo:live` after deploying to verify the public site. The backend serves permanent URL redirects, compression, cache policies and real 404 responses using the generated `dist/.site-meta.json` manifest. See [SEO launch guide](docs/SEO-LAUNCH.md) for remaining Search Console and Business Profile steps.

## Website motion

The frontend uses Framer Motion with `LazyMotion`/`domMax` and a shared `MotionConfig` in `src/motion/`. Scroll reveals are registered after hydration, keeping pre-rendered content visible without JavaScript. Card gestures, product-filter transitions, FAQ height transitions, menu/dialog entrances and a scroll progress accent use the shared motion settings. System reduced-motion preferences disable movement and the progress accent. Existing native dialog focus handling and the 3-second post-enquiry redirect are retained.

Validation: production build, lint and SEO checks; mobile layouts at five viewport widths; browser checks with standard/reduced motion for navigation, FAQ, filter changes and a mocked successful enquiry. No email was sent by these browser checks.

Motion refinement: hero content and card groups now reveal in sequence; the hero image and floating information card have subtle scroll depth. The header gains a translucent elevated surface on scroll. Product and service cards have mouse-following gold light, service cards use a refined numbered design, and mobile menu links reveal in sequence. Decorative movement/glow is disabled for reduced motion. Shared implementation stays in `src/motion/`; service cards are in `src/components/ServiceCard.jsx`.

Interaction polish: native menu/enquiry dialogs now finish a short Framer Motion exit before closing, preserving native focus restoration. Modal scroll locking remains active during the exit. Product tabs share an animated active surface and cards animate their positions on filter changes. Reduced-motion users receive immediate open/close behavior. Browser checks verified repeated Escape closes, focus and scrolling restoration, rapid filter changes and the existing 3-second post-success redirect using mocked delivery.

Page navigation polish: `src/motion/usePageTransitions.js` adds a short fade before ordinary same-origin public-page navigation, while preserving real documents and browser history. Existing section-scroll links, modified/new-tab clicks, downloads, external links and contact actions retain native behavior. A fallback prevents animation failures from blocking navigation, and browser-history restores clear transient visual state. Up to four public destinations can be prefetched on hover/focus; data-saver/slow-connection users are excluded. Reduced-motion users retain ordinary navigation.

Framer Motion features now load from a separate chunk after hydration. The latest production build main JavaScript is about 127 KB gzipped, compared with about 146 KB before feature splitting; the separate animation-feature chunk is about 21 KB gzipped. This is a bundle measurement, not a measured production speed or Core Web Vitals score. Deploy the complete assets directory atomically to keep dynamic chunk URLs available.
#   d h a n l a x m i R o - f r o n t e n d  
 #   d h a n l a x m i R o - f r o n t e n d  
 