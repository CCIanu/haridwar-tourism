# Water Experiences: Launch Checklist

## Current implementation

- `/boat-rides` lists the seven supplied Varanasi boat ride enquiries with search, category, time, duration, amount, date, and participant controls.
- `/boat-rides/varanasi` lists the destination's current entries. Each `/boat-rides/varanasi/[service]` page has unique metadata, a canonical URL when `NEXT_PUBLIC_SITE_URL` is set, breadcrumbs, a service description, and truthful `Service` JSON-LD without an offer or provider claim.
- `/water-adventures` and `/river-rafting` are no-index status pages. There are no rafting or other water-sport records until an operator and trip details are verified. No rafting destination detail page is generated.
- A water experience enquiry is stored as `PENDING`, uses the existing rate limit, idempotency key, email verification, admin review, and notification outbox. It does not reserve a place or calculate a price.
- `priceFrom` values remain in the typed local catalog as draft amounts. Public UI hides them until both `priceVerified` is true and `pricingUnit` is configured.

## Local setup

1. Copy `.env.example` to `.env.local` if it does not exist.
2. Set `NEXT_PUBLIC_SITE_URL` to the actual production origin before a production build. Do not leave a placeholder domain. Canonicals and the sitemap intentionally omit production URLs while the origin is unset.
3. Configure `SUPABASE_URL` and server-only `SUPABASE_SERVICE_ROLE_KEY`, plus the existing admin and notification settings described in `README.md`.
4. Apply migrations in order: `20261022000100_booking_workflow.sql`, then `20261027000100_water_experience_bookings.sql`. The new migration is additive and retains existing tour-package requests.
5. Run `npm run dev`, then check `/boat-rides`, `/boat-rides/varanasi`, `/boat-rides/varanasi/sunrise-boat-ride`, `/water-adventures`, and `/river-rafting`.
6. Run `npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`.

## Business verification before publishing

For every boat service, confirm the real operator name and authorization, exact departure/meeting point, route and permitted access, actual capacity and whether it is shared or private, date availability source, season, departure window, and emergency arrangements.

Confirm each supplied starting amount (699, 799, 1,099, 1,599, 899, 1,499, and 1,199 INR) and its unit: per person, per boat, or per group. Also confirm included taxes/fees, minimum or maximum participants, inclusions, exclusions, child eligibility and ages, life-jacket provision, weather and river-level restrictions, cancellation/refund policy, booking advance, supported languages, and image usage/alt text. Until confirmed, leave `priceVerified: false`, `pricingUnit: "UNCONFIRMED"`, operator unverified, and availability unconfirmed.

For any future rafting listing, obtain a verified operator and permission details for the exact stretch, distance, duration, difficulty, minimum age, participant restrictions, season, equipment, guides, emergency plan, weather/water-level cancellation rules, and price unit. Do not add a page to the catalogue based on destination interest alone.

## Google Search Console

1. Choose Domain property verification in Google Search Console and add the DNS TXT record at the domain provider, or use the URL-prefix property with a supported verification method.
2. Set `NEXT_PUBLIC_SITE_URL` to the verified canonical production origin and deploy. Ensure it resolves to HTTPS and does not redirect to a different canonical host.
3. Open `https://YOUR_REAL_DOMAIN/sitemap.xml`; confirm every listed URL is intended to be indexable and returns successfully. The sitemap excludes booking flows and no-index status pages.
4. Submit `/sitemap.xml` under Indexing → Sitemaps in Search Console.
5. Use URL Inspection on `/boat-rides`, `/boat-rides/varanasi`, and each detail URL. Check the user-declared canonical and the Google-selected canonical after recrawl.
6. Review Page indexing and Core Web Vitals reports periodically. Search Console reports Google's observed status; it cannot guarantee indexing or rankings.

## Content plan

- Main service page: `/boat-rides` targets comparison and booking-enquiry intent across the genuinely listed boat rides.
- Destination page: `/boat-rides/varanasi` targets Varanasi boat-ride and river-sightseeing intent without repeating the same page for destinations that have no verified service.
- Activity pages: the seven detail URLs target their own ride intent (sunrise, sunset, Ganga Aarti, private, group, premium, and photography); each has its own title, description, FAQs, and canonical.
- Booking guide: add an article explaining enquiry, email verification, operator confirmation, and the difference between a request and a reservation after the process is operationally approved.
- Pricing guide: publish only after each price and unit is confirmed; explain per-person, per-boat, or per-group pricing, taxes, and extras from approved business data.
- Seasonal guide: add only after operators provide current operating seasons, departure windows, and closure rules. Avoid promising a particular sunrise or river condition.
- Safety guide: obtain operator and relevant local authority guidance for boarding, life jackets, river access, weather, and emergency procedures before publishing advice.
- Comparison and FAQ articles: write from verified itinerary and operator differences, not fabricated reviews, demand estimates, ratings, or availability.

Keyword phrases in service metadata are initial ideas supplied for the project, not measured search-volume results. Validate query demand in Search Console after the domain is verified and has impressions.

## Deployment checklist

- Apply both Supabase migrations to the production project before deploying the water enquiry form.
- Set the real `NEXT_PUBLIC_SITE_URL`, Supabase secrets, admin secrets, and verified email-provider configuration in the hosting environment. Keep service-role and provider secrets server-only.
- Confirm production rate limiting receives the real client address through the trusted proxy.
- Test water enquiries end-to-end: validation rejection, repeated submission, stored `PENDING` status, email verification, admin visibility, status transition, and notification delivery. Confirm no request appears as a reserved or paid trip.
- Review `/robots.txt`, `/sitemap.xml`, canonical tags, metadata, service JSON-LD, mobile layout, and broken links on the deployed origin.
- Complete and approve the business-verification checklist above before publishing amounts, operator credentials, safety claims, or live availability.

## Analytics and privacy

No Google Analytics 4 measurement ID, Google Tag Manager container, or consent-management platform is configured in this repository. No analytics events are emitted by the water enquiry form. Add tracking only after the business supplies the correct property/container IDs and approves a consent approach for the markets it serves.

If analytics is configured later, use a small shared event contract for `view_item`, `search`, `select_item`, `begin_checkout`, and `generate_lead`. Send service slugs, destination, activity type, and currency only; never send customer names, email, phone, free-text requests, booking references, or other personal data. Emit `purchase` only after a real payment provider confirms a transaction. Keep event dispatch behind the consent state where required and test the network payloads before release.

## Dependencies and limitations

- A Supabase project and both migrations are required for persisted water enquiries. Without configured storage, the page displays that online enquiries are unavailable.
- Resend and WhatsApp credentials/templates are required for live notifications; local mock delivery is not proof of delivery.
- The current service list has no verified live-availability feed, payment provider, operator integration, or confirmed price units. The enquiry workflow must not be presented as a completed reservation or payment.
- The actual production domain is not in the repository. Set it in `NEXT_PUBLIC_SITE_URL`; no example domain is emitted as a canonical or sitemap origin.
