# IPasteIt — Phased Implementation Plan

**Domain:** `https://ipasteit.bond`  
**Stack:** Next.js (App Router), React, TypeScript, Tailwind CSS, CodeMirror 6, Supabase PostgreSQL, Upstash Redis

---

## Phase 1: Inspection & Architecture (Completed)
- [x] Inspect existing workspace and designs
- [x] Analyze design tokens in `design/monolithic_terminal/DESIGN.md`
- [x] Map 15 page designs to routes
- [x] Define clean architecture complying with `GEMINI.md` (`pages/`, `components/`, `data/`)
- [x] Produce architecture, database schema, security checklist, and API docs

## Phase 2: Project Setup, Design System & Database Schema
- [x] Initialize Next.js TypeScript project with Tailwind CSS v3
- [x] Configure Tailwind theme tokens (Monolithic Terminal palette, Inter & JetBrains Mono)
- [x] Setup Supabase migrations (`supabase/migrations/001_initial_schema.sql`)
- [x] Setup database types, RLS policies, and database connection logic in `src/data/`
- [x] Configure environment variables template (`.env.example`)

## Phase 3: Shared Components & Layout
- [x] Top Navigation bar (`src/components/layout/top-nav.tsx`)
- [x] Utilitarian Telemetry subheader (`src/components/layout/sub-header-bar.tsx`)
- [x] Utilitarian Footer (`src/components/layout/footer.tsx`)
- [x] Theme toggle (Dark / Light mode support)
- [x] UI primitives (`button`, `input`, `select`, `badge`, `dialog`, `toast`)

## Phase 4: Core Paste Creation & Editor
- [x] CodeMirror 6 integration with language support & line numbers
- [x] Editor toolbar (language select, filename, wrap toggle, indentation, clear)
- [x] Editor status bar (UTF-8, LF, word count, char count, lines)
- [x] Paste Settings panel (title, visibility, expiration, password, burn-after-reading, allow-duplication)
- [x] Cryptographic random slug generator (at least 96 bits entropy)
- [x] Anonymous management token generator (Blake3 / SHA-256 hash storage)
- [x] Paste creation API (`POST /api/pastes`)

## Phase 5: Paste Viewer, Raw View & ephemerality
- [x] Paste Viewer screen (`/p/[slug]`)
- [x] Creation success screen (`/p/[slug]/created` or modal) with one-time management token
- [x] Password Challenge unlock screen
- [x] 404 / Expired diagnostic screen
- [x] Raw Paste View (`/raw/[slug]`) with plain text header drawer & curl endpoint
- [x] Download endpoint (`/download/[slug]`)
- [x] Atomic Burn-After-Reading consumption logic
- [x] Fork / Duplicate paste action

## Phase 6: Authentication & User Accounts
- [x] Login & Registration screens (`/login`, `/register`)
- [x] Password reset & verification flow
- [x] Supabase Auth integration (email/password & OAuth)
- [x] Protected routes middleware

## Phase 7: User Dashboard & Settings
- [x] Dashboard overview with real telemetry metrics (`/dashboard`)
- [x] My Pastes management table (`/dashboard/pastes`) with search, filter, edit, delete
- [x] Account settings screen (`/dashboard/settings`) with preferences & security

## Phase 8: Explore, Blog & Documentation
- [x] Public explore feed with search, language filters, sorting, and pagination (`/explore`)
- [x] Documentation portal (`/docs`, `/docs/[slug]`) with 3-column layout
- [x] Technical engineering blog (`/blog`, `/blog/[slug]`) with RSS feed
- [x] Report abuse gateway (`/report`) with live validation & Blake3 preview
- [x] Supporting pages: `/about`, `/contact`, `/faq`, `/privacy`, `/terms`, `/cookies`, `/acceptable-use`

## Phase 9: Admin Moderation Console
- [x] Admin authentication & authorization check (`role === 'admin'`)
- [x] Admin console (`/admin`) with sidebar navigation
- [x] Abuse reports moderation queue (Quarantine, Dismiss, Hard Purge)
- [x] User and paste moderation tables
- [x] Append-only audit logging

## Phase 10: Security, Verification & Build
- [x] Rate limiting utilities (Upstash Redis with memory fallback)
- [x] Input validation with Zod on client and server
- [x] Security headers (CSP, X-Content-Type-Options, Referrer-Policy)
- [x] Production build verification (`npm run build`)
- [x] Documentation finalize
