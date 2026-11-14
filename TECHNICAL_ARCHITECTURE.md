# PasteBin — Technical Architecture

## 1. Architectural Philosophy
PasteBin is built with a utilitarian, developer-centric design inspired by tools like GitHub Gist and Linear. It rejects AI design cliches (random gradients, soft glows, oversized pills) and emphasizes:
- Hairline 1px borders
- Monospace typographic precision (JetBrains Mono + Inter)
- Instantaneous utility with zero friction
- Cryptographic rigor and ephemeral security

## 2. Directory Structure Conventions (`GEMINI.md`)
To ensure high readability and maintainability:
- **Screens**: Located in `src/pages/`
- **Shared Pieces**: Located in `src/components/`
- **Data Persistence**: Saving and loading logic in `src/data/`
- **File Limits**: Strict limit under 300 lines per file
- **Single Responsibility**: One job per file

```
src/
├── app/                  # Next.js App Router endpoints delegating to pages/
│   ├── (public)/         # Public landing, explore, blog, docs, legal
│   ├── (auth)/           # Login, register, password recovery
│   ├── p/[slug]/         # Paste viewer & created screens
│   ├── raw/[slug]/       # Raw curl and browser text view
│   ├── download/[slug]/  # Download endpoint
│   ├── dashboard/        # Authenticated user dashboard & settings
│   ├── admin/            # Moderation console
│   └── api/              # Route handlers (CRUD, unlock, explore, reports)
├── pages/                # Screen view components (complying with GEMINI.md)
├── components/           # Reusable UI & domain components
│   ├── layout/           # Navbar, footer, subheader
│   ├── editor/           # CodeMirror editor, toolbar, status bar
│   ├── paste/            # Viewer, actions, settings, modals
│   ├── dashboard/        # Metric cards, tables
│   ├── admin/            # Moderation sidebar, tables
│   └── ui/               # Buttons, inputs, dialogs, badges
├── data/                 # All database queries, mutations, API calls, and local store
└── lib/                  # Utilities, types, constants, crypto helpers
```

## 3. Security Architecture
- **Cryptographic Slugs**: 96+ bits of entropy (nanoid or custom crypto alphabet)
- **Anonymous Management**: High-entropy tokens (`pb_mgmt_...`), only hashed with SHA-256 in the database.
- **Passphrase Protection**: Argon2id / WebCrypto AES-GCM with server-side validation and rate limiting.
- **Atomic Ephemerality**: Burn-After-Reading uses atomic conditional updates (`UPDATE pastes SET status = 'consumed', consumed_at = NOW() WHERE slug = $1 AND status = 'active'`).
- **Safe Output Rendering**: No execution of pasted scripts or HTML. All content rendered as raw text or through syntax highlighter.
