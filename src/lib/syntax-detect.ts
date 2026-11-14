export function detectSyntax(content: string): string | null {
  if (!content || content.length < 10) return null;
  const trimmed = content.trim();

  // JSON
  if (
    (trimmed.startsWith("{") && trimmed.endsWith("}")) ||
    (trimmed.startsWith("[") && trimmed.endsWith("]"))
  ) {
    try {
      JSON.parse(trimmed);
      return "json";
    } catch {
      // ignore
    }
  }

  // HTML / XML
  if (/^<!DOCTYPE\s+html/i.test(trimmed) || /<html[\s>]/i.test(trimmed)) return "html";
  if (/^<\?xml/i.test(trimmed)) return "xml";

  // Bash / Shell
  if (/^#!\s*\/(usr\/)?bin\/(env\s+)?(bash|sh|zsh)/.test(trimmed)) return "bash";

  // Python
  if (/^#!\s*\/(usr\/)?bin\/(env\s+)?python/.test(trimmed)) return "python";
  if (
    /\bdef\s+[a-zA-Z_]\w*\s*\(.*\)\s*:/m.test(trimmed) &&
    (/\bfrom\s+[a-zA-Z_]\w*\s+import\b/m.test(trimmed) || /\bprint\(.*\)/.test(trimmed))
  ) {
    return "python";
  }

  // Rust
  if (
    /\bfn\s+main\s*\(\s*\)/.test(trimmed) ||
    /\blet\s+mut\s+/.test(trimmed) ||
    /\bimpl\b.*\{/.test(trimmed)
  ) {
    return "rust";
  }

  // Go
  if (/^package\s+[a-zA-Z_]\w*/m.test(trimmed) && /\bfunc\s+[a-zA-Z_]\w*/m.test(trimmed)) {
    return "go";
  }

  // SQL
  if (/\b(SELECT|INSERT\s+INTO|UPDATE|DELETE\s+FROM|CREATE\s+TABLE|ALTER\s+TABLE)\b/i.test(trimmed)) {
    return "sql";
  }

  // YAML
  if (/^(version:|services:|apiVersion:|kind:|metadata:)/m.test(trimmed)) {
    return "yaml";
  }

  // Markdown
  if (/^#\s+.+/m.test(trimmed) && /\n##\s+.+/m.test(trimmed)) {
    return "markdown";
  }

  // TypeScript / JavaScript
  if (/\binterface\s+[A-Z]\w*\s*\{/.test(trimmed) || /\btype\s+[A-Z]\w*\s*=/.test(trimmed)) {
    return "typescript";
  }
  if (
    /\bconsole\.log\(/.test(trimmed) ||
    /\bconst\s+[a-zA-Z_]\w*\s*=/.test(trimmed) ||
    /\bfunction\s+[a-zA-Z_]\w*\s*\(/.test(trimmed)
  ) {
    return "javascript";
  }

  return null;
}
