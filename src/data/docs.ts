export interface DocSection {
  id: string;
  title: string;
  category: "GETTING STARTED" | "CORE API" | "CLI & SDKs" | "SECURITY";
  badge?: string;
  summary: string;
  content: string;
}

export const DOC_SECTIONS: DocSection[] = [
  {
    id: "overview",
    title: "Overview",
    category: "GETTING STARTED",
    badge: "v1.4",
    summary: "Introduction to the IPasteIt platform, architecture, and developer workflows.",
    content: `## Utilitarian Code Sharing

IPasteIt is built from first principles for engineers, DevOps operators, and systems architects. It provides instantaneous code and text sharing without advertisements, tracking bloat, or mandatory account walls.

### Core Guarantees
- **Anonymous Paste Creation:** No account or sign-up needed to share code.
- **Cryptographic Slugs & Tokens:** Every anonymous paste receives a random slug and a SHA-256-hashed management token (\`pb_mgmt_...\`) so you can edit via \`PATCH\` or delete via \`DELETE\`.
- **Direct Terminal Integration:** Native \`curl\`, \`wget\`, and HTTP REST API endpoints with \`text/plain\` responses.
- **Client-Side E2EE & Burn-on-Read:** Browser-created password pastes use PBKDF2-SHA256 (310,000 iterations) + WebCrypto AES-256-GCM before upload.`,
  },
  {
    id: "cli",
    title: "Quickstart CLI & curl",
    category: "GETTING STARTED",
    badge: "CURL",
    summary: "Pipe code, build logs, and diffs directly from your terminal into IPasteIt.",
    content: `## Terminal Pipe Usage with curl

Stream stdin directly into IPasteIt with zero API keys or CAPTCHA walls:

\`\`\`bash
# Pipe any file or command output directly into IPasteIt
cat config.yaml | curl -s --data-binary @- https://ipasteit.bond/api/pastes

# Set title, syntax, expiration, or burn-on-read via headers or query params
cat deploy.log | curl -s --data-binary @- \\
  -H "x-paste-title: deploy.log" \\
  -H "x-paste-expiration: 1h" \\
  -H "x-paste-burn: true" \\
  https://ipasteit.bond/api/pastes

# Fetch raw plaintext into your terminal or pipeline
curl -sSL https://ipasteit.bond/raw/x94g2k
\`\`\`

### Reusable Shell Function (~/.bashrc or ~/.zshrc)
\`\`\`bash
ipaste() {
  curl -s --data-binary @- "https://ipasteit.bond/api/pastes?expiration=\${1:-1d}"
}
# Usage: git diff | ipaste 1h
\`\`\``,
  },
  {
    id: "api",
    title: "REST API Reference",
    category: "CORE API",
    badge: "REST",
    summary: "Create, read, update (PATCH), and delete pastes via HTTP JSON endpoints.",
    content: `## POST /api/pastes

Create a paste with optional expiration, password protection, and visibility settings.

### Request Body (JSON)
\`\`\`json
{
  "title": "deploy_script.sh",
  "content": "echo 'Hello world'",
  "syntax": "bash",
  "visibility": "unlisted",
  "expiration": "1d",
  "burnAfterReading": false
}
\`\`\`

### Response (201 Created)
\`\`\`json
{
  "slug": "x94g2k",
  "url": "https://ipasteit.bond/p/x94g2k",
  "rawUrl": "https://ipasteit.bond/raw/x94g2k",
  "managementToken": "pb_mgmt_8f7b...",
  "expiresAt": "2026-11-27T14:22:09Z"
}
\`\`\`

## PATCH /api/pastes/{slug} & DELETE /api/pastes/{slug}
Supply your \`x-management-token: pb_mgmt_...\` header to edit title/content/visibility or permanently delete an anonymous paste.`,
  },
  {
    id: "burn-after-reading",
    title: "Burn-After-Reading",
    category: "CORE API",
    badge: "EPHEMERAL",
    summary: "Atomic single-read self-destruction protocol for one-time secrets.",
    content: `## Atomic Ephemeral Burn Triggers

Burn-after-reading ensures the paste payload is atomically marked consumed on its very first successful delivery.

- Unprotected burn pastes are consumed atomically via conditional database update (\`WHERE status = 'active'\`) so concurrent reads cannot race.
- Password-protected burn pastes require valid passphrase verification via \`POST /api/pastes/{slug}/unlock\` before consumption—failed password guesses never destroy the paste.
- Subsequent requests receive \`HTTP 410 Gone\` (API) or \`HTTP 404\` (raw stream).`,
  },
  {
    id: "encryption",
    title: "Client-Side Encryption",
    category: "SECURITY",
    badge: "AES-256",
    summary: "WebCrypto PBKDF2-SHA256 + AES-256-GCM encryption specification.",
    content: `## Browser-Native Zero-Knowledge Encryption

When you protect a paste with a passphrase in the IPasteIt web editor:

1. **Key & Verifier Derivation:** The browser generates two 16-byte random salts and derives a 256-bit AES-GCM key plus a separate authentication verifier using **PBKDF2-SHA256 (310,000 iterations)**.
2. **Authenticated Encryption:** Your snippet is encrypted in local browser memory with **AES-256-GCM** and a fresh 12-byte random IV.
3. **Zero Plaintext Transmission:** Only the \`IPASTE_E2EE_V1\` ciphertext envelope and the separate auth verifier are sent to \`POST /api/pastes\`. Neither your plaintext code nor your plaintext passphrase leaves your browser.`,
  },
];

export async function getDocSections(): Promise<DocSection[]> {
  return DOC_SECTIONS;
}

export async function getDocSectionById(id: string): Promise<DocSection | undefined> {
  return DOC_SECTIONS.find((s) => s.id === id);
}
