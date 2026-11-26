export const E2EE_PREFIX = "IPASTE_E2EE_V1:";
const PBKDF2_ITERATIONS = 310_000;

interface EncryptedEnvelope {
  v: 1;
  alg: "AES-256-GCM";
  kdf: "PBKDF2-SHA256";
  iter: number;
  salt: string;
  authSalt: string;
  iv: string;
  ct: string;
}

function toBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function fromBase64(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function getSubtle(): SubtleCrypto {
  if (typeof globalThis === "undefined" || !globalThis.crypto?.subtle) {
    throw new Error("WebCrypto API is unavailable in this environment");
  }
  return globalThis.crypto.subtle;
}

async function importPassphraseKey(passphrase: string): Promise<CryptoKey> {
  const subtle = getSubtle();
  return subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveBits", "deriveKey"]
  );
}

async function deriveAesKey(passphrase: string, salt: Uint8Array, iter: number): Promise<CryptoKey> {
  const subtle = getSubtle();
  const baseKey = await importPassphraseKey(passphrase);
  return subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt.buffer.slice(salt.byteOffset, salt.byteOffset + salt.byteLength) as ArrayBuffer,
      iterations: iter,
      hash: "SHA-256",
    },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );
}

async function deriveAuthVerifier(passphrase: string, authSalt: Uint8Array, iter: number): Promise<string> {
  const subtle = getSubtle();
  const baseKey = await importPassphraseKey(passphrase);
  const bits = await subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: authSalt.buffer.slice(authSalt.byteOffset, authSalt.byteOffset + authSalt.byteLength) as ArrayBuffer,
      iterations: iter,
      hash: "SHA-256",
    },
    baseKey,
    256
  );
  return toBase64(new Uint8Array(bits));
}

export function isEncryptedEnvelope(content: string): boolean {
  return typeof content === "string" && content.startsWith(E2EE_PREFIX);
}

export function extractAuthSaltFromEnvelope(content: string): { authSalt: string; iter: number } | null {
  if (!isEncryptedEnvelope(content)) return null;
  try {
    const parsed = JSON.parse(content.slice(E2EE_PREFIX.length)) as EncryptedEnvelope;
    if (parsed.v !== 1 || !parsed.authSalt || !parsed.iter) return null;
    return { authSalt: parsed.authSalt, iter: parsed.iter };
  } catch {
    return null;
  }
}

/**
 * Encrypts plaintext in browser memory using PBKDF2-SHA256 + AES-256-GCM.
 * Returns the ciphertext envelope and a separate verifier hash so neither
 * plaintext code nor the plaintext passphrase is ever transmitted.
 */
export async function encryptClientSide(
  plaintext: string,
  passphrase: string
): Promise<{ encryptedContent: string; authVerifier: string }> {
  const subtle = getSubtle();
  const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const authSalt = globalThis.crypto.getRandomValues(new Uint8Array(16));
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));

  const [aesKey, authVerifier] = await Promise.all([
    deriveAesKey(passphrase, salt, PBKDF2_ITERATIONS),
    deriveAuthVerifier(passphrase, authSalt, PBKDF2_ITERATIONS),
  ]);

  const encoded = new TextEncoder().encode(plaintext);
  const cipherBuffer = await subtle.encrypt(
    {
      name: "AES-GCM",
      iv: iv.buffer.slice(iv.byteOffset, iv.byteOffset + iv.byteLength) as ArrayBuffer,
    },
    aesKey,
    encoded
  );

  // Best-effort zeroing of encoded plaintext buffer
  globalThis.crypto.getRandomValues(encoded);
  encoded.fill(0);

  const envelope: EncryptedEnvelope = {
    v: 1,
    alg: "AES-256-GCM",
    kdf: "PBKDF2-SHA256",
    iter: PBKDF2_ITERATIONS,
    salt: toBase64(salt),
    authSalt: toBase64(authSalt),
    iv: toBase64(iv),
    ct: toBase64(new Uint8Array(cipherBuffer)),
  };

  return {
    encryptedContent: `${E2EE_PREFIX}${JSON.stringify(envelope)}`,
    authVerifier,
  };
}

export async function computeVerifierForEnvelope(
  encryptedContent: string,
  passphrase: string
): Promise<string | null> {
  const meta = extractAuthSaltFromEnvelope(encryptedContent);
  if (!meta) return null;
  return deriveAuthVerifier(passphrase, fromBase64(meta.authSalt), meta.iter);
}

export async function decryptClientSide(
  encryptedContent: string,
  passphrase: string
): Promise<string> {
  if (!isEncryptedEnvelope(encryptedContent)) {
    return encryptedContent;
  }

  const subtle = getSubtle();
  const envelope = JSON.parse(
    encryptedContent.slice(E2EE_PREFIX.length)
  ) as EncryptedEnvelope;

  const salt = fromBase64(envelope.salt);
  const iv = fromBase64(envelope.iv);
  const ct = fromBase64(envelope.ct);
  const aesKey = await deriveAesKey(passphrase, salt, envelope.iter || PBKDF2_ITERATIONS);

  const plainBuffer = await subtle.decrypt(
    {
      name: "AES-GCM",
      iv: iv.buffer.slice(iv.byteOffset, iv.byteOffset + iv.byteLength) as ArrayBuffer,
    },
    aesKey,
    ct.buffer.slice(ct.byteOffset, ct.byteOffset + ct.byteLength) as ArrayBuffer
  );

  return new TextDecoder().decode(plainBuffer);
}
