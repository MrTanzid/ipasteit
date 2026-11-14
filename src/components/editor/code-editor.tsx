"use client";

import React, { useMemo, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { EditorView } from "@codemirror/view";
import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { json } from "@codemirror/lang-json";
import { sql } from "@codemirror/lang-sql";
import { rust } from "@codemirror/lang-rust";
import { markdown } from "@codemirror/lang-markdown";
import { UploadCloud, Minimize2 } from "lucide-react";

// Lazy load react-codemirror
const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="min-h-[380px] p-4 font-mono text-[13px] text-outline flex items-center justify-center">
      Initializing CodeMirror canvas...
    </div>
  ),
});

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
  onFileLoaded?: (content: string, syntax?: string, filename?: string) => void;
}

export function CodeEditor({
  value,
  onChange,
  language,
  placeholder = "// Paste code snippet, logs, or text here... (or drag & drop a file)",
  isWrapped = false,
  minHeight = "380px",
  readOnly = false,
  isZenMode = false,
  onExitZen,
  onFileLoaded,
}: CodeEditorProps) {
  const [isDragging, setIsDragging] = useState(false);

  // Esc key exits Zen mode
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
    const exts = [];
    if (isWrapped) {
      exts.push(EditorView.lineWrapping);
    }

    switch (language) {
      case "typescript":
        exts.push(javascript({ typescript: true }));
        break;
      case "javascript":
        exts.push(javascript());
        break;
      case "python":
        exts.push(python());
        break;
      case "html":
        exts.push(html());
        break;
      case "css":
        exts.push(css());
        break;
      case "json":
        exts.push(json());
        break;
      case "sql":
        exts.push(sql());
        break;
      case "rust":
        exts.push(rust());
        break;
      case "markdown":
        exts.push(markdown());
        break;
      default:
        break;
    }
    return exts;
  }, [language, isWrapped]);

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

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative w-full font-mono text-[13px] leading-[22px] transition-all ${
        isZenMode
          ? "fixed inset-0 z-50 bg-surface-container-lowest p-6 flex flex-col overflow-auto"
          : "bg-surface-container-lowest overflow-hidden"
      }`}
    >
      {/* Zen Mode Header Bar */}
      {isZenMode && (
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-outline-variant font-sans">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-on-surface">Zen Mode</span>
            <span className="text-on-surface-variant text-[12px]">• Press Esc to exit</span>
          </div>
          <button
            type="button"
            onClick={onExitZen}
            className="flex items-center gap-1.5 px-3 py-1 rounded border border-outline-variant hover:bg-surface-container text-on-surface text-[12px] font-medium"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Exit Zen Mode</span>
          </button>
        </div>
      )}

      {/* Drag & Drop Visual Dropzone Overlay */}
      {isDragging && (
        <div className="absolute inset-0 z-30 bg-surface-container-lowest/90 backdrop-blur-sm border-2 border-dashed border-aurora flex flex-col items-center justify-center p-6 text-center animate-in fade-in duration-100">
          <UploadCloud className="w-10 h-10 text-aurora mb-2 animate-bounce" />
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
        height={isZenMode ? "calc(100vh - 120px)" : "auto"}
        minHeight={isZenMode ? "calc(100vh - 120px)" : minHeight}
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
        theme="light"
        className="codemirror-monolithic"
      />
    </div>
  );
}
