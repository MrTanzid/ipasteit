"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface ModalDialogProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

/**
 * Native HTML <dialog> wrapper with showModal() focus management, Escape support,
 * backdrop click dismissal, and overscroll containment.
 */
export function ModalDialog({
  isOpen,
  onClose,
  ariaLabel,
  maxWidthClass = "max-w-lg",
  children,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={ariaLabel}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className={cn(
        "m-auto p-0 bg-transparent border-0 backdrop:bg-black/75 overscroll-contain",
        "w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)]",
        maxWidthClass
      )}
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 sm:p-6 text-on-surface animate-popover max-h-[85dvh] overflow-y-auto overscroll-contain">
        {children}
      </div>
    </dialog>
  );
}
