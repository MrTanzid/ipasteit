# IPasteIt (`ipasteit.bond`)

A high-performance, secure, utilitarian text and code-sharing platform designed for developers. Features zero-friction anonymous paste creation, client-side encryption, ephemeral burn-after-reading, rate limiting, and an admin moderation console.

## Features
- **Instant Paste Creation**: CodeMirror 6 with 20+ languages, auto-indent, wrap, and line counters.
- **Utilitarian Design**: Monolithic Terminal design system (JetBrains Mono + Inter, 1px hairline borders, WCAG AAA contrast).
- **Ephemeral & Secure**: Atomic Burn-After-Reading, password protection, and time-based expiration.
- **Anonymous Management**: Cryptographic management token allows creators to edit/delete their pastes without requiring an account.
- **Developer-First**: Direct raw endpoints (`/raw/[slug]`) curl-compatible, download routes, and CLI support.
- **Full Dashboard & Admin**: Real-time statistics, search, filter, edit, abuse moderation queue, and audit logs.

## Tech Stack
- **Framework**: Next.js 15+ (App Router) with TypeScript
- **Styling**: Tailwind CSS v3 with Monolithic Terminal design tokens
- **Editor**: CodeMirror 6
- **Database & Auth**: Supabase PostgreSQL + Supabase Auth
- **Rate Limiting**: Upstash Redis (with graceful in-memory fallback)

## Getting Started
```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev

# Build for production
npm run build
```

## Support
For technical inquiries, bug reports, and assistance: `support@ipasteit.bond`.

