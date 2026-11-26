import { BlogArticle } from "../types";

export const CICD_JSON_LOGS_ARTICLE: BlogArticle = {
  slug: "share-json-logs-and-stack-traces-from-ci-cd-pipelines",
  title: "How to Share CI/CD Build Logs and JSON Payloads Instantly with cURL",
  excerpt:
    "Stop downloading massive CI artifact zips just to inspect a failing test output. Learn how to stream GitHub Actions logs, Docker traces, and formatted JSON payloads to instant URLs.",
  category: "Architecture & Edge",
  keywords: [
    "share build logs from github actions",
    "pipe ci cd logs to pastebin",
    "share json online",
    "curl upload log",
    "format and share json",
    "devops log sharing",
  ],
  author: {
    name: "IPasteIt Infrastructure",
    handle: "@ipasteit",
    role: "CLI & Edge Team",
  },
  publishedAt: "November 24, 2026",
  updatedAt: "November 26, 2026",
  isoDate: "2026-11-24T09:00:00Z",
  readingTime: "8 min read",
  featured: false,
  keyTakeaways: [
    {
      title: "Zero-Key CI Uploads",
      detail: "Stream failing CI stdout directly via curl --data-binary @- without provisioning personal API tokens.",
    },
    {
      title: "Prettify & Share JSON",
      detail: "Use /tools/share-json to format minified webhook payloads and link specific lines via #L15-L22.",
    },
    {
      title: "Automatic TTL Cleanup",
      detail: "Set 1h or 1d expiration headers on CI pastes so ephemeral build traces auto-expire cleanly.",
    },
  ],
  faqs: [
    {
      question: "How do I upload a failing CI/CD log to IPasteIt using curl?",
      answer:
        "Pipe any log file to POST https://ipasteit.bond/api/pastes using curl -s --data-binary @build.log. You can pass x-paste-expiration: 1d and x-paste-syntax: bash headers to configure TTL and highlighting.",
    },
    {
      question: "What is the maximum paste size for anonymous curl uploads?",
      answer:
        "Anonymous pastes support up to 512 KB per upload via createPaste, which comfortably holds thousands of lines of build logs, JSON responses, or stack traces.",
    },
    {
      question: "How can I share a specific line range in a large JSON or log file?",
      answer:
        "Open the created /p/{slug} link, click any line number in the gutter (or Shift-click a second line), and copy the generated #L15-L22 anchor URL.",
    },
  ],
  content: `## Why Teams Stream CI/CD Logs to Ephemeral Paste URLs

CI/CD runners generate thousands of lines of noisy console output that are awkward to read inside web log viewers or download as archived zip files. Piping just the failing test summary or error payload to an ephemeral paste URL gives reviewers a clean, syntax-highlighted page with direct line-number links and a plain-text \`/raw\` endpoint.

Because [IPasteIt's REST API](https://ipasteit.bond/docs/api) accepts raw \`stdin\` payloads without requiring an API key or Cloudflare CAPTCHA bypass, it fits directly into GitHub Actions, GitLab CI, and remote SSH debugging sessions.

## How to Upload Failing GitHub Actions Logs with cURL

You can upload the tail of a failing test log in two lines inside any CI step with \`if: failure()\`. Setting \`x-paste-expiration: 1d\` ensures temporary failure logs clean themselves up automatically after 24 hours.

\`\`\`yaml
# .github/workflows/test.yml snippet
- name: Run test suite
  run: npm test 2>&1 | tee test-output.log

- name: Upload failure summary on error
  if: failure()
  run: |
    PASTE_URL=$(tail -n 200 test-output.log | curl -s --data-binary @- \\
      -H "x-paste-title: ci-failure-\${{ github.run_id }}.log" \\
      -H "x-paste-syntax: bash" \\
      -H "x-paste-expiration: 1d" \\
      https://ipasteit.bond/api/pastes)
    echo "Debug trace available at: $PASTE_URL"
\`\`\`

Want to customize headers, syntax, and burn-after-reading flags visually? Generate a ready-to-paste command with the interactive [cURL Pastebin Builder](https://ipasteit.bond/tools/curl-pastebin).

## How to Format and Share Minified JSON Payloads Online

API responses, webhook bodies, and Kubernetes manifests are often copied in compact single-line JSON that is unreadable in chat. Using IPasteIt's [Share & Format JSON tool](https://ipasteit.bond/tools/share-json), you can:

1. **Paste Compact JSON:** Drop any minified JSON payload into the CodeMirror editor.
2. **Click Format:** Prettify the JSON to 2-space indentation in one click locally in your browser.
3. **Scrub Sensitive Tokens (Optional):** Click **Scrub Secrets** to redact any embedded JWTs or API keys before saving.
4. **Link Exact Lines:** On the resulting \`/p/{slug}\` page, click or Shift-click line numbers in the gutter to share an exact \`#L42-L58\` range with your teammate.

## Fetching Raw Configs Cleanly in Scripts

Every paste created via the web editor or \`POST /api/pastes\` exposes a pure UTF-8 plain-text endpoint at \`https://ipasteit.bond/raw/{slug}\`. Unlike HTML-wrapped paste pages, \`/raw/{slug}\` returns \`Content-Type: text/plain; charset=utf-8\` with \`X-Content-Type-Options: nosniff\` and \`X-Robots-Tag: noindex, nofollow, noarchive\`:

\`\`\`bash
# Inspect JSON directly with jq in your terminal
curl -sSL https://ipasteit.bond/raw/x94g2k | jq .
\`\`\`

For more examples covering \`DELETE\`, \`PATCH\` updates with management tokens, and JSON request schemas, read the [IPasteIt REST API Reference](https://ipasteit.bond/docs/api).`,
};
