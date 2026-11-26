"use client";

import React, { useState, useEffect } from "react";
import { X, Key, Trash2, Save, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModalDialog } from "@/components/ui/modal-dialog";
import { updatePaste, deletePaste } from "@/data/pastes";
import { Paste } from "@/data/types";
import { safeSessionStorageGet } from "@/lib/utils";

export interface ManagePasteModalProps {
  slug: string;
  currentTitle: string;
  currentContent: string;
  currentSyntax: string;
  isOpen: boolean;
  onClose: () => void;
  onUpdated: (updated: Paste) => void;
  onDeleted: () => void;
}

export function ManagePasteModal({
  slug,
  currentTitle,
  currentContent,
  currentSyntax,
  isOpen,
  onClose,
  onUpdated,
  onDeleted,
}: ManagePasteModalProps) {
  const [token, setToken] = useState("");
  const [title, setTitle] = useState(currentTitle);
  const [content, setContent] = useState(currentContent);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const saved = safeSessionStorageGet(`pb_mgmt_${slug}`);
    if (saved) setToken(saved);
    setTitle(currentTitle);
    setContent(currentContent);
    setError(null);
  }, [isOpen, slug, currentTitle, currentContent]);

  if (!isOpen) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) {
      setError("Management token is required.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const updated = await updatePaste(
        slug,
        { title, content, syntax: currentSyntax },
        token.trim()
      );
      if (!updated) {
        setError("Invalid management token or paste cannot be edited.");
        return;
      }
      onUpdated(updated);
      onClose();
    } catch {
      setError("Failed to update paste.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!token.trim()) {
      setError("Management token is required to delete this paste.");
      return;
    }
    setDeleting(true);
    setError(null);
    try {
      const ok = await deletePaste(slug, token.trim());
      if (!ok) {
        setError("Invalid management token or unauthorized deletion.");
        return;
      }
      onDeleted();
    } catch {
      setError("Failed to delete paste.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} ariaLabel={`Manage paste ${slug}`} maxWidthClass="max-w-2xl">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-outline-variant pb-3">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-primary" />
            <h2 className="text-headline-sm font-semibold text-on-surface">
              Manage Paste (/p/{slug})
            </h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close manage dialog">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-1">
            <label htmlFor="mgmt-token-input" className="text-[12px] font-medium text-on-surface block">
              Management Token
            </label>
            <input
              id="mgmt-token-input"
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="pb_mgmt_..."
              className="w-full px-3 py-1.5 bg-surface-container-low border border-outline-variant rounded font-mono text-base md:text-xs text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="mgmt-title-input" className="text-[12px] font-medium text-on-surface block">
              Title
            </label>
            <input
              id="mgmt-title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              className="w-full px-3 py-1.5 bg-surface-container-low border border-outline-variant rounded text-base md:text-xs text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="mgmt-content-input" className="text-[12px] font-medium text-on-surface block">
              Content
            </label>
            <textarea
              id="mgmt-content-input"
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant rounded font-mono text-base md:text-xs text-on-surface focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/40"
            />
          </div>

          {error && (
            <div role="alert" className="flex items-center gap-2 text-xs text-error bg-error-container/30 border border-error/30 rounded p-2.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant">
            <Button
              type="button"
              variant="destructive"
              size="md"
              disabled={deleting || saving}
              onClick={handleDelete}
              className="flex items-center gap-1.5"
            >
              <Trash2 className="w-4 h-4" />
              <span>{deleting ? "Deleting..." : "Delete Paste"}</span>
            </Button>

            <div className="flex items-center gap-2">
              <Button type="button" variant="secondary" size="md" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={saving || deleting}
                className="flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Saving..." : "Save Changes"}</span>
              </Button>
            </div>
          </div>
        </form>
      </div>
    </ModalDialog>
  );
}
