# Greyline Web: website

Marketing site and lead-capture system for **Greyline Web**, a digital growth agency.
Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis.

## Quick start

```bash
npm install
cp .env.example .env.local     # fill in what you have; everything is optional for local dev
npm run dev                    # http://localhost:3000
```

In development, if no lead-delivery channel is configured, form submissions are **logged to the terminal** and the user sees a success message. In production the form returns a clear error instead, so leads are never silently lost.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run check` | Typecheck + lint + build |
| `npm run test:smoke` | Smoke tests against a running server (`BASE_URL=http://localhost:3000`) |

## Deploy (Vercel, recommended)

1. Push this folder to a private GitHub repository.
2. In Vercel: **Add New → Project → Import** the repo. Framework is detected automatically.
3. Add the environment variables from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, and one lead channel).
4. Deploy, then add your domain under **Settings → Domains**.
5. Submit `https://yourdomain/sitemap.xml` in Google Search Console.

Any Node 18.18+ host works (`npm run build && npm start`).

## Lead pipeline

`/api/enquiry` (server-side only):

1. Same-origin check, 20 KB size limit, rate limit (5 per 10 min per IP)
2. Spam traps: hidden honeypot field + minimum fill time
3. Validation with Zod (shared rules, field-level errors returned to the form)
4. Lead classification: score and tier A/B/C from email domain, budget, services and intent
5. Delivery to every configured channel: Resend email and/or signed webhook
6. First-touch attribution (UTM, gclid/fbclid, referrer, landing page) attached to every lead

**Suggested CRM flow:** webhook → Make/n8n → create/update contact in HubSpot, GoHighLevel or Zoho → tag by tier → auto-confirmation → assign owner → follow-up task → discovery call → proposal → onboarding.

> The rate limiter is in-memory. On multi-instance hosting, swap `src/lib/server/rate-limit.ts` for a shared store such as Upstash Redis.

## Analytics events

Pushed to `dataLayer` (GTM) or sent as GA4 events (gtag), only when an ID is configured:

| Event | Fired when |
| --- | --- |
| `generate_lead` | Enquiry form submitted successfully |
| `audit_request` | Growth-audit form submitted successfully, or audit CTA clicked |
| `discovery_call_click` | Any "Book a discovery call" link |
| `whatsapp_click` / `email_click` | Contact links |
| `cta_click` | Other primary CTAs (with `label`) |

Mark `generate_lead` and `audit_request` as conversions in GA4. Add a consent banner (e.g. Cookiebot, CookieYes) with Google Consent Mode before enabling analytics for UK/EU visitors.

## Editing content

All copy lives in `src/content/`:

- `services.ts`: the six departments and their detail pages
- `portfolio.ts`: the 23 client websites (Work page and homepage). Screenshots live in `/public/portfolio/`. Set `featured: true` to show one on the homepage, `show: false` to hide one.
- `pricing.ts`: website packages (`websitePackages`), growth retainers, inclusions, exclusions, FAQs. Set `fromAed` on a website package to show a price instead of "Quoted in 24h".
- `company.ts`: methodology, principles, technology list, **testimonials** (section stays hidden until you add genuine ones), audit areas

## Brand assets

`public/brand/`: vectorised from the supplied logo:

- `greyline-wordmark-{black,white}.svg|png`: primary / horizontal logo
- `greyline-mark-{black,white}.svg|png`: G monogram
- `greyline-vertical-{black,white}.svg`: stacked lockup
- `greyline-social-icon(.svg|.png|-light.svg)`: profile picture
- `src/app/icon.svg`, `apple-icon.png`, `favicon.ico`: favicons

## Selling Notion templates (Greyline Templates)

