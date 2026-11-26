import React from "react";

type TokenType = "comment" | "string" | "keyword" | "number" | "type" | "property" | "plain";

interface Token {
  type: TokenType;
  value: string;
}

const COMMON_KEYWORDS = new Set([
  "import", "export", "from", "default", "const", "let", "var", "function", "async",
  "await", "return", "if", "else", "for", "while", "switch", "case", "break",
  "continue", "try", "catch", "finally", "throw", "new", "class", "extends",
  "implements", "interface", "type", "enum", "struct", "fn", "pub", "use", "mod",
  "impl", "match", "def", "elif", "lambda", "with", "as", "pass", "yield",
  "func", "package", "go", "defer", "chan", "select", "SELECT", "FROM", "WHERE",
  "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "TABLE",
  "ALTER", "DROP", "JOIN", "ON", "AND", "OR", "NOT", "NULL", "RETURNING",
  "true", "false", "null", "undefined", "None", "True", "False", "nil", "self", "this",
]);

const COMMON_TYPES = new Set([
  "string", "number", "boolean", "void", "any", "unknown", "never", "Promise",
  "Record", "Array", "Map", "Set", "Error", "UUID", "TIMESTAMPTZ", "TEXT",
  "VARCHAR", "BIGINT", "BOOLEAN", "JSONB", "int", "str", "bool", "float",
  "u8", "u16", "u32", "u64", "usize", "i32", "i64", "String", "Vec", "Option", "Result",
]);

const TOKEN_CLASSES: Record<TokenType, string> = {
  comment: "text-outline italic",
  string: "text-emerald-600 dark:text-emerald-400",
  keyword: "text-primary font-semibold",
  number: "text-amber-600 dark:text-amber-400",
  type: "text-sky-600 dark:text-sky-400",
  property: "text-violet-600 dark:text-violet-400",
  plain: "text-on-surface",
};

function tokenizeLine(line: string, syntax: string): Token[] {
  if (!line || syntax === "plaintext") {
    return [{ type: "plain", value: line || " " }];
  }

  const tokens: Token[] = [];
  let i = 0;
  const len = line.length;
  const hashCommentLangs = new Set(["python", "bash", "yaml", "ruby"]);
  const dashCommentLangs = new Set(["sql"]);

  while (i < len) {
    const rest = line.slice(i);

    if (
      rest.startsWith("//") ||
      (hashCommentLangs.has(syntax) && rest.startsWith("#")) ||
      (dashCommentLangs.has(syntax) && rest.startsWith("--"))
    ) {
      tokens.push({ type: "comment", value: rest });
      break;
    }

    const ch = line[i];
    if (ch === '"' || ch === "'" || ch === "`") {
      let j = i + 1;
      while (j < len) {
        if (line[j] === "\\") {
          j += 2;
          continue;
        }
        if (line[j] === ch) {
          j++;
          break;
        }
        j++;
      }
      const strVal = line.slice(i, j);
      const isJsonKey = syntax === "json" && ch === '"' && /^\s*:/.test(line.slice(j));
      tokens.push({ type: isJsonKey ? "property" : "string", value: strVal });
      i = j;
      continue;
    }

    const numMatch = rest.match(/^(?:0x[0-9a-fA-F]+|\d+(?:\.\d+)?)\b/);
    if (numMatch && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      tokens.push({ type: "number", value: numMatch[0] });
      i += numMatch[0].length;
      continue;
    }

    const wordMatch = rest.match(/^[A-Za-z_][A-Za-z0-9_-]*/);
    if (wordMatch) {
      const word = wordMatch[0];
      const after = line.slice(i + word.length);
      let type: TokenType = "plain";
      if (syntax === "yaml" && /^\s*:/.test(after)) {
        type = "property";
      } else if (COMMON_KEYWORDS.has(word) || COMMON_KEYWORDS.has(word.toUpperCase())) {
        type = "keyword";
      } else if (COMMON_TYPES.has(word)) {
        type = "type";
      }
      tokens.push({ type, value: word });
      i += word.length;
      continue;
    }

    let j = i + 1;
    while (j < len && !/[A-Za-z0-9_"'`#/\\-]/.test(line[j])) {
      j++;
    }
    tokens.push({ type: "plain", value: line.slice(i, j) });
    i = j;
  }

  return tokens.length > 0 ? tokens : [{ type: "plain", value: " " }];
}

export function highlightCodeLine(line: string, syntax: string): React.ReactNode {
  const tokens = tokenizeLine(line, syntax.toLowerCase());
  return tokens.map((tok, idx) =>
    tok.type === "plain" ? (
      <React.Fragment key={idx}>{tok.value}</React.Fragment>
    ) : (
      <span key={idx} className={TOKEN_CLASSES[tok.type]}>
        {tok.value}
      </span>
    )
  );
}
