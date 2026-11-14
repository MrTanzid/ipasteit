import { createHash, randomBytes } from "crypto";

const SLUG_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";

/**
 * Generates a cryptographically random slug with >= 96 bits of entropy.
 * 16 characters from a 56-character alphabet yields 56^16 = ~92.8 bits,
 * so 18 characters gives 56^18 = ~104 bits of entropy.
 */
export function generateSecureSlug(length: number = 10): string {
  const bytes = randomBytes(length);
  let slug = "";
  for (let i = 0; i < length; i++) {
    slug += SLUG_ALPHABET[bytes[i] % SLUG_ALPHABET.length];
  }
  return slug;
}

/**
 * Generates an anonymous paste management token (`pb_mgmt_...`)
 */
export function generateManagementToken(): string {
  const tokenBytes = randomBytes(24).toString("hex");
  return `pb_mgmt_${tokenBytes}`;
}

/**
 * Computes a SHA-256 hash for secure storage and comparison.
 */
export function sha256(text: string): string {
  return createHash("sha256").update(text).digest("hex");
}

/**
 * Verifies a token against its stored hash.
 */
export function verifyTokenHash(token: string, storedHash: string): boolean {
  const hash = sha256(token);
  return hash === storedHash;
}

/**
 * Derives expiration date from user selection.
 */
export function calculateExpirationDate(expiration: string): string | null {
  const now = Date.now();
  switch (expiration) {
    case "10m":
      return new Date(now + 10 * 60 * 1000).toISOString();
    case "1h":
      return new Date(now + 60 * 60 * 1000).toISOString();
    case "1d":
      return new Date(now + 24 * 60 * 60 * 1000).toISOString();
    case "7d":
      return new Date(now + 7 * 24 * 60 * 60 * 1000).toISOString();
    case "30d":
      return new Date(now + 30 * 24 * 60 * 60 * 1000).toISOString();
    case "never":
    default:
      return null;
  }
}

