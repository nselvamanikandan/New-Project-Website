# Akash Real Estate — Chennai (static demo build)

A high-converting, mobile-first marketing site built to the Master Build Prompt. This is a **static HTML/CSS/JS** build so it runs in any browser today and can be ported into Next.js + Tailwind later. Conversion (WhatsApp, call, form leads) is prioritised over visual novelty throughout.

## Files

```
index.html          Homepage — full Section 7 conversion engine
properties.html     Listings + filters + detail modal + EMI calculator
assets/styles.css   Design tokens (Section 6) + all component styles
assets/site.js      CONFIG, mock listings, WhatsApp/lead helpers, analytics stub, shared UI
README.md           This file
```

Open `index.html` in a browser to start. The hero search, locality tiles and property cards all route into `properties.html` with the right filters applied.

## What's built (mapped to the spec)

- **7.1–7.14 homepage**: sticky header, hero + property search, quick lead bar, 6 featured properties, 10 locality tiles, Why-Akash, How-it-works, testimonials, animated stats, sell CTA, blog teasers, FAQ accordion, contact + footer, and the sticky **mobile action bar** (Call · WhatsApp · Enquire).
- **Listings page**: locality / BHK / buy-rent / status / sort filters + budget slider, result count, empty-state with WhatsApp capture, detail modal with specs table, **EMI calculator**, and enquiry form.
- **Conversion features**: `wa.me` deep links prefilled with property context everywhere; `tel:` click-to-call; minimal lead forms with Indian phone validation, honeypot, success state and WhatsApp fallback; save/shortlist (in-memory).
- **Analytics**: `pushDataLayer()` stub + `data-analytics-event` on every CTA; auto-tracks clicks. Ready for GTM/GA4.
- **SEO**: per-page title/description, canonical, Open Graph/Twitter, `RealEstateAgent` schema, semantic headings.
- **A11y/perf**: 44px+ tap targets, focus states, `prefers-reduced-motion`, `font-display: swap`, lazy reveal, no layout shift on hero.
- **Compliance**: RERA shown in hero + footer, "indicative prices" disclaimer, cookie consent notice, privacy/terms links.

## ⚠️ TODO — replace before launch

All of these live in `assets/site.js` `CONFIG` (single source of truth) unless noted:

| Item | Where | Notes |
|------|-------|-------|
| `PRIMARY_PHONE` / `PHONE_TEL` | site.js CONFIG | Real number; tel format has no spaces |
| `WHATSAPP_NUMBER` | site.js CONFIG | `91XXXXXXXXXX`, no `+`, no spaces |
| `EMAIL` | site.js CONFIG | |
| `OFFICE_ADDRESS` | site.js CONFIG | Full Chennai address (NAP must match Google Business) |
| `RERA_REG_NO` | site.js CONFIG | **Legally expected** — real TN RERA number |
| Google Maps embed | index.html `#contact` | Replace the grey placeholder div with your embed iframe |
| Testimonials | index.html 7.8 | Currently sample — use real, consented, named reviews |
| Years / projects / families | site.js CONFIG + counters in index.html | Confirm real figures |
| Property listings | `PROPERTIES` array in site.js | 12 realistic mock entries — swap for real inventory or API |
| Property photos | listing `img` fields | Replace stock with real Chennai photography |
| Logo | header `.brand` | Currently a wordmark "Akash" — drop in `LOGO_URL` if you have one |
| Social links | footer | Add Instagram / Facebook / YouTube / 99acres / MagicBricks |
| `privacy.html` / `terms.html` | footer links | Generate these pages |
| Locality / about / sell / blog pages | — | Spec lists them; not built in this static demo — add as separate pages or Next.js routes |

## Integrations that need real keys / backend

1. **`POST /api/lead`** — forms post here and fall back to WhatsApp. Implement server-side (Next.js route, serverless fn, or a form service like Formspree) to write leads to your CRM/email. Add server-side rate-limiting; honeypot is already in the markup.
2. **GA4 + GTM** — add your container snippet to `<head>`; `window.dataLayer` is already populated by `pushDataLayer()`.
3. **Meta Pixel + Google Ads** — fire conversion tags on a `/thank-you` page (build it to confirm submissions and fire the conversion event).
4. **Google Maps** — embed key for the contact map.
5. **Fonts** — currently from Google Fonts CDN; self-host for best Lighthouse performance.

## Recommended path to production

Port this into **Next.js (App Router) + TypeScript + Tailwind**: move `CONFIG`/`PROPERTIES` to typed modules, convert sections to components, use `next/image` (AVIF/WebP) for the photos, add the remaining routes (`/localities/[area]`, `/sell`, `/about`, `/why-akash`, `/blog`, `/thank-you`), wire `/api/lead`, then run Lighthouse and tune to the Section 2 bars (Perf ≥ 90, A11y/BP/SEO ≥ 95, LCP < 2.5s).

_Images and prices in this demo are indicative. Do not publish the placeholder RERA number._
