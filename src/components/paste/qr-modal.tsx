"use client";

import React, { useState, useEffect } from "react";
import { X, QrCode } from "lucide-react";
import { Button } from "../ui/button";
import { ModalDialog } from "../ui/modal-dialog";

export interface QrModalProps {
  url: string;
  isOpen: boolean;
  onClose: () => void;
}

export function QrModal({ url, isOpen, onClose }: QrModalProps) {
  return (
    <ModalDialog isOpen={isOpen} onClose={onClose} ariaLabel="QR Code Link" maxWidthClass="max-w-sm">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-outline-variant pb-3">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-primary" />
            <h2 className="text-headline-sm font-semibold text-on-surface">Scan with Mobile</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close QR dialog">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-4 bg-surface-container-low border border-outline-variant rounded flex flex-col items-center justify-center space-y-3">
          <svg className="w-40 h-40 text-on-surface" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm-2 10h8v8H2v-8zm2 2v4h4v-4H4zm10-14h8v8h-8V2zm2 2v4h4V4h-4zm-1 9h2v2h-2v-2zm3 0h2v2h-2v-2zm-3 3h2v2h-2v-2zm3 3h2v2h-2v-2zm2-3h2v2h-2v-2zm0-3h2v2h-2v-2zm-2 6h2v2h-2v-2z" />
          </svg>
          <p className="font-mono text-[11px] text-on-surface-variant text-center break-all select-all">
            {url}
          </p>
        </div>

        <Button variant="secondary" className="w-full" onClick={onClose}>
          Close
        </Button>
      </div>
    </ModalDialog>
  );
}