Shop pages live at `/templates` and `/templates/[slug]`. The whole
catalogue is one file: `src/content/templates.ts`, in exact build
order (`buildOrder` 1-10). All ten templates are built in Notion as monochrome graph dashboards and are in visual QA, status `"in-qa"`: Personal Finance, Lead CRM, Agency Operations, Client Onboarding, Website Project Planner, Content Calendar + AI Prompts, E-commerce Launch Planner, AI Automation Workflow Library, Greyline Starter Kit and The Greyline Bundle. None is sellable yet: waitlist only, launch prices to confirm, duplicate links and checkout not open. The old `/templates/invoice-finance-tracker` URL redirects to the flagship.

**To start selling a template:**

1. Create the product in Lemon Squeezy, Gumroad, Payhip or Stripe
   (Payment Links). Recommended: Lemon Squeezy or Gumroad, they handle
   global tax/VAT, receipts and instant delivery.
2. In the provider, set delivery to your Notion **duplicate link** plus
   the setup guide. Never put the duplicate link in this repo: it would
   be public. The checkout link is the only URL the site needs.
3. In `src/content/templates.ts`, set the real `price` (and
   `compareAt` if you want a strikethrough), paste the checkout link
   into `checkoutUrl`, and change `status` to `"live"`.
   Alternatively set the matching `NEXT_PUBLIC_TEMPLATE_CHECKOUT_*`
   env var in Cloudflare (see the map at the top of templates.ts);
   env wins and needs a redeploy to take effect.
4. Confirm the licence and refund wording in `templateFaqs`
   (templates.ts) and set a support email
   (`NEXT_PUBLIC_CONTACT_EMAIL`) before the first sale.
5. Push to `main`. Cloudflare deploys, the buy button switches from
   "Join the waitlist" to a real checkout, and Product/Offer schema
   appears automatically. Until then templates are honestly labelled
   "Built in Notion - Visual QA" with
   launch-placeholder pricing.

**To add a template:** copy an entry in `templates.ts`, give it a
unique `slug`, next `buildOrder`, pick a `motif` for the drawn monochrome cover, and push. The shop
grid, filters, sitemap and product page are generated from the data.

**Template attraction badges and real metrics:** Cards, the shop
featured strip and product pages show honest badges from each
template's `badges` and `highlights` in `templates.ts` (Flagship
System, Most Complete, Best Value, Free Starter, New System, Demo
Inside, Waitlist Open). These are real attributes of the build.
Trending, sales increase, page views, downloads and rating claims are
never invented: checkout is not open and there is no sales or
analytics data yet, so none of those claims appear on the site.

To activate real social proof later:

1. Connect analytics (GA4 or equivalent) and let product pages
   collect data. Export page views by `/templates/<slug>` for the
   last 30 days, plus the previous 30 days if you want a change
   percentage. Get waitlist joins from the enquiry form or CRM and
   sales from the checkout provider. Never estimate or round up.
2. In `templates.ts`, add a `metrics` object to that template with
   only the real fields you have: `pageViews30d`,
   `pageViewsChangePercent`, `waitlistJoins30d`, `sales30d`,
   `salesCount`, `salesChangePercent`, `trendingRank`,
   `waitlistCount`, `rating`, `reviewCount`. Always set
   `metricsUpdatedAt` to the export date (for example "2027-02-01").
   Undated metrics stay hidden by design.
3. Push to `main`. Badges such as "1,240 views in the last 30 days"
   and the product page "Recent activity" strip (Views last 30 days,
   Waitlist joins, Sales last 30 days, with the updated date) appear
   automatically, only for templates with real dated data. Remove or
   refresh the numbers monthly so they never go stale.

## Before launch

- [ ] Set contact email, WhatsApp and booking link
- [ ] Configure Resend (verify sending domain) and/or webhook; send a real test enquiry
- [ ] Add GTM/GA4 + consent banner; verify events in GTM Preview / GA4 DebugView
- [ ] Have the privacy policy and terms reviewed (UAE PDPL, UK/EU GDPR)
- [ ] Confirm the operational promises in the copy: one-business-day reply, 5-day audit turnaround, 3-month initial term
