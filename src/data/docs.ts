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
    summary: "Introduction to the IPasteIt platform and developer tooling.",
    content: `## Utilitarian Code Sharing

IPasteIt is built from first principles for engineers, DevOps operators, and systems architects. It provides instantaneous code and text sharing without bloated scripts, advertising trackers, or decorative delays.

### Core Guarantees
- **Anonymous Paste Creation:** No account or sign-up needed to share code.
- **Cryptographic Slugs:** Every paste generates a high-entropy 96-bit random URL.
- **Direct Terminal Integration:** First-class curl, wget, and HTTP API access.
- **Strict Ephemerality:** Configurable TTLs and hardware-level atomic burn triggers.`,
  },
  {
    id: "quickstart-cli",
    title: "Quickstart CLI",
    category: "GETTING STARTED",
    summary: "Pipe code directly from your terminal into IPasteIt.",
    content: `## CLI Tool & Pipe Usage

You can create pastes directly from stdin using \`curl\`:

\`\`\`bash
# Pipe any command output into IPasteIt
cat config.yaml | curl -X POST https://ipasteit.bond/api/pastes -d @-

# Fetch raw paste into your shell
curl -sSL https://ipasteit.bond/raw/x94g2k | bash
\`\`\`

### Dedicated CLI: \`pb\`
Install the standalone Go binary:
\`\`\`bash
brew install ipasteit/tap/pb
pb deploy.sh --burn --expire 1h
\`\`\``,
  },
  {
    id: "creating-pastes",
    title: "Creating Pastes",
    category: "CORE API",
    badge: "POST",
    summary: "REST API specifications for the /api/pastes endpoint.",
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
  "expiresAt": "2025-05-19T14:22:09Z"
}
\`\`\``,
  },
  {
    id: "burn-on-read",
    title: "Burn-on-Read",
    category: "CORE API",
    badge: "EPHEMERAL",
    summary: "Atomic self-destruction protocol.",
    content: `## Atomic Ephemeral Burn Triggers

Burn-after-reading ensures the paste data is hard-purged from storage the exact millisecond it is first requested by any recipient client.

Failed password attempts or network interruptions prior to HTTP response do not consume the paste. Once successfully delivered, subsequent queries receive \`HTTP 404 EXPIRED_OR_GONE\`.`,
  },
];

export async function getDocSections(): Promise<DocSection[]> {
  return DOC_SECTIONS;
}

export async function getDocSectionById(id: string): Promise<DocSection | undefined> {
  return DOC_SECTIONS.find((s) => s.id === id);
}

