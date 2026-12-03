# Easy Short Link

Deploy to Vercel with `ShortLink` set as the project's Root Directory.

## Google Sheets setup

1. Create a Google Sheet and name the first tab `Links`.
2. Put these headers in row 1: `code`, `url`, `title`, `clicks`, `createdAt`.
3. In Google Cloud, create a service account, enable the Google Sheets API, and create a JSON key.
4. Share the Sheet with the service account's `client_email` as **Editor**.
5. Add these Vercel Environment Variables (Production, Preview, and Development):
   - `GOOGLE_SHEET_ID`: the part of the Sheet URL between `/d/` and `/edit`
   - `GOOGLE_SHEET_NAME`: `Links` (or your tab name)
   - `GOOGLE_SERVICE_ACCOUNT_JSON`: the complete, one-line contents of the JSON key file

## Admin password

Add `ADMIN_PASSWORD` and a long random `ADMIN_SESSION_SECRET` to the same Vercel Environment Variables. The management page at `/` requires this password; short-link redirects remain public.

For local use, copy `.env.example` to `.env`, set these values, then run `node server.mjs`. The local server loads `.env` automatically; the file is ignored by Git.

Never commit the JSON key. `.env.example` is only a template.
