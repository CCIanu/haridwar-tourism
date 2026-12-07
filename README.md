This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Regional tour catalogue and bookings

The existing Varanasi/Uttarakhand pages and `/tours/[slug]` URLs remain available. The expanded state-wise destination catalogue is at `/destinations`; sample regional packages are at `/packages` and `/packages/[slug]`. Indicative regional itineraries are enquiry-only and intentionally have no configured price or guaranteed departure.

### Configure persistent bookings

1. Create a Supabase project and copy `.env.example` to `.env.local`. Set `SUPABASE_URL`, the server-only `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SITE_URL`, and a unique `ADMIN_EMAIL`, `ADMIN_PASSWORD` (at least 12 characters), and `ADMIN_SESSION_SECRET` (at least 32 characters). Never prefix the service key or provider credentials with `NEXT_PUBLIC_`.
2. Apply `supabase/migrations/20261022000100_booking_workflow.sql` to the project using the Supabase SQL editor or Supabase CLI. This migration creates catalogue, itinerary, booking, history, outbox, and rate-limit tables with row-level security. It does not reset or drop existing tables.
3. Start the app with `npm run dev`, open `/admin`, sign in, and click **Seed or update tour catalog**. The seed action upserts destinations and packages; it does not create departures or confirmed bookings.
4. Run `npm run typecheck`, `npm run lint`, and `npm run build` before deployment.

Requests are stored as `PENDING`. Customers receive an email verification link; administrators can confirm only after that email is verified. Booking references are unguessable lookup links. The `/admin` dashboard is protected by an HttpOnly, signed session cookie, and the database transition procedure rejects invalid status changes. No payment processing is implemented.

## Water experiences

The seven Varanasi boat ride entries, service routes, enquiry workflow, and publication checklist are documented in [docs/water-experiences-launch.md](docs/water-experiences-launch.md). Apply the water booking migration after the original booking migration. Boat prices stay hidden until their pricing unit and final amount are verified. No rafting operator or trip is currently verified, so rafting is not bookable or included in the sitemap.

### Live notifications

- Email uses Resend. Verify a sender domain and set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `RESEND_WEBHOOK_SECRET`. Configure the Resend webhook URL as `https://your-domain/api/webhooks/resend` for `email.delivered`, `email.bounced`, and `email.complained` events.
- WhatsApp uses the official WhatsApp Business Cloud API. Set `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_APP_SECRET`, `WHATSAPP_WEBHOOK_VERIFY_TOKEN`, `WHATSAPP_TEMPLATE_NAME`, and `WHATSAPP_TEMPLATE_LANGUAGE`. Create and approve a template matching the nine body parameters in `src/lib/booking-notifications.ts`. Configure the webhook callback as `https://your-domain/api/webhooks/whatsapp` and subscribe it to message status updates.
- Provider credentials are not included. Without provider configuration, local development records notifications as `MOCK`; no message is sent or represented as delivered. Production delivery failures remain in the notification outbox and can be retried from the admin dashboard. Provider acceptance is distinct from delivery; webhook status updates record delivery/read/failure receipts.

Configure the production deployment's trusted proxy to forward the real client address for database-backed rate limiting. Keep `.env.local` private and rotate any credentials that have been exposed.
