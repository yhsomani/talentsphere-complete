import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { codexLimitIsRecent, verifyCodexUsageLimitSignal } from "../verify-codex-usage-limit-signal.mjs";

const head = "a".repeat(40);
const base = "b".repeat(40);
const other = "c".repeat(40);
const CODEX = "chatgpt-codex-connector[bot]";
const ACTIONS = "github-actions[bot]";
const script = fileURLToPath(new URL("../verify-codex-usage-limit-signal.mjs", import.meta.url));
const claudeFallbackWorkflow = readFileSync(
  new URL("../../.github/workflows/claude-fallback-review.yml", import.meta.url),
  "utf8",
);

const at = (second) => `2026-12-22T08:43:${String(second).padStart(2, "0")}Z`;
const comment = (id, login, body, second, updated = second) => ({
  id,
  user: { login },
  body,
  created_at: at(second),
  updated_at: at(updated),
});
const stateBody = (sha = head, status = "failed") =>
  `<!-- codex-pull-request-review-summary -->\n<!-- codex-review-state:v1 ${JSON.stringify({
    code_review: { commit_sha: sha, has_any_findings: true, has_unresolved_findings: true, status },
    security_review: { commit_sha: null, status: null },
  })} -->\n\nSummary`;
const limitText =
  "You have reached your Codex usage limits for code reviews. You can see your limits in the [Codex usage dashboard](https://chatgpt.com/codex/cloud/settings/usage).";
const state = (id = 1, second = 54, body = stateBody(), updated = second) =>
  comment(id, CODEX, body, second, updated);
const limit = (id = 2, second = 55, body = limitText) => comment(id, CODEX, body, second);
const request = (id = 3, second = 59, headSha = head, baseSha = base) =>
  comment(id, ACTIONS, `@codex review <!-- codex-review-request:${headSha}:${baseSha} -->`, second);

// Two days later, so that only the exact-revision rule can accept a signal.
const LATER = Date.parse(at(0)) + 48 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const verify = (comments, options = {}) =>
  verifyCodexUsageLimitSignal({
    now: LATER,
    comments,
    expectedHeadSha: head,
    expectedBaseSha: base,
    ...options,
  });
const accepts = (comments, options) => {
  const result = verify(comments, options);
  assert.equal(result.ok, true, result.reason);
};
const blocks = (comments, pattern, options) => {
  const result = verify(comments, options);
  assert.equal(result.ok, false, "the signal must be blocked");
  assert.match(result.reason, pattern);
};

test("accepts the observed order: failed state, limit notice, then request marker", () => {
  accepts([state(), limit(), request()]);
});

test("accepts a request marker posted before the limit notice", () => {
  accepts([state(1, 26), request(2, 27), limit(3, 29)]);
});

test("accepts the triggering comment when its id is supplied", () => {
  accepts([state(), limit(), request()], { signalId: "2" });
});

test("rejects a SHA-less notice that has no Codex review state", () => {
  blocks([limit(), request()], /no Codex review state/);
});

test("rejects a stale head or base", () => {
  blocks([state(1, 54, stateBody(other)), limit(), request()], /different head/);
  blocks([state(), limit(), request()], /request marker/, { expectedBaseSha: other });
  blocks([state(), limit(), request(3, 59, other)], /request marker/);
});

test("uses only the newest Codex state", () => {
  blocks([state(), limit(), state(4, 56, stateBody(other)), request()], /different head/);
  blocks([state(), limit(), state(4, 56, stateBody(head, "completed")), request()], /not failed/);
});

test("rejects a limit notice older than the state for this head", () => {
  blocks([limit(1, 10), state(2, 54), request()], /older than/);
  blocks([state(1, 5, stateBody(), 54), limit(2, 10), request()], /older than/);
});

test("accepts the newer notice after Codex edits its state in place", () => {
  const comments = [state(1, 5, stateBody(), 41), limit(2, 10), limit(3, 43), request()];
  accepts(comments);
  blocks(comments, /older than/, { signalId: 2 });
});

test("rejects a review that has not failed", () => {
  for (const status of ["completed", "in_progress", null]) {
    blocks([state(1, 54, stateBody(head, status)), limit(), request()], /not failed/);
  }
});

