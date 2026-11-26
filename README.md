# IPasteIt (`ipasteit.bond`)

A fast, ad-free, privacy-first text and code-sharing platform built for developers. Features zero-friction anonymous paste creation, browser-side AES-256-GCM encryption, atomic burn-after-reading links, secret scrubbing, and terminal `curl` piping.

## Features
- **Instant Paste Creation**: CodeMirror 6 with lazy-loaded language packs, line numbers, wrap toggle, and drag-and-drop file loading.
- **Zero-Knowledge Encryption**: Passphrase-protected pastes derive keys locally in the browser using PBKDF2-SHA256 (310,000 iterations) + AES-256-GCM.
- **Ephemeral & Secret Safe**: Atomic Burn-After-Reading RPC, timed expirations, and built-in pre-upload secret sanitizer.
- **Anonymous Management**: Cryptographic management tokens (`pb_mgmt_...`) allow creators to edit or delete snippets without an account.
- **Terminal-First API**: Pipe directly to `POST /api/pastes` via `curl` and fetch plaintext via `/raw/[slug]`.
- **Authenticated Moderation**: Role-verified Supabase Auth access for `/dashboard` and `/admin` abuse moderation.

## Tech Stack
- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS
- **Editor**: CodeMirror 6 (lazy language loading)
- **Database & Auth**: Supabase PostgreSQL + Supabase Auth (with in-memory dev fallback)
- **Rate Limiting**: Upstash Redis (with in-memory fallback)

## Production Deployment Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_EMAILS` (or set `role = 'admin'` in `public.profiles`)
   - `CRON_SECRET` (for `/api/cron/cleanup`)
3. Apply SQL migrations in `supabase/migrations/` (`001_initial_schema.sql` and `002_atomic_burn.sql`) to your Supabase project.
4. Build and start:
   ```bash
   npm run build
   npm start
   ```

## Verification
```bash
npm test
npm run build
```
