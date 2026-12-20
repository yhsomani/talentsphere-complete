import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { isExactCodexUsageLimitSignal } from "../verify-codex-usage-limit-signal.mjs";

const head = "a".repeat(40);
const base = "b".repeat(40);
const claudeFallbackWorkflow = readFileSync(
  new URL("../../.github/workflows/claude-fallback-review.yml", import.meta.url),
  "utf8",
);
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

test("Claude fallback is restricted to explicit Codex connector usage-limit comments", () => {
  assert.ok(
    claudeFallbackWorkflow.includes(
      "github.event.comment.user.login == 'chatgpt-codex-connector[bot]'",
    ),
  );
  assert.ok(
    claudeFallbackWorkflow.includes(
      "contains(github.event.comment.body, 'usage limits')",
    ),
  );
  assert.ok(
    claudeFallbackWorkflow.includes(
      'CODEX_USAGE_LIMIT_BODY="$signal_body" EXPECTED_HEAD_SHA="$sha" EXPECTED_BASE_SHA="$base_sha" node trusted/scripts/verify-codex-usage-limit-signal.mjs',
    ),
  );
});

test("Claude fallback binds the Codex signal, request marker and checkout to one head/base pair", () => {
  const checks = [
    claudeFallbackWorkflow.indexOf("node trusted/scripts/verify-codex-usage-limit-signal.mjs"),
    claudeFallbackWorkflow.indexOf('request_marker="<!-- codex-review-request:'),
    claudeFallbackWorkflow.indexOf(
      'if [ "$current_head" != "$sha" ] || [ "$current_base" != "$base_sha" ]; then',
    ),
    claudeFallbackWorkflow.indexOf('echo "run=true" >> "$GITHUB_OUTPUT"'),
    claudeFallbackWorkflow.indexOf("ref: ${{ steps.pr.outputs.sha }}"),
  ];

  assert.ok(checks.every((index) => index >= 0), "all exact-revision checks must exist");
  assert.deepEqual(checks, [...checks].sort((left, right) => left - right));
  assert.ok(claudeFallbackWorkflow.includes("WORKFLOW_HEAD_SHA"));
  assert.ok(claudeFallbackWorkflow.includes("WORKFLOW_BASE_SHA"));
});

test("Claude fallback prompt treats a clean fallback as sufficient only for the exact revision", () => {
  assert.ok(
    claudeFallbackWorkflow.includes("this fallback satisfies the gate only"),
    "the prompt must state the exact-head/base usage-limit exception",
  );
  assert.doesNotMatch(
    claudeFallbackWorkflow,
    /Codex still needs to review this head/i,
    "the fallback prompt must not contradict the documented exception",
  );
});
