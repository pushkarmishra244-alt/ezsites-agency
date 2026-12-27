# Ezsites — Agency Website

Professional website for **Ezsites**, the Patna-based web studio founded by Pushkar Mishra, building websites for startup founders and local businesses with SEO, GEO (Generative Engine Optimisation) and AEO (Answer Engine Optimisation) baked in.

**Live:** https://ezsites-agency-beige.vercel.app

Design: minimalist studio editorial — huge display typography, bracket section labels, monospace meta, numbered services/process, selected-works grid (concept-sample screenshots in `work/`). Redesigned 24 Dec 2026 in the style Pushkar referenced (lainagency.com), with all Ezsites content, pricing and SEO/GEO/AEO preserved.
**Instagram:** [@ezsites.dev](https://www.instagram.com/ezsites.dev) · **Email:** pushkarmishra@ezsites.tech · **Founder:** [Pushkar Mishra](https://pushkar-portfolio-six.vercel.app)

## Services & starting prices

| Service | Starting price |
|---|---|
| Founder landing page | ₹4,999 |
| Database website (login, admin, bookings/orders/members) | ₹12,000 |
| API + database product / MVP | ₹19,999 |
| Complete local-business website (limited first-client offer) | ₹4,999 |

Also: website development, e-commerce & booking, dashboards & business software, WhatsApp booking/ordering integration, SEO, GEO, AEO, maintenance & growth.

## What's on the site

- Hero with animated search demo (SEO / GEO / AEO)
- Services grid (9 services)
- SEO vs GEO vs AEO comparison
- Concept-sample showcase (free homepage concepts for local businesses, labelled as concepts)
- Free tools showcase
- Transparent pricing tiers + first-client offer
- 5-step process, why-Ezsites, FAQ
- Contact form that composes an email (no fake backend)
- SEO/GEO/AEO on the site itself: semantic HTML, meta + Open Graph, ProfessionalService and FAQ JSON-LD schema

## Tech

Plain HTML, CSS and JavaScript — no build step. Deployed on Vercel.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Notes

- Canonical domain ezsites.tech to be connected to this deployment (DNS step pending with the owner).
- Concept samples linked from the site are free homepage concepts, not client work.

## SEO / GEO / AEO (optimisation pass, 24 Dec 2026)

- Keyword-targeted title/meta (website development agency Patna/India, landing pages, SEO/GEO/AEO), canonical + Open Graph/Twitter cards with `og-image.png` (1200×630)
- `robots.txt` (AI crawlers explicitly allowed: GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended), `sitemap.xml`, `llms.txt` for AI search engines, `site.webmanifest`
- JSON-LD `@graph`: ProfessionalService/Organization (founder, areaServed Patna/Bihar/India, sameAs, OfferCatalog with ₹4,999 / ₹12,000 / ₹19,999 starting prices), WebSite, WebPage, FAQPage (8 questions incl. "How much does a landing page cost in India?", "What is GEO?", "What is AEO?")
- Entity definition in hero, SEO/GEO/AEO glossary block, answer-first FAQ, single H1, semantic landmarks, deferred script
- No fake ratings/reviews/clients in schema or copy

### When ezsites.tech is connected (owner steps)
1. Connect domain in Vercel + DNS at registrar.
2. Swap canonical, og:url/og:image, JSON-LD URLs, `robots.txt` sitemap line, `sitemap.xml`, `llms.txt` to https://ezsites.tech and redeploy.
3. Verify in Google Search Console, submit sitemap.xml.
4. Create/claim Google Business Profile (Patna) linking the site.

---
Contact: pushkar@ezsites.tech | Instagram @ezsites.dev

## Contributing

Suggestions welcome via GitHub Discussions — homepage structure, booking flow and SEO/GEO/AEO ideas for local businesses.
