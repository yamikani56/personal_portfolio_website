# Personal portfolio

This React/Vite portfolio is deployed as a Cloudflare Worker. Supabase powers
visitor feedback and the private CV request portal at `/cv-admin`. Visitors
must submit an email address and consent before the Worker serves the CV; the
email and request time are recorded in Supabase.

## Supabase setup

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` using the project's API settings.
3. Run `supabase/schema.sql` in the Supabase SQL Editor to create the feedback
   table, then run `supabase/cv_tracking.sql` to add private CV request
   tracking and row-level security.
4. Disable public sign-ups in Supabase Auth settings. In **Authentication →
   Users**, create an account for the portal administrator. Copy that user's
   UUID and authorize it with the SQL Editor:

   ```sql
   insert into public.cv_download_admins (user_id)
   values ('REPLACE_WITH_THE_ADMIN_USER_UUID');
   ```

5. In Cloudflare **Workers & Pages → personal-portfolio-website → Settings**,
   configure the build variables `VITE_SUPABASE_URL` and
   `VITE_SUPABASE_ANON_KEY` for visitor feedback and portal sign-in. Configure
   the Worker runtime variable `SUPABASE_URL` and add
   `SUPABASE_SERVICE_ROLE_KEY` as a secret. The service-role key must never be
   placed in a `VITE_` variable or frontend code.
6. Keep the R2 bucket `yamikani-portfolio-cv` private and upload the PDF as
   `Yamikani-Mnenula-CV.pdf` with `application/pdf` content type. The binding
   is configured in `wrangler.jsonc`:

   ```sh
   npx wrangler r2 object put yamikani-portfolio-cv/Yamikani-Mnenula-CV.pdf \
     --file=public/Yamikani-Mnenula-CV.pdf \
     --content-type=application/pdf \
     --remote
   ```

## Development and deployment

For local development, copy `.env.example` to `.env.local` and set the public
Supabase URL and anon key. Copy `.dev.vars.example` to `.dev.vars` and set the
Supabase URL and service-role key there. Upload the CV to local R2:

```sh
npx wrangler r2 object put yamikani-portfolio-cv/Yamikani-Mnenula-CV.pdf \
  --file=public/Yamikani-Mnenula-CV.pdf \
  --content-type=application/pdf \
  --local
```

Run `npm run dev` for the Vite development server or `npm run dev:worker` to
test the Worker. Wrangler runs `npm run build` before deployment. Deploy with
`npx wrangler deploy`.

The Nthambi demonstration site at `project showcase sites/nthambi micro credit/`
is included in the Vite build and is linked from the Nthambi project card.

The portal is at `/cv-admin`; only Supabase users listed in
`cv_download_admins` can see request records. The public request endpoint uses
a Cloudflare rate limit and writes records through the server-side service
key. It does not save visitor IP addresses. Submitted email addresses are not
independently verified, and a recorded request cannot prove that the visitor
saved or opened the downloaded file. Delete old records from Supabase when
they are no longer needed.

The CV PDF is intentionally ignored by Git and removed from `dist` after each
build. The Worker returns 404 for direct requests to its URL.
