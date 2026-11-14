export interface LanguageOption {
  id: string;
  name: string;
  extension: string;
  mime: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { id: "plaintext", name: "Plain Text", extension: "txt", mime: "text/plain" },
  { id: "typescript", name: "TypeScript", extension: "ts", mime: "text/typescript" },
  { id: "javascript", name: "JavaScript", extension: "js", mime: "text/javascript" },
  { id: "python", name: "Python", extension: "py", mime: "text/x-python" },
  { id: "html", name: "HTML", extension: "html", mime: "text/html" },
  { id: "css", name: "CSS", extension: "css", mime: "text/css" },
  { id: "json", name: "JSON", extension: "json", mime: "application/json" },
  { id: "sql", name: "SQL", extension: "sql", mime: "text/x-sql" },
  { id: "rust", name: "Rust", extension: "rs", mime: "text/rust" },
  { id: "go", name: "Go", extension: "go", mime: "text/x-go" },
  { id: "bash", name: "Bash / Shell", extension: "sh", mime: "text/x-sh" },
  { id: "markdown", name: "Markdown", extension: "md", mime: "text/markdown" },
  { id: "yaml", name: "YAML", extension: "yml", mime: "text/yaml" },
  { id: "c", name: "C", extension: "c", mime: "text/x-c" },
  { id: "cpp", name: "C++", extension: "cpp", mime: "text/x-c++" },
  { id: "csharp", name: "C#", extension: "cs", mime: "text/x-csharp" },
  { id: "java", name: "Java", extension: "java", mime: "text/x-java" },
  { id: "php", name: "PHP", extension: "php", mime: "text/x-php" },
  { id: "xml", name: "XML", extension: "xml", mime: "application/xml" },
  { id: "ruby", name: "Ruby", extension: "rb", mime: "text/x-ruby" },
  { id: "swift", name: "Swift", extension: "swift", mime: "text/x-swift" },
];

export function getLanguageById(id: string): LanguageOption {
  return SUPPORTED_LANGUAGES.find((lang) => lang.id === id) || SUPPORTED_LANGUAGES[0];
}

export function getLanguageExtension(id: string): string {
  return getLanguageById(id).extension;
}

