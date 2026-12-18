# Doxa City Leadership Network website

Next.js application built with Vinext for low-cost serverless hosting. The site can display DCLN events and Institute programmes from Sanity, collect membership and event/programme registrations, route paid registrations through Paystack, store records in Supabase, and send transactional messages with Resend.

## Open and run in VS Code

1. Extract the project folder and open **DCLN-Website** in VS Code (`File → Open Folder`).
2. Use Node.js 22.13 or newer.
3. In the VS Code terminal, run `npm ci`, then `npm run dev`.
4. Open the local URL printed by the development server. You can run `npm run build` to make a production build.

The design palette lives in the `:root` variables near the top of `app/globals.css`. Scroll reveal timing is in `app/scroll-effects.tsx`; circle orbit, breathing and glow animations are near the end of that stylesheet. Change the `150ms` stagger value to speed up or slow down the delays. The site still renders without service credentials, but Sanity listings and online registration require the configuration below.

## Service setup

Create the relevant projects and add these values to the Site's runtime environment. Keep service keys server-side; do not add them to `NEXT_PUBLIC_*` variables or commit them.

| Variable | Purpose | Secret |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Public Sanity project identifier | No |
| `NEXT_PUBLIC_SANITY_DATASET` | Published content dataset, usually `production` | No |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version; defaults to `2025-02-19` | No |
| `SUPABASE_URL` | Supabase project URL | No |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only access to registrations | Yes |
| `PAYSTACK_SECRET_KEY` | Server-only transaction initialization and verification | Yes |
| `RESEND_API_KEY` | Server-only transactional email sending | Yes |
| `DCLN_FROM_EMAIL` | Verified sender, for example `DCLN <updates@your-domain>` | No |
| `DCLN_NOTIFY_EMAIL` | DCLN inbox for new registrations | No |
| `DCLN_SITE_URL` | Deployed origin used for payment callbacks | No |

### Supabase

Run `supabase/migrations/202611270001_registrations.sql` in the Supabase SQL editor. The registrations table has row-level security enabled and gives browser roles no direct access. The application uses the service-role key only in server routes.

### Sanity

Add the document types in `sanity/schema-types.js` to the DCLN Sanity Studio. Publish `dclnEvent` and `dclnProgramme` documents with `registrationOpen` enabled to show them on the site. `feeNaira: 0` makes registration free; a positive integer fee opens Paystack checkout. The public dataset is queried read-only by the website. The DCLN website settings schema is provided for the future public contact channels.

### Paystack

In the Paystack dashboard, set the webhook URL to `https://<site-domain>/api/webhooks/paystack`. Use test keys for the first checkout review, then production keys after the domain, privacy notice and registration details are approved. The app derives prices from published Sanity records; it does not accept a fee from the browser.

### Resend

Verify the DCLN sending domain, set `DCLN_FROM_EMAIL`, and provide `DCLN_NOTIFY_EMAIL` so the team receives new registrations. Email confirmations are transactional; payment success is independently verified through Paystack before a paid registration is marked confirmed.

## Before opening registration publicly

- Add DCLN's real contact email, social links and organization-approved copy.
- Approve the draft at `/privacy`, including the retention period and privacy-request contact.
- Confirm the Institute's name, registration eligibility and programme details.
- Publish real event dates, venues and prices in Sanity.
- Configure the service environment variables and test free and paid flows using sandbox credentials.
