# PasteBin — Security Checklist

## 1. Input Validation & Content Hygiene
- [x] Strict Zod schemas on all API endpoints
- [x] Payload size limits: 512 KB for anonymous, 1 MB for authenticated users
- [x] Slug verification: Cryptographic alphanumeric (no directory traversal or regex injections)
- [x] Safe Output Encoding: All paste viewer components use sanitized text streams; no dangerous HTML execution
- [x] Safe Content-Disposition filenames on download routes

## 2. Cryptographic Security & Secrets
- [x] Passwords: Validated and hashed via Argon2id / WebCrypto SHA-256
- [x] Anonymous Ownership: Management tokens (`pb_mgmt_...`) are hashed prior to database persistence; plain tokens are never stored or logged
- [x] Slugs: At least 96 bits of cryptographic entropy
- [x] Burn-After-Reading: Atomic SQL conditional updates prevent race conditions and double-reads
- [x] Secrets: Zero credentials committed to git; `.env.example` provided

## 3. Rate Limiting & Abuse Prevention
- [x] Anonymous paste creation rate limit: 10/hour
- [x] Registered paste creation rate limit: 30/hour
- [x] Password unlock attempt limit: 5 attempts before cooldown
- [x] Honeypot and rate limiting on abuse report gateway

## 4. Caching & Cache-Control
- [x] `Cache-Control: no-store, private` on private, password-protected, burned, and dashboard endpoints
- [x] `Cache-Control: public, max-age=86400` only on static, public, non-expiring pastes
