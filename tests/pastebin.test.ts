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
  deletePaste,
} from "../src/data/pastes";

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

