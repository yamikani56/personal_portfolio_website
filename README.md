# Personal portfolio

This React/Vite portfolio is deployed as a Cloudflare Worker. CV requests are
sent through Brevo; the PDF is kept in a private Cloudflare R2 bucket and is
not included in Git or the public site assets.

## CV email setup

1. In Brevo, verify a sender email address and create an API key.
2. In Cloudflare, create the R2 bucket `yamikani-portfolio-cv`.
3. Upload the CV to that bucket as `Yamikani-Mnenula-CV.pdf` with the
   `application/pdf` content type:

   ```sh
   npx wrangler r2 object put yamikani-portfolio-cv/Yamikani-Mnenula-CV.pdf \
     --file=public/Yamikani-Mnenula-CV.pdf \
     --content-type=application/pdf \
     --remote
   ```

4. In the Worker settings, add `BREVO_API_KEY` as a secret. Set
   `BREVO_SENDER_EMAIL` to the verified sender and optionally set
   `BREVO_SENDER_NAME`.
5. Deploy the Worker. The R2 binding is configured in `wrangler.jsonc`.

Keep the PDF at `public/Yamikani-Mnenula-CV.pdf` locally for R2 uploads; it is
ignored by Git and removed from `dist` after each build. Never put the Brevo
API key in frontend code or commit it.

## Local development

Copy `.dev.vars.example` to `.dev.vars` and set local Brevo values there.
Upload the local PDF to Wrangler's local R2 storage, then run the Worker:

```sh
npx wrangler r2 object put yamikani-portfolio-cv/Yamikani-Mnenula-CV.pdf \
  --file=public/Yamikani-Mnenula-CV.pdf \
  --content-type=application/pdf \
  --local
npm run dev:worker
```