test("rejects malformed or ambiguous state", () => {
  blocks(
    [state(1, 54, "<!-- codex-review-state:v1 {broken} -->"), limit(), request()],
    /not readable/,
  );
  blocks([state(1, 54, stateBody() + stateBody(other)), limit(), request()], /not readable/);
  blocks([state(1, 54, stateBody("a".repeat(39))), limit(), request()], /different head/);
  blocks([{ ...state(), updated_at: "soon" }, limit(), request()], /not readable/);
  blocks([state(), { ...limit(), created_at: undefined }, request()], /older than/);
});

test("rejects malformed SHA values", () => {
  blocks([state(), limit(), request()], /40-character/, { expectedHeadSha: "not-a-sha" });
  blocks([state(), limit(), request()], /40-character/, { expectedBaseSha: undefined });
});

test("trusts only the Codex and GitHub Actions accounts", () => {
  blocks([{ ...state(), user: { login: "someone" } }, limit(), request()], /no Codex review state/);
  blocks([state(), { ...limit(), user: { login: "someone" } }, request()], /no Codex usage-limit/);
  blocks([state(), limit(), { ...request(), user: { login: "someone" } }], /request marker/);
});

test("rejects silence and a trigger comment that is not a limit notice", () => {
  blocks([state(), request()], /no Codex usage-limit/);
  blocks([state(), limit(), request()], /no Codex usage-limit/, { signalId: 3 });
  blocks([state(), limit(), request()], /no Codex usage-limit/, { signalId: "x" });
  blocks([], /request marker|no Codex/);
  blocks(null, /comments/);
});

test("a notice that names revisions must name exactly this head and base", () => {
  const named = (h, b) => `${limitText}\nReviewed head: ${h}\nReviewed base: ${b}`;
  accepts([limit(2, 55, named(head, base)), request()]);
  accepts([limit(2, 55, named(head.toUpperCase(), base)), request()]);
  // A matching state must not rescue a notice that names something else.
  blocks([state(), limit(2, 55, named(other, base)), request()], /names a different/);
  blocks([state(), limit(2, 55, `${limitText}\nReviewed head: ${head}`), request()], /names a/);
});

test("rejects duplicate or conflicting revision lines", () => {
  const body = `${limitText}\nReviewed head: ${head}\nReviewed base: ${base}\nReviewed head: ${other}`;
  blocks([state(), limit(2, 55, body), request()], /names a different/);
});

const earlier = [state(1, 54, stateBody(other)), limit(2, 55)];
const noticeTime = Date.parse(at(55));

test("a limit on an earlier commit of the PR counts for 24 hours", () => {
  accepts([...earlier, request()], { now: noticeTime + HOUR });
  accepts([...earlier, request()], { now: noticeTime + 24 * HOUR });
  blocks([...earlier, request()], /last 24 hours/, { now: noticeTime + 24 * HOUR + 1 });
  blocks([...earlier, request()], /last 24 hours/, { now: noticeTime - HOUR });
});

test("a recent limit still needs the marker for this exact head and base", () => {
  const now = noticeTime + HOUR;
  blocks(earlier, /request marker/, { now });
  blocks([...earlier, request(3, 59, head, other)], /request marker/, { now });
});

test("a recent limit no longer counts once Codex has answered", () => {
  const now = noticeTime + HOUR;
  for (const status of ["completed", "in_progress"]) {
    for (const sha of [head, other]) {
      const comments = [...earlier, state(4, 57, stateBody(sha, status)), request()];
      blocks(comments, /not failed/, { now });
      assert.equal(codexLimitIsRecent({ comments, now }).ok, false);
    }
  }
});

