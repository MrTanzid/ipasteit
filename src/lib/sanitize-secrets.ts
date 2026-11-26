export interface SanitizeResult {
  sanitized: string;
  redactedCount: number;
  findings: string[];
}

interface SecretRule {
  label: string;
  pattern: RegExp;
  replace: string | ((...args: string[]) => string);
}

const SECRET_RULES: SecretRule[] = [
  {
    label: "Private Key Block",
    pattern: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g,
    replace: "-----BEGIN PRIVATE KEY-----\n[REDACTED_PRIVATE_KEY]\n-----END PRIVATE KEY-----",
  },
  {
    label: "AWS Access Key",
    pattern: /\b(AKIA|ASIA)[0-9A-Z]{16}\b/g,
    replace: "$1****************",
  },
  {
    label: "GitHub Token",
    pattern: /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{20,}\b/g,
    replace: "$1_[REDACTED_TOKEN]",
  },
  {
    label: "OpenAI / Stripe / Slack Key",
    pattern: /\b(sk-[A-Za-z0-9_-]{16,}|sk_live_[A-Za-z0-9]{16,}|xox[baprs]-[A-Za-z0-9-]{12,})\b/g,
    replace: "[REDACTED_API_KEY]",
  },
  {
    label: "JWT Token",
    pattern: /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g,
    replace: "[REDACTED_JWT]",
  },
  {
    label: "Bearer Authorization Header",
    pattern: /(Authorization:\s*Bearer\s+|Bearer\s+)[A-Za-z0-9._\-+/=]{12,}/gi,
    replace: "$1[REDACTED_BEARER_TOKEN]",
  },
  {
    label: "Database Connection String",
    pattern: /\b(postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/([^:\s/]+):([^@\s]+)@/gi,
    replace: "$1://$2:[REDACTED_PASSWORD]@",
  },
  {
    label: "Sensitive .env / Config Secret",
    pattern:
      /^(\s*(?:export\s+)?[A-Z0-9_]*(?:SECRET|PASSWORD|PASSWD|TOKEN|API_KEY|PRIVATE_KEY|ACCESS_KEY|AUTH_KEY|CLIENT_SECRET|DB_PASS)\s*[:=]\s*)(["']?)[^\s"'\r\n#]{4,}\2/gim,
    replace: "$1$2[REDACTED]$2",
  },
];

/**
 * Redacts common API keys, JWTs, database passwords, private keys, and .env secrets
 * from logs and snippets before sharing.
 */
export function sanitizeSecrets(input: string): SanitizeResult {
  if (!input) {
    return { sanitized: input, redactedCount: 0, findings: [] };
  }

  let output = input;
  let redactedCount = 0;
  const findings = new Set<string>();

  for (const rule of SECRET_RULES) {
    const matches = output.match(rule.pattern);
    if (matches && matches.length > 0) {
      redactedCount += matches.length;
      findings.add(`${rule.label} (${matches.length})`);
      output = output.replace(rule.pattern, rule.replace as string);
    }
  }

  return {
    sanitized: output,
    redactedCount,
    findings: Array.from(findings),
  };
}
