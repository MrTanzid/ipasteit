import { Paste } from "./types";

export const DEFAULT_SEEDED_PASTES: Paste[] = [
  {
    id: "d1a1b1c1-1111-4000-8000-000000000001",
    slug: "x94g2k",
    user_id: null,
    title: "dispatchEphemeralPaste.ts",
    content: `/**
 * PasteBin Sovereign Engine - Ephemeral Dispatch Service
 * Node: US-EAST-02 | License: MIT
 */
export interface PastePayload {
  id: string;
  title?: string;
  content: string;
  burnAfterRead: boolean;
  expiresInSeconds: number;
}

export async function dispatchEphemeralPaste(
  payload: PastePayload
): Promise<{ url: string; token: string }> {
  const endpoint = "https://ipasteit.bond/api/v1/pastes";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return await response.json();
}`,
    syntax: "typescript",
    visibility: "public",
    is_discoverable: true,
    password_hash: null,
    expires_at: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
    burn_after_reading: false,
    consumed_at: null,
    allow_duplicate: true,
    deletion_token_hash: null,
    view_count: 42,
    status: "active",
    created_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    author_name: "Anonymous",
  },
  {
    id: "d1a1b1c1-1111-4000-8000-000000000002",
    slug: "k73f9",
    user_id: null,
    title: "docker-compose-pg.yml",
    content: `version: '3.8'
services:
  postgres:
    image: postgres:16-alpine
    container_name: pastebin_pg
    environment:
      POSTGRES_USER: pastebin
      POSTGRES_PASSWORD: secure_dev_password
      POSTGRES_DB: pastebin_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:`,
    syntax: "yaml",
    visibility: "public",
    is_discoverable: true,
    password_hash: null,
    expires_at: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString(),
    burn_after_reading: false,
    consumed_at: null,
    allow_duplicate: true,
    deletion_token_hash: null,
    view_count: 45,
    status: "active",
    created_at: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 18 * 60 * 1000).toISOString(),
    author_name: "Anonymous",
  },
  {
    id: "d1a1b1c1-1111-4000-8000-000000000003",
    slug: "w28b1",
    user_id: null,
    title: "auth-middleware.go",
    content: `package middleware

import (
	"net/http"
	"strings"
)

func RequireBearerAuth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		auth := r.Header.Get("Authorization")
		if !strings.HasPrefix(auth, "Bearer ") {
			http.Error(w, "Unauthorized: missing bearer token", http.StatusUnauthorized)
			return
		}
		next.ServeHTTP(w, r)
	})
}`,
    syntax: "go",
    visibility: "public",
    is_discoverable: true,
    password_hash: null,
    expires_at: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(),
    burn_after_reading: false,
    consumed_at: null,
    allow_duplicate: true,
    deletion_token_hash: null,
    view_count: 89,
    status: "active",
    created_at: new Date(Date.now() - 34 * 60 * 1000).toISOString(),
    updated_at: new Date(Date.now() - 34 * 60 * 1000).toISOString(),
    author_name: "Anonymous",
  },
];
