# SEO implementation and launch ? Dhanlaxmi RO

Website: https://dhanlaxmiro.services
Implementation review: 27 November 2026.

## Implemented

- Eight pre-rendered indexable pages: home, sales, servicing, repair, filter replacement, installation, AMC and contact. Their content is available without JavaScript.
- Unique Jaipur-focused titles, descriptions and one H1 per page. Dedicated service content, relevant FAQs, breadcrumbs and crawlable links connect the pages.
- Accurate contact-page instructions for direct form submission; complete service address collected in the booking form. No invented prices, stock, ratings, guarantees or certifications.
- Absolute self-canonical URLs for the main pages. Homepage section aliases share the home canonical and are excluded from the sitemap.
- HTTPS domain configured in src/business.js and local public environment configuration.
- LocalBusiness, WebSite, WebPage, ContactPage, Service, ItemList and BreadcrumbList JSON-LD with linked entity IDs. Public phone, email and address agree with visible contact information.
- Separate branded 1200 ? 630 social images for all eight pages with Open Graph and Twitter metadata and image descriptions.
- Sitemap.xml uses only the canonical indexable pages. Robots.txt allows website content and excludes the API. Missing pages return HTTP 404 with noindex; private build metadata is not publicly served.
- Permanent redirects consolidate HTTP/www on the configured public domain and index.html/trailing-slash aliases. Localhost remains usable for development.
- Gzip compression for textual responses, year-long immutable caching for hashed build assets, revalidation for HTML and one-day caching for unversioned files.
- Responsive optimized WebP hero images, image dimensions, high-priority hero loading, local fonts with swap and build-generated font preloads.
- Optional Search Console verification token and public staging noindex configuration.

## Verification completed locally

1. Production build and source lint.
2. SEO checks: all 8 pages, unique titles/descriptions, single H1, canonical URLs, JSON-LD relationships, social image dimensions, 214 internal links, sitemap, robots and section-alias canonical URLs.
3. Ten backend tests covering enquiry validation, rate limits, template escaping, public-page responses, permanent redirects, canonical host, 404, gzip and asset caching.
4. Headless browser: all eight pages hydrate without runtime errors at a 390px mobile viewport, no horizontal overflow, service content works with JavaScript disabled, and booking dialog still opens. No email was sent by these checks.

Local checks do not measure production Google rankings, real-user Core Web Vitals or Google's final indexing decisions.

## Live domain finding

On 27 November 2026, a read-only request to https://dhanlaxmiro.services returned HTTP 200 with a 114-character HTML page that uses JavaScript to redirect to /lander. It did not contain the Dhanlaxmi RO website content, a title or canonical metadata. The live SEO check therefore failed. Connect the domain to the intended website hosting and deploy this build before submitting URLs for indexing. This work updated local project files; it did not change DNS, hosting or Search Console.

## Deploy

1. Install dependencies in frontend and backend.
2. Confirm frontend .env.local has VITE_SITE_URL=https://dhanlaxmiro.services and VITE_ALLOW_INDEXING=true. These are public settings. Keep SMTP secrets in backend/.env only.
3. Run npm.cmd run build in frontend, then npm.cmd run seo:check.
4. Deploy the complete frontend/dist directory, including the hidden .site-meta.json file, alongside backend. This manifest keeps the server's URL redirects consistent with the built pages.
5. In backend, configure ALLOWED_ORIGINS to include https://dhanlaxmiro.services and set the host-assigned PORT. Run npm.cmd start. The backend serves the website and /api together.
6. Point DNS and TLS at the hosting service for both dhanlaxmiro.services and www.dhanlaxmiro.services. The server redirects www to the bare HTTPS host. DNS and certificate provisioning are hosting tasks and have not been performed by this code change.
7. Behind a trusted reverse proxy, set TRUST_PROXY_HOPS to its exact trusted hop count so HTTPS detection and customer-IP rate limits work correctly. An incorrect proxy configuration can cause redirect loops. The proxy must send the original Host and protocol correctly.
8. Run npm.cmd run seo:live in frontend after deployment. This verifies the public domain, all pages, images, sitemap, robots, permanent redirects and a missing-page 404.

If using separate static hosting, replicate the server's redirects, cache/compression rules and 404 status handling there, and reverse-proxy /api to the backend. Merely uploading static files does not connect the booking API. Rebuild after changing frontend environment values and restart the backend after replacing the build manifest.

## Search Console and local business setup still required

- Verify domain ownership in Google Search Console. Use a DNS verification record, or place the supplied HTML verification token in VITE_SEARCH_CONSOLE_VERIFICATION and rebuild. No verification token has been supplied.
- Submit https://dhanlaxmiro.services/sitemap.xml, then inspect the homepage and key service URLs. Indexing must be evaluated on the deployed site.
- Verify or update the real Google Business Profile with the consistent name, phone, website, category and address/service-area model. Add its verified Maps URL to VITE_BUSINESS_MAPS_URL. No verified Maps profile link has been supplied.
- Add accurate public opening hours, postcode, real product inventory, actual shop/service photos and warranty/price information when provided. Do not invent these details.
- Check the deployed site using PageSpeed Insights and Rich Results Test. Monitor field Core Web Vitals and Search Console performance after traffic begins.
- Request honest reviews from actual customers without inventing ratings. Keep public business details consistent across legitimate listings.

For public staging sites set VITE_ALLOW_INDEXING=false and rebuild. The build emits noindex pages, disallows crawling and omits sitemap.xml. Use access controls as well if preview content must remain private.

## Sources

- Google SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google JavaScript SEO: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- Google canonical URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google LocalBusiness data: https://developers.google.com/search/docs/appearance/structured-data/local-business
- LCP guidance: https://web.dev/articles/optimize-lcp

This implementation does not guarantee first position, a rich result or indexing. Results also depend on search competition, business relevance, location, reputation and the deployed website.

## Near-me search intent

The service, repair and installation pages now include their matching near-me query in a useful location-check section and unique meta description. Homepage FAQs answer the three corresponding questions. Existing Jaipur URLs remain canonical; no duplicate near-me landing pages or fabricated service locations were created. The installation query uses the correct spelling, "RO installation near me". Coverage is confirmed using the complete address and PIN code. Local ranking still depends on relevance, customer distance and business prominence, including the verified Business Profile; a keyword addition does not establish proximity or guarantee leads.
