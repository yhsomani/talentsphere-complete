import assert from "node:assert/strict";
import { chmodSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";

const repo = "yhsomani/talentsphere-complete";
const pr = "321";
const head = "a".repeat(40);
const base = "b".repeat(40);
const runId = "456";
const laterRunId = "789";
const workflowId = "123";
const artifactName = "claude-fallback-review-" + pr + "-" + head + "-" + base;
const verifier = fileURLToPath(new URL("../verify-claude-fallback-artifact.sh", import.meta.url));

function runVerifier({
  event = "issue_comment",
  returnedWorkflowId = workflowId,
  path = ".github/workflows/claude-fallback-review.yml",
  headBranch = "main",
  conclusion = "success",
  artifactHead = head,
  artifactBase = base,
  artifactOutcome = "NO ISSUES FOUND",
  laterOutcome
} = {}) {
  const root = mkdtempSync(join(tmpdir(), "claude-artifact-test-"));
  try {
    const bin = join(root, "bin");
    mkdirSync(bin);
    const runJson = join(root, "run.json");
    const artifactJson = join(root, "artifact.json");
    writeFileSync(runJson, JSON.stringify({
      workflow_id: Number(returnedWorkflowId),
      event,
      head_branch: headBranch,
      path,
      conclusion
    }));
    const result = (outcome, id) => JSON.stringify({
      schema: "claude-fallback-review-result:v1",
      repo,
      pr: Number(pr),
      head: artifactHead,
      base: artifactBase,
      outcome,
      run_id: id
    });
    writeFileSync(artifactJson, result(artifactOutcome, runId));
    if (laterOutcome) writeFileSync(`${artifactJson}.${laterRunId}`, result(laterOutcome, laterRunId));

    const fakeGh = join(bin, "gh");
    writeFileSync(fakeGh, String.raw`#!/usr/bin/env bash
set -euo pipefail
joined="$*"
if [ "$1" = "api" ]; then
  if [[ "$joined" == *"actions/workflows/claude-fallback-review.yml"* ]]; then
    printf '%s\n' "$WORKFLOW_ID"
  elif [[ "$joined" == *"actions/artifacts?name="* ]]; then
    printf '%s\n' "$ARTIFACT_ROW"
  elif [[ "$joined" == *"actions/runs/"* ]]; then
    cat "$RUN_JSON"
  elif [[ "$joined" == *"repos/$REPO"* ]]; then
    printf '%s\n' "$DEFAULT_BRANCH"
  else
    echo "Unexpected gh api request: $joined" >&2
    exit 3
  fi
elif [ "$1" = "run" ] && [ "$2" = "download" ]; then
  destination=""
  source="$ARTIFACT_JSON"
  if [ -f "$ARTIFACT_JSON.$3" ]; then source="$ARTIFACT_JSON.$3"; fi
  while [ "$#" -gt 0 ]; do
    if [ "$1" = "--dir" ]; then
      destination="$2"
      shift 2
    else
      shift
    fi
  done
  mkdir -p "$destination"
  cp "$source" "$destination/claude-fallback-result.json"
else
  echo "Unexpected gh command: $joined" >&2
  exit 4
fi
`);
    chmodSync(fakeGh, 0o755);

    const artifactRow = (id) => JSON.stringify({
      id: Number(id),
      name: artifactName,
      expired: false,
      workflow_run: { id: Number(id) }
    });
    return execFileSync("bash", [verifier, repo, pr, head, base], {
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: bin + ":" + process.env.PATH,
        REPO: repo,
        WORKFLOW_ID: workflowId,
        DEFAULT_BRANCH: "main",
        ARTIFACT_ROW: [runId, ...(laterOutcome ? [laterRunId] : [])].map(artifactRow).join("\n"),
        RUN_JSON: runJson,
        ARTIFACT_JSON: artifactJson
      }
    }).trim();
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

test("accepts a successful trusted issue_comment fallback artifact", () => {
  assert.equal(runVerifier(), "NO ISSUES FOUND");
});

test("accepts a successful trusted workflow_run fallback artifact", () => {
  assert.equal(runVerifier({ event: "workflow_run", headBranch: "feature/pr-321" }), "NO ISSUES FOUND");
});

test("returns the exact changes-requested outcome", () => {
  assert.equal(runVerifier({ artifactOutcome: "CHANGES REQUESTED" }), "CHANGES REQUESTED");
});

test("reports an incomplete review instead of treating it as clean", () => {
  assert.equal(runVerifier({ artifactOutcome: "INCOMPLETE REVIEW" }), "INCOMPLETE REVIEW");
});

test("prefers a later complete review of the same head over an incomplete one", () => {
  for (const laterOutcome of ["NO ISSUES FOUND", "CHANGES REQUESTED"]) {
    assert.equal(runVerifier({ artifactOutcome: "INCOMPLETE REVIEW", laterOutcome }), laterOutcome);
  }
});

test("rejects an unknown outcome", () => {
  assert.throws(() => runVerifier({ artifactOutcome: "LOOKS GOOD" }));
});

test("rejects an artifact whose head or base does not match", () => {
  assert.throws(() => runVerifier({ artifactHead: "c".repeat(40) }));
  assert.throws(() => runVerifier({ artifactBase: "d".repeat(40) }));
});

test("rejects artifacts from another workflow, workflow path or failed run", () => {
  assert.throws(() => runVerifier({ returnedWorkflowId: "999" }));
  assert.throws(() => runVerifier({ path: ".github/workflows/ci.yml" }));
  assert.throws(() => runVerifier({ conclusion: "failure" }));
});

test("rejects issue_comment runs not executed from the default branch", () => {
  assert.throws(() => runVerifier({ headBranch: "attacker-branch" }));
});
