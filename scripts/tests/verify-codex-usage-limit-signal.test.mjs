import assert from "node:assert/strict";
import test from "node:test";
import { isExactCodexUsageLimitSignal } from "../verify-codex-usage-limit-signal.mjs";

const head = "a".repeat(40);
const base = "b".repeat(40);
const signal = (reviewedHead = head, reviewedBase = base) =>
  `You have reached your Codex usage limits for code reviews.\nReviewed head: ${reviewedHead}\nReviewed base: ${reviewedBase}`;

const verify = (body, expectedHeadSha = head, expectedBaseSha = base) =>
  isExactCodexUsageLimitSignal({ body, expectedHeadSha, expectedBaseSha });

test("accepts a usage-limit signal explicitly bound to the exact head and base", () => {
  assert.equal(verify(signal()), true);
});

test("accepts uppercase hexadecimal SHA values after normalization", () => {
  assert.equal(verify(signal(head.toUpperCase(), base.toUpperCase())), true);
});

test("rejects a stale head or base", () => {
  assert.equal(verify(signal("c".repeat(40), base)), false);
  assert.equal(verify(signal(head, "d".repeat(40))), false);
});

test("rejects the observed SHA-less usage-limit notice", () => {
  assert.equal(
    verify(
      "You have reached your Codex usage limits for code reviews. You can see your limits in the usage dashboard."
    ),
    false
  );
  assert.equal(verify(`You have reached your Codex usage limits.\nReviewed head: ${head}`), false);
});

test("rejects malformed SHA values", () => {
  assert.equal(verify(signal("a".repeat(39), base)), false);
  assert.equal(verify(signal(head, "b".repeat(41))), false);
  assert.equal(verify(signal(), "not-a-sha", base), false);
});

test("rejects duplicate or conflicting revision lines", () => {
  assert.equal(verify(`${signal()}\nReviewed head: ${"c".repeat(40)}`), false);
  assert.equal(verify(`${signal()}\nReviewed base: ${"d".repeat(40)}`), false);
});

test("rejects comments that do not report a Codex usage limit", () => {
  assert.equal(verify(`Reviewed head: ${head}\nReviewed base: ${base}`), false);
});
