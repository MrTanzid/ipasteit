import test from "node:test";
import assert from "node:assert/strict";
import {
  generateSecureSlug,
  generateManagementToken,
  sha256,
  verifyTokenHash,
  calculateExpirationDate,
} from "../src/data/crypto";
import {
  createPaste,
  getPasteBySlug,
  unlockPaste,
  updatePaste,
  deletePaste,
} from "../src/data/pastes";
import {
  encryptClientSide,
  computeVerifierForEnvelope,
  decryptClientSide,
  isEncryptedEnvelope,
} from "../src/lib/client-crypto";
import { sanitizeSecrets } from "../src/lib/sanitize-secrets";

test("1. Cryptographic Slug Entropy", () => {
  const slug = generateSecureSlug(10);
  assert.equal(slug.length, 10);
  assert.match(slug, /^[a-zA-Z0-9]+$/);

  const slug2 = generateSecureSlug(10);
  assert.notEqual(slug, slug2);
});

test("2. Anonymous Management Token Generation & Hashing", () => {
  const token = generateManagementToken();
  assert.match(token, /^pb_mgmt_[0-9a-f]{48}$/);

  const hash = sha256(token);
  assert.equal(verifyTokenHash(token, hash), true);
  assert.equal(verifyTokenHash("pb_mgmt_fake", hash), false);
});

test("3. Expiration Calculation", () => {
  const exp10m = calculateExpirationDate("10m");
  assert.ok(exp10m);
  const diffSec = (new Date(exp10m).getTime() - Date.now()) / 1000;
  assert.ok(diffSec > 550 && diffSec <= 600);

  const expNever = calculateExpirationDate("never");
  assert.equal(expNever, null);
});

test("4. Anonymous Paste Creation & Fetching", async () => {
  const result = await createPaste({
    title: "unit_test.ts",
    content: "console.log('Unit test execution');",
    syntax: "typescript",
    visibility: "public",
    expiration: "1d",
  });

  assert.ok(result.slug);
  assert.ok(result.managementToken);
  assert.equal(result.burnAfterReading, false);
  assert.equal(result.isProtected, false);

  const fetched = await getPasteBySlug(result.slug);
  assert.ok(fetched.paste);
  assert.equal(fetched.paste.title, "unit_test.ts");
  assert.equal(fetched.paste.view_count, 1);
});

test("5. Password Protected Paste & Unlock", async () => {
  const result = await createPaste({
    title: "secret.env",
    content: "DATABASE_URL=postgres://...",
    syntax: "plaintext",
    visibility: "unlisted",
    expiration: "1h",
    password: "supersecretpassphrase123",
  });

  assert.equal(result.isProtected, true);

  // Fetching without unlock should redact content
  const fetched = await getPasteBySlug(result.slug);
  assert.equal(fetched.isProtected, true);
  assert.equal(fetched.paste?.content, "");

  // Wrong password attempt
  const badUnlock = await unlockPaste(result.slug, "wrongpassword");
  assert.equal(badUnlock, null);

  // Correct password attempt
  const goodUnlock = await unlockPaste(result.slug, "supersecretpassphrase123");
  assert.ok(goodUnlock);
  assert.equal(goodUnlock.content, "DATABASE_URL=postgres://...");
});

test("6. Atomic Burn-After-Reading", async () => {
  const result = await createPaste({
    title: "burn_me.txt",
    content: "One-time confidential memo",
    syntax: "plaintext",
    visibility: "unlisted",
    expiration: "1h",
    burnAfterReading: true,
  });

  // First read succeeds and consumes
  const firstRead = await getPasteBySlug(result.slug);
  assert.ok(firstRead.paste);
  assert.equal(firstRead.paste.content, "One-time confidential memo");

  // Second read reports burned
  const secondRead = await getPasteBySlug(result.slug);
  assert.equal(secondRead.isBurned, true);
});

