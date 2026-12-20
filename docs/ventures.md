# Dev10 Ventures: application page

Overview: `/ventures`, served at the root of **ventures.deandev10.info**.
Application: `/ventures/apply`, served at **ventures.deandev10.info/apply**.
(`middleware.ts` rewrites `/` and `/apply` on any `ventures.*` host.)

Applications are **emailed to Dean**. The website stores nothing.

## How it works

- `app/ventures/page.tsx`: the overview (the model, what we look for,
  process, terms). `app/ventures/apply/page.tsx`: the application page.
  `app/ventures/chrome.tsx`: shared header and footer.
- `app/ventures/ApplicationForm.tsx`: the three-step form. Answers are kept in
  the applicant's browser tab (sessionStorage) until the application is sent,
  so a reload or a failed send loses nothing.
- `lib/ventures/fields.ts`: questions, limits, validation and clean-up, shared
  by the form and the server.
- `app/api/ventures/apply/route.ts`: checks and cleans the answers again, then
  sends them as one email through Resend (`lib/ventures/email.ts`). The
  email's reply-to is the applicant, so replying goes straight to them.
- **Spam:** a hidden field bots fill in, a 5-second minimum fill time, and at
  most 5 applications an hour from one connection. Bots get a fake success and
  no email is sent. Because nothing is stored, the hourly limit is kept in
  server memory only, so it resets when the site redeploys or Vercel starts a
  new server instance.
- **Duplicates:** each application carries a browser-made key. A retry of the
  same application (double tap, lost response) returns success without a
  second email, and the same key is sent to Resend as an idempotency key as a
  backstop.
- **If the email can't be sent**, the applicant sees an error and their
  answers stay in the form so they can try again. Nothing is lost silently.
- **Logs** hold only status codes and the email provider's error status, never
  answers.

## Launch setup

### 1. Email (Resend)

1. Sign up at resend.com **with the email address you want applications sent
   to** (the free plan allows 100 emails a day).
2. In Resend, go to **API Keys → Create API key** (permission: Sending access)
   and copy the key.
3. In Vercel → the mycv project → **Settings → Environment Variables**, add for
   Production:

   | Name | Value |
   | --- | --- |
   | `RESEND_API_KEY` | the key from step 2 |
   | `VENTURES_NOTIFY_TO` | the email address you signed up to Resend with |

4. Redeploy (Deployments → the latest → Redeploy) so the settings take effect.

Until both are set, the form tells applicants that applications are
temporarily unavailable, and keeps their answers in their browser.

Without `VENTURES_NOTIFY_FROM`, emails come from Resend's shared sender
(`onboarding@resend.dev`), which can only deliver to the Resend account's own
address. To send to a different address, or from `@deandev10.info`, verify the
domain in Resend (Domains → Add domain, then add the DNS records it shows at
Hostinger) and set `VENTURES_NOTIFY_FROM`, e.g.
`Dev10 Ventures <ventures@deandev10.info>`.

### 2. Subdomain

The site already runs on Vercel, and deandev10.info's DNS is managed at
Hostinger (nameservers `ns1/ns2.dns-parking.com`).

1. Vercel → the mycv project → **Settings → Domains** → **Add Domain** →
   `ventures.deandev10.info`, connected to the Production environment.
   Vercel then shows the DNS record it needs: a CNAME for `ventures`
   pointing at a Vercel target (copy it exactly as shown, like the one
   already used for `www`).
2. Hostinger hPanel → **Domains → deandev10.info → DNS / Nameservers** →
   add a record: Type `CNAME`, Name `ventures`, Target the value from
   Vercel, TTL default. Save.
3. Back in Vercel, the domain turns to **Valid Configuration** once DNS
   has spread (minutes, occasionally up to a few hours), and Vercel issues
   the HTTPS certificate on its own.

No code change is needed for the subdomain: `middleware.ts` serves the
Ventures page at `/` for any `ventures.*` host.

`www.deandev10.info/ventures` works too.

### 3. Before going live, review

- The privacy note on step 3 of the form says Dean deletes applications **12
  months after they're received**. That now means deleting the emails, by hand.
  Resend also keeps a log of sent emails for a short time on its side.
- The privacy note names Dean at Dev10 Studios as the reader and
  contact@deandev10.info for access, correction and deletion requests. The
  site has no general privacy policy (the existing ones only cover My
  Routine), so this short note is the applicant's privacy notice.
- The proof example on the page (the dog groomers' community) is illustrative.

## Local development

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and
`VENTURES_NOTIFY_TO` to test real sends. Without them the form shows the
"temporarily unavailable" message, which is also a useful test.
