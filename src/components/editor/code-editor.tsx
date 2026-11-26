"use client";

import React, { useMemo, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { EditorView, keymap } from "@codemirror/view";
import type { Extension } from "@codemirror/state";
import { UploadCloud, Minimize2 } from "lucide-react";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[240px] md:min-h-[380px] p-4 font-mono text-[13px] text-outline flex items-center justify-center">
      Initializing editor...
    </div>
  ),
});

async function loadLanguageExtension(lang: string): Promise<Extension | null> {
  switch (lang) {
    case "typescript": {
      const { javascript } = await import("@codemirror/lang-javascript");
      return javascript({ typescript: true });
    }
    case "javascript": {
      const { javascript } = await import("@codemirror/lang-javascript");
      return javascript();
    }
    case "python": {
      const { python } = await import("@codemirror/lang-python");
      return python();
    }
    case "html": {
      const { html } = await import("@codemirror/lang-html");
      return html();
    }
    case "css": {
      const { css } = await import("@codemirror/lang-css");
      return css();
    }
    case "json": {
      const { json } = await import("@codemirror/lang-json");
      return json();
    }
    case "sql": {
      const { sql } = await import("@codemirror/lang-sql");
      return sql();
    }
    case "rust": {
      const { rust } = await import("@codemirror/lang-rust");
      return rust();
    }
    case "markdown": {
      const { markdown } = await import("@codemirror/lang-markdown");
      return markdown();
    }
    default:
      return null;
  }
}

export interface CodeEditorProps {
  value: string;
  onChange: (val: string) => void;
  language: string;
  placeholder?: string;
  isWrapped?: boolean;
  minHeight?: string;
  readOnly?: boolean;
  isZenMode?: boolean;
  onExitZen?: () => void;
  onSubmitShortcut?: () => void;
  onFileLoaded?: (content: string, syntax?: string, filename?: string) => void;
}

export function CodeEditor({
  value,
  onChange,
  language,
  placeholder = "// Paste code snippet, logs, or text here... (or drag & drop a file)",
  isWrapped = false,
  minHeight,
  readOnly = false,
  isZenMode = false,
  onExitZen,
  onSubmitShortcut,
  onFileLoaded,
}: CodeEditorProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [langExt, setLangExt] = useState<Extension | null>(null);
  const [darkThemeExt, setDarkThemeExt] = useState<Extension | undefined>(undefined);

  useEffect(() => {
    const syncViewport = () => setIsCompactViewport(window.innerWidth < 768);
    syncViewport();
    window.addEventListener("resize", syncViewport, { passive: true });
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    syncTheme();

    const handleCustom = (e: Event) => {
      const detail = (e as CustomEvent<{ isDark?: boolean }>).detail;
      if (typeof detail?.isDark === "boolean") setIsDark(detail.isDark);
      else syncTheme();
    };
    window.addEventListener("ipasteit-theme-change", handleCustom);
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      window.removeEventListener("ipasteit-theme-change", handleCustom);
      observer.disconnect();
    };
  }, []);

  // Load dark theme only when dark mode is active
  useEffect(() => {
    if (!isDark || darkThemeExt) return;
    let active = true;
    import("@codemirror/theme-one-dark").then(({ oneDark }) => {
      if (active) setDarkThemeExt(oneDark);
    });
    return () => {
      active = false;
    };
  }, [isDark, darkThemeExt]);

  // Lazy-load only the active language grammar
  useEffect(() => {
    let active = true;
    loadLanguageExtension(language).then((ext) => {
      if (active) setLangExt(ext);
    });
    return () => {
      active = false;
    };
  }, [language]);

  useEffect(() => {
    if (!isZenMode || !onExitZen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onExitZen();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isZenMode, onExitZen]);

  const extensions = useMemo(() => {
    const exts: Extension[] = [];
    if (isWrapped) {
      exts.push(EditorView.lineWrapping);
    }
    if (onSubmitShortcut) {
      exts.push(
        keymap.of([
          {
            key: "Mod-Enter",
            run: () => {
              onSubmitShortcut();
              return true;
            },
          },
        ])
      );
    }
    if (langExt) {
      exts.push(langExt);
    }
    return exts;
  }, [langExt, isWrapped, onSubmitShortcut]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (typeof content !== "string") return;

      const ext = file.name.split(".").pop()?.toLowerCase();
      let detectedLang = language;

      if (ext === "ts" || ext === "tsx") detectedLang = "typescript";
      else if (ext === "js" || ext === "jsx") detectedLang = "javascript";
      else if (ext === "py") detectedLang = "python";
      else if (ext === "html") detectedLang = "html";
      else if (ext === "css") detectedLang = "css";
      else if (ext === "json") detectedLang = "json";
      else if (ext === "sql") detectedLang = "sql";
      else if (ext === "rs") detectedLang = "rust";
      else if (ext === "md") detectedLang = "markdown";
      else if (ext === "sh") detectedLang = "bash";
      else if (ext === "yml" || ext === "yaml") detectedLang = "yaml";

      onChange(content);
      if (onFileLoaded) {
        onFileLoaded(content, detectedLang, file.name);
      }
    };

    reader.readAsText(file);
  };

  const resolvedMinHeight = minHeight || (isCompactViewport ? "240px" : "380px");

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full font-mono text-[13px] leading-[22px] transition-colors ${
        isZenMode
          ? "fixed inset-0 z-50 bg-surface-container-lowest p-4 sm:p-6 flex flex-col overflow-auto overscroll-contain"
          : "bg-surface-container-lowest overflow-hidden"
      }`}
    >
      {isZenMode && (
        <div className="flex items-center justify-between pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-outline-variant font-sans">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-on-surface">Zen Mode</span>
            <span className="hidden sm:inline text-on-surface-variant text-[12px]">• Press Esc to exit</span>
          </div>
          <button
            type="button"
            onClick={onExitZen}
            className="flex items-center gap-1.5 px-3 py-2 min-h-[40px] sm:min-h-[32px] rounded border border-outline-variant hover:bg-surface-container text-on-surface text-[12px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Exit Zen Mode</span>
          </button>
        </div>
      )}

      {isDragging && (
        <div className="absolute inset-0 z-30 bg-surface-container-lowest/95 border-2 border-dashed border-primary flex flex-col items-center justify-center p-6 text-center pointer-events-none">
          <UploadCloud className="w-9 h-9 text-primary mb-2" />
          <div className="text-headline-sm font-bold text-on-surface">
            Drop file to import snippet
          </div>
          <p className="text-body-sm text-on-surface-variant mt-1">
            Contents and language syntax will be automatically detected.
          </p>
        </div>
      )}

      <CodeMirror
        value={value}
        placeholder={placeholder}
        height={isZenMode ? "calc(100dvh - 110px)" : "auto"}
        minHeight={isZenMode ? "calc(100dvh - 110px)" : resolvedMinHeight}
        extensions={extensions}
        onChange={onChange}
        readOnly={readOnly}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightActiveLine: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: false,
          indentOnInput: true,
          foldGutter: false,
        }}
        theme={isDark && darkThemeExt ? darkThemeExt : "light"}
        className="codemirror-monolithic"
      />
    </div>
  );
}