test("Codex is not asked again only after a real, recent limit", () => {
  const now = noticeTime + HOUR;
  const recent = (comments, time = now) => codexLimitIsRecent({ comments, now: time }).ok;
  assert.equal(recent(earlier), true);
  assert.equal(recent([state(), limit()]), true);
  assert.equal(recent([]), false);
  assert.equal(recent(null), false);
  assert.equal(recent([limit()]), false);
  assert.equal(recent([state()]), false);
  assert.equal(recent(earlier, noticeTime + 25 * HOUR), false);
  assert.equal(recent([earlier[0], { ...limit(), user: { login: "someone" } }]), false);
  assert.equal(recent([{ ...earlier[0], user: { login: "someone" } }, limit()]), false);
  assert.equal(recent([earlier[0], { ...limit(), created_at: undefined }]), false);
  assert.equal(recent([earlier[0], limit(2, 55, `${limitText}\nReviewed head: ${other}`)]), false);
});

test("the request workflow uses the trusted check and does not retry when Codex was not asked", () => {
  const workflow = readFileSync(
    new URL("../../.github/workflows/codex-review.yml", import.meta.url),
    "utf8",
  );
  const order = [
    "ref: ${{ github.event.repository.default_branch }}",
    "CODEX_SIGNAL_CHECK=recent",
    'if [[ "$verdict" == "Accepted: "* ]]; then',
    'echo "asked=false"',
    '-f body="@codex review',
    'echo "asked=true"',
    "steps.request.outputs.asked == 'true'",
  ].map((text) => workflow.indexOf(text));
  assert.ok(order.every((index) => index >= 0));
  assert.deepEqual(order, [...order].sort((left, right) => left - right));
});

test("the command exits 0 only for an accepted signal", () => {
  const dir = mkdtempSync(join(tmpdir(), "codex-signal-"));
  try {
    const file = join(dir, "comments.json");
    const env = {
      ...process.env,
      PR_COMMENTS_FILE: file,
      EXPECTED_HEAD_SHA: head,
      EXPECTED_BASE_SHA: base,
      CODEX_SIGNAL_ID: "",
    };
    writeFileSync(file, JSON.stringify([state(), limit(), request()]));
    assert.match(execFileSync(process.execPath, [script], { env, encoding: "utf8" }), /^Accepted: /);
    // A symlinked path must still run the check, not exit 0 without a verdict.
    const link = join(dir, "linked.mjs");
    symlinkSync(script, link);
    assert.match(execFileSync(process.execPath, [link], { env, encoding: "utf8" }), /^Accepted: /);

    writeFileSync(file, JSON.stringify([limit(), request()]));
    const blocked = spawnSync(process.execPath, [script], { env, encoding: "utf8" });
    assert.equal(blocked.status, 1);
    assert.match(blocked.stdout, /no Codex review state/);

    writeFileSync(file, "not json");
    assert.equal(spawnSync(process.execPath, [script], { env }).status, 1);
    rmSync(file);
    assert.equal(spawnSync(process.execPath, [script], { env }).status, 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("Claude fallback is restricted to explicit Codex connector usage-limit comments", () => {
  assert.ok(
    claudeFallbackWorkflow.includes(
      "github.event.comment.user.login == 'chatgpt-codex-connector[bot]'",
    ),
  );
  assert.ok(
    claudeFallbackWorkflow.includes("contains(github.event.comment.body, 'usage limits')"),
  );
});

test("Claude fallback verifies the signal, then the revision, before it authorizes a review", () => {
  const checks = [
    claudeFallbackWorkflow.indexOf("node trusted/scripts/verify-codex-usage-limit-signal.mjs"),
    // An empty verdict is not approval, even when the command exits 0.
    claudeFallbackWorkflow.indexOf('if [[ "$verdict" != "Accepted: "* ]]; then'),
    claudeFallbackWorkflow.indexOf(
      'if [ "$current_head" != "$sha" ] || [ "$current_base" != "$base_sha" ]; then',
    ),
    claudeFallbackWorkflow.indexOf('echo "run=true" >> "$GITHUB_OUTPUT"'),
    claudeFallbackWorkflow.indexOf("ref: ${{ steps.pr.outputs.sha }}"),
  ];

  assert.ok(checks.every((index) => index >= 0), "all exact-revision checks must exist");
  assert.deepEqual(checks, [...checks].sort((left, right) => left - right));
  assert.equal(claudeFallbackWorkflow.split('echo "run=true"').length - 1, 1);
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
