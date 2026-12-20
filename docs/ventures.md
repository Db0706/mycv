# Dev10 Ventures: application page

Public page: `/ventures`, also served at the root of **ventures.deandev10.info**
(middleware rewrites `/` to `/ventures` on any `ventures.*` host).

Private review: `/ventures/review` (password protected).

## How it works

| Piece | Where |
| --- | --- |
| Pitch, terms and 3-step form | `app/ventures/page.tsx`, `app/ventures/ApplicationForm.tsx` |
| Fields, limits, validation, normalisation (shared by browser and server) | `lib/ventures/fields.ts` |
| Submit API | `app/api/ventures/apply/route.ts` |
| Storage (Supabase, or a local JSON file in development) | `lib/ventures/store.ts` |
| Optional email notification (Resend) | `lib/ventures/notify.ts` |
| Review page and status buttons | `app/ventures/review/page.tsx`, `app/api/ventures/review/status/route.ts` |
| Subdomain rewrite and review password | `middleware.ts` |
| Database table | `supabase/migrations/20261219000000_venture_applications.sql` |

- **Duplicates:** the browser creates one ID (`client_key`) per application and
  sends it with every attempt. The table has a unique constraint on it, and the
  API returns the stored application for a repeat, so a double tap or a retry
  after a dropped connection can't create a second row.
- **Spam:** a hidden honeypot field, a 5-second minimum fill time, and at most 5
  applications per IP per hour (IPs are stored only as a salted SHA-256 hash).
  Bots that trip the first two get a normal-looking success and nothing is saved.
- **Privacy:** the table has row-level security on, no policies, and no grants
  to the public API roles, so only the server (service-role key) can read it.
  The site has no analytics. Server logs record only application IDs and error
  codes, never answers. The notification email contains only the ID and a link.
  Answers are kept in the applicant's own browser tab (`sessionStorage`) until
  they submit, so a reload or failed submission doesn't lose them.
- **Notifications:** sent after the application is saved. If sending fails, the
  application stays saved, it's marked "email failed" on the review page, and a
  warning appears at the top of that page.

## Launch setup

### 1. Database (Supabase)

1. Create a Supabase project (or reuse one), ideally in the EU/UK region.
2. Open **SQL Editor**, paste the whole of
   `supabase/migrations/20261219000000_venture_applications.sql` and run it.
   (Or, with the CLI linked to the project: `supabase db push`.)
3. From **Project Settings → API**, copy the project URL and the
   **service_role** key.

### 2. Vercel environment variables (Production)

| Name | Required | Value |
| --- | --- | --- |
| `SUPABASE_URL` | yes | Project URL, e.g. `https://abcd.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | yes | service_role key (server only) |
| `VENTURES_REVIEW_PASS` | yes | A long password for the review page |
| `VENTURES_IP_SALT` | no | Any random string (defaults to the service key) |
| `RESEND_API_KEY` | no | Resend API key, to get an email per application |
| `VENTURES_NOTIFY_TO` | no | Where to send it, e.g. `contact@deandev10.info` |
| `VENTURES_NOTIFY_FROM` | with Resend | Sender on a Resend-verified domain |
| `VENTURES_REVIEW_ORIGIN` | no | `https://ventures.deandev10.info` (link in the email) |

Without the two Supabase variables, the form shows "Applications are
temporarily unavailable" (the answers stay in the browser), the API returns
503, the server log says which variables are missing, and the review page
shows the same message. Without `VENTURES_REVIEW_PASS` the review area returns
503 and stays closed.

### 3. Subdomain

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

### 4. Before going live, review

- The privacy note on step 3 of the form says applications are **deleted 12
  months after they're received**. Nothing deletes them automatically yet:
  either change that sentence or run this in the Supabase SQL editor
  periodically (or as a scheduled job):

  ```sql
  delete from public.venture_applications where created_at < now() - interval '12 months';
  ```
- The privacy note names Dean at Dev10 Studios as the reader and
  contact@deandev10.info for access, correction and deletion requests. The
  site has no general privacy policy (the existing ones only cover My
  Routine), so this short note is the applicant's privacy notice.
- The proof example on the page (the dog groomers' community) is illustrative.

## Reviewing applications

Open `https://ventures.deandev10.info/ventures/review`, enter any username and
the `VENTURES_REVIEW_PASS` password. Filter by New, Shortlist or Pass, and use
the buttons on each application to change its status. The review rubric is at
the top of the page. The same data is in Supabase → Table Editor →
`venture_applications` if you ever need it.

## Local development

```bash
npm run dev
```

With no Supabase variables, applications are written to
`.data/venture-applications.json` (git-ignored). That fallback is refused in
production. Set `VENTURES_REVIEW_PASS` in `.env.local` to open the review page.

To develop against a real local database instead (needs Docker):

```bash
supabase start
```

Then put the printed API URL and service_role key in `.env.local` as
`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. This project's local Supabase
uses ports 546xx so it doesn't clash with other projects.
