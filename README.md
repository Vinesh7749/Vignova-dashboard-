# Vignova Technologies Founder Operations Dashboard

A dark, startup-focused operations dashboard built with Next.js App Router, Tailwind CSS, Framer Motion, and XLSX import support.

## Features

- Premium dark UI for founders
- Kanban master task board with drag-and-drop
- Operational metrics cards
- Daily team updates module
- Excel upload preview for `.xlsx`, `.xls`, and `.csv`
- Modular Google Sheets API integration architecture
- Responsive sidebar and mobile drawer
- Future-ready authentication architecture scaffold

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Set your Google Apps Script API base URL and Google auth variables in `.env.local`:
   ```env
   NEXT_PUBLIC_GAS_BASE_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-own-random-secret
   GOOGLE_CLIENT_ID=your-google-oauth-client-id
   GOOGLE_CLIENT_SECRET=your-google-oauth-client-secret
   ```

## Production deployment

1. Install the Vercel CLI if needed:
   ```bash
   npm install -g vercel
   ```
2. Login with your Vercel account:
   ```bash
   npx vercel login
   ```
3. Deploy to production:
   ```bash
   npm run deploy
   ```

Or use the Vercel dashboard for environment variables and deployment settings.

## Google Sheets API

The dashboard expects a Google Apps Script API layer exposed as a web app. Use `GET` for reads and `POST` for writes, with `_method=PATCH` or `_method=DELETE` when updating or removing records. The client is wired in `src/lib/api.ts`.

Example endpoint patterns:
- `GET /tasks`
- `POST /tasks`
- `POST /tasks/:id?_method=PATCH`
- `POST /tasks/:id?_method=DELETE`
- `GET /updates`
- `POST /updates`

## Notes

- This project uses Google Sheets as the backend data source through an Apps Script API.
- All employee interactions should flow through the dashboard API, not direct sheet editing.
- The Excel importer is a backup/import tool, not the primary data store.