test("7. Anonymous Deletion with Management Token", async () => {
  const result = await createPaste({
    title: "to_delete.txt",
    content: "Content to delete",
    syntax: "plaintext",
    visibility: "unlisted",
    expiration: "1d",
  });

  assert.ok(result.managementToken);

  // Deletion with invalid token fails
  const badDelete = await deletePaste(result.slug, "pb_mgmt_badtoken");
  assert.equal(badDelete, false);

  // Deletion with correct token succeeds
  const goodDelete = await deletePaste(result.slug, result.managementToken);
  assert.equal(goodDelete, true);

  // Now paste should be notFound
  const postDelete = await getPasteBySlug(result.slug);
  assert.equal(postDelete.notFound, true);
});

test("8. Peeking does not consume Burn-After-Reading paste", async () => {
  const result = await createPaste({
    title: "burn_peek.txt",
    content: "Confidential burn test",
    syntax: "plaintext",
    visibility: "unlisted",
    expiration: "1h",
    burnAfterReading: true,
  });

  // Peek read should NOT consume the paste
  const peeked = await getPasteBySlug(result.slug, { peek: true });
  assert.ok(peeked.paste);
  assert.equal(peeked.isBurned, undefined);

  // Actual read succeeds
  const actualRead = await getPasteBySlug(result.slug);
  assert.ok(actualRead.paste);
  assert.equal(actualRead.paste.content, "Confidential burn test");

  // Subsequent read is burned
  const burned = await getPasteBySlug(result.slug);
  assert.equal(burned.isBurned, true);
});

test("9. Client-side AES-256-GCM Zero-Knowledge Encryption & Decryption", async () => {
  const secretText = "DB_PASS=super_secret_9911\nconsole.log('hi');";
  const passphrase = "correct-horse-battery-staple";

  const { encryptedContent, authVerifier } = await encryptClientSide(secretText, passphrase);
  assert.equal(isEncryptedEnvelope(encryptedContent), true);
  assert.equal(encryptedContent.includes("super_secret_9911"), false);

  const created = await createPaste({
    title: "e2ee.env",
    content: encryptedContent,
    syntax: "plaintext",
    visibility: "unlisted",
    expiration: "1h",
    password: authVerifier,
    isClientEncrypted: true,
  });

  assert.equal(created.isProtected, true);

  const wrongVerifier = await computeVerifierForEnvelope(encryptedContent, "wrong-pass");
  assert.ok(wrongVerifier);
  const failedUnlock = await unlockPaste(created.slug, wrongVerifier);
  assert.equal(failedUnlock, null);

  const rightVerifier = await computeVerifierForEnvelope(encryptedContent, passphrase);
  assert.ok(rightVerifier);
  const unlocked = await unlockPaste(created.slug, rightVerifier);
  assert.ok(unlocked);

  const decrypted = await decryptClientSide(unlocked.content, passphrase);
  assert.equal(decrypted, secretText);
});

test("10. Anonymous Paste Editing via Management Token", async () => {
  const created = await createPaste({
    title: "draft.ts",
    content: "const v = 1;",
    syntax: "typescript",
    visibility: "unlisted",
    expiration: "1d",
  });

  const denied = await updatePaste(created.slug, { content: "const v = 2;" }, "pb_mgmt_invalid");
  assert.equal(denied, null);

  const updated = await updatePaste(
    created.slug,
    { title: "final.ts", content: "const v = 2;" },
    created.managementToken
  );
  assert.ok(updated);
  assert.equal(updated.title, "final.ts");
  assert.equal(updated.content, "const v = 2;");
});

test("11. Secret Sanitizer Redacts Credentials", () => {
  const raw = [
    "DATABASE_URL=postgres://admin:mySecretPass99@db.example.com:5432/app",
    "AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE",
    "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0In0.sig1234567890",
  ].join("\n");

  const res = sanitizeSecrets(raw);
  assert.equal(res.redactedCount >= 3, true);
  assert.equal(res.sanitized.includes("mySecretPass99"), false);
  assert.equal(res.sanitized.includes("AKIAIOSFODNN7EXAMPLE"), false);
});


