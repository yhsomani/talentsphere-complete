import { execFileSync } from "node:child_process";
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const failures = [];
const canonical = ".agents/skills";
const mirror = ".claude/skills";

function fail(message) {
  failures.push(message);
}

function walk(root) {
  if (!existsSync(root)) {
    fail(`Required directory is missing: ${root}`);
    return [];
  }
  const files = [];
  for (const entry of readdirSync(root)) {
    const full = join(root, entry);
    if (statSync(full).isDirectory()) files.push(...walk(full));
    else files.push(full);
  }
  return files;
}

for (const source of walk(canonical)) {
  const rel = relative(canonical, source);
  const target = join(mirror, rel);
  try {
    if (!readFileSync(source).equals(readFileSync(target))) {
      fail(`Skill mirror differs: ${rel}`);
    }
  } catch {
    fail(`Missing Claude skill mirror: ${rel}`);
  }
}
for (const target of walk(mirror)) {
  const rel = relative(mirror, target);
  try {
    readFileSync(join(canonical, rel));
  } catch {
    fail(`Claude-only skill file has no canonical source: ${rel}`);
  }
}

const trackedPaths = execFileSync("git", ["ls-files", "-z"], {
  encoding: "utf8",
}).split("\0").filter(Boolean);
const trackedSet = new Set(trackedPaths);
const trackedRuntime = trackedPaths.filter((path) =>
  path.split(/[\\/]/).includes(".omc"),
);
if (trackedRuntime.length) {
  fail(`Machine-local .omc runtime state is tracked by Git: ${trackedRuntime.join(", ")}`);
}
const trackedCaptures = trackedPaths.filter((path) => /^(?:\.playwright-cli|\.playwright-mcp|\.audit)\//.test(path));
if (trackedCaptures.length) {
  fail(`Generated browser/audit captures must not be tracked: ${trackedCaptures.join(", ")}`);
}

const requiredFiles = [
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  ".gemini/settings.json",
  ".github/copilot-instructions.md",
  ".cursor/rules/repository.mdc",
  ".claude/settings.json",
  ".github/CODEOWNERS",
  ".github/pull_request_template.md",
  "apps/api/CLAUDE.md",
  "apps/web/CLAUDE.md",
  "apps/worker/CLAUDE.md",
  "packages/contracts/CLAUDE.md",
  "packages/domain/CLAUDE.md",
  "tests/CLAUDE.md",
  "supabase/migrations/CLAUDE.md",
  "scripts/verify-claude-fallback-artifact.sh",
  "scripts/tests/verify-claude-fallback-artifact.test.mjs",
  "scripts/claude-fallback-outcome.mjs",
  "scripts/tests/claude-fallback-outcome.test.mjs",
  "scripts/verify-gateway-fallback-artifact.sh",
  "scripts/tests/verify-gateway-fallback-artifact.test.mjs",
  ".github/workflows/agent-governance.yml",
  ".github/workflows/agent-review-gate.yml",
  ".github/workflows/codex-review.yml",
  "scripts/validate-agent-governance.mjs",
  "skills-lock.json",
  "docs/engineering/CODE_REVIEW_SPEC.md",
  ".agents/skills/autonomous-engineering/SKILL.md",
  ".claude/skills/autonomous-engineering/SKILL.md",
];
for (const path of requiredFiles) {
  if (!trackedSet.has(path)) fail(`Required governance file is not tracked: ${path}`);
}

const agentFiles = trackedPaths.filter((path) => path === "AGENTS.md" || path.endsWith("/AGENTS.md"));
if (!agentFiles.includes("AGENTS.md")) fail("Root AGENTS.md is missing from the tracked instruction inventory.");
for (const path of agentFiles) {
  if (!trackedSet.has(path)) fail(`Instruction file is not tracked: ${path}`);
}
const localClaudeFiles = agentFiles.map((path) => path === "AGENTS.md" ? "CLAUDE.md" : join(dirname(path), "CLAUDE.md"));
for (let i = 0; i < agentFiles.length; i++) {
  const path = agentFiles[i];
  const claudePath = localClaudeFiles[i];
  if (!trackedSet.has(claudePath)) {
    fail(`Claude Code scoped adapter is missing beside ${path}: ${claudePath}`);
  } else if (!readFileSync(claudePath, "utf8").includes("@AGENTS.md")) {
    fail(`Claude Code scoped adapter must import its sibling AGENTS.md: ${claudePath}`);
  }
}
const rootPolicyLink = (path) => relative(dirname(path), "AGENTS.md").replaceAll("\\", "/");
const rootLinkedMarkdown = [
  ...agentFiles.filter((path) => path !== "AGENTS.md"),
  ...localClaudeFiles,
  "GEMINI.md",
  "docs/governance/GOVERNANCE.md",
  ".github/copilot-instructions.md",
  ".cursor/rules/repository.mdc",
  ...trackedPaths.filter((path) =>
    (path.startsWith(".claude/agents/") || path.startsWith(".claude/commands/") ||
     path.startsWith(".agents/skills/") || path.startsWith(".claude/skills/")) &&
    path.endsWith(".md"),
  ),
];
for (const path of [...new Set(rootLinkedMarkdown)]) {
  const content = readFileSync(path, "utf8");
  const target = rootPolicyLink(path);
  if (!content.includes("](" + target + ")")) {
    fail("Agent instruction/adapter must link to controlling root AGENTS.md: " + path + " -> " + target);
  }
}
for (const path of agentFiles.filter((path) => path !== "AGENTS.md")) {
  const content = readFileSync(path, "utf8");
  if (!content.includes("adds only") || !content.includes("repository-root")) {
    fail("Nested AGENTS.md must remain additive and subordinate to root policy: " + path);
  }
}
const subagentFiles = trackedPaths.filter((path) => path.startsWith(".claude/agents/") && path.endsWith(".md")).sort();
const expectedSubagents = [".claude/agents/qa-reviewer.md", ".claude/agents/security-reviewer.md"];
if (JSON.stringify(subagentFiles) !== JSON.stringify(expectedSubagents)) {
  fail(`Only the read-only QA and security reviewers should remain; found: ${subagentFiles.join(", ")}`);
}
for (const path of subagentFiles) {
  const content = readFileSync(path, "utf8");
  if (!content.includes("tools: Read, Grep, Glob") || !content.includes("May not:")) {
    fail(`Subagent must have a read-only tool allowlist and explicit limits: ${path}`);
  }
}

function checkLocalMarkdownLinks(path) {
  const content = readFileSync(path, "utf8");
  const pattern = /\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  for (const match of content.matchAll(pattern)) {
    const target = match[1];
    if (/^(?:https?:|mailto:|#|data:)/i.test(target)) continue;
    const localPath = target.split(/[?#]/, 1)[0];
    if (!localPath) continue;
    let decoded;
    try {
      decoded = decodeURIComponent(localPath);
    } catch {
      fail(`Invalid URL encoding in local Markdown link: ${path} -> ${target}`);
      continue;
    }
    if (!existsSync(resolve(dirname(path), decoded))) {
      fail(`Broken local Markdown link: ${path} -> ${target}`);
    }
  }
}
const linkCheckFiles = [
  ...agentFiles,
  ...localClaudeFiles,
  "CLAUDE.md",
  "GEMINI.md",
  ".github/copilot-instructions.md",
  ".cursor/rules/repository.mdc",
  "docs/INDEX.md",
  "docs/engineering/CODE_REVIEW_SPEC.md",
];
for (const path of linkCheckFiles) {
  if (existsSync(path)) checkLocalMarkdownLinks(path);
}

const agents = readFileSync("AGENTS.md", "utf8");
if (Buffer.byteLength(agents, "utf8") > 8192) {
  fail(`AGENTS.md exceeds the 8 KB shared-policy budget: ${Buffer.byteLength(agents, "utf8")} bytes.`);
}
for (const command of ["pnpm install --frozen-lockfile", "pnpm typecheck", "pnpm lint", "pnpm test:unit", "pnpm test:integration", "pnpm test:security", "pnpm test:e2e", "pnpm test:pg"]) {
  if (!agents.includes(command)) fail(`AGENTS.md is missing the shared command: ${command}`);
}
if (!agents.includes("Definition of done") || !agents.includes("docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md") || !agents.includes("Use a topic branch; never push directly to main") || !agents.includes("one coherent outcome per PR") || !agents.includes("Ask one focused question") || !agents.includes("reversible assumption") || !agents.includes("generated output, caches")) {
  fail("AGENTS.md must define completion criteria and link the operational runbook.");
}
if (!agents.includes("During stabilization, no feature expansion outside owner-approved PRD §8 feature/journey IDs")) {
  fail("AGENTS.md must enforce the owner-directed stabilization freeze until feature/journey IDs are approved.");
}
if (!agents.includes("prefer existing canonical documentation") || !agents.includes("Create new documents only")) {
  fail("AGENTS.md must require reuse of existing canonical documentation before creating new files.");
}
const forbiddenDocumentationDiagrams = trackedPaths.filter((path) =>
  path.startsWith("docs/") && /\.(?:mmd|svg)$/i.test(path)
);
if (forbiddenDocumentationDiagrams.length) {
  fail("Standalone documentation diagram files are prohibited; embed Mermaid in Markdown: " + forbiddenDocumentationDiagrams.join(", "));
}
if (/Build files are read-only for AI agents/i.test(agents)) {
  fail("AGENTS.md still contains the obsolete blanket build-file prohibition.");
}
if (!/R0:/.test(agents) || !/R4:/.test(agents)) {
  fail("AGENTS.md risk classification is missing or incomplete.");
}
if (!agents.includes("CODE_REVIEW_SPEC.md") || !agents.includes("agent-review-gate.yml") || !agents.includes("workflow_run") || !agents.includes("trusted fallback artifact")) {
  fail("AGENTS.md must delegate detailed review procedure and identify the trusted workflow_run/artifact review gate.");
}
if (!agents.includes("trusted workflow must publish a matching clean result artifact") || !agents.includes("A bot comment alone is not gate evidence.")) {
  fail("AGENTS.md must require trusted fallback evidence and reject comment-only gate signals.");
}
const trustedReviewSpecText = readFileSync("docs/engineering/CODE_REVIEW_SPEC.md", "utf8");
if (!trustedReviewSpecText.includes("result artifact bound to the exact PR, head and base") || !trustedReviewSpecText.includes("A comment alone is not evidence.")) {
  fail("CODE_REVIEW_SPEC.md must require exact-head/base trusted fallback artifact evidence.");
}
if (!trustedReviewSpecText.includes("trusted default-branch workflow") || !trustedReviewSpecText.includes("workflow_run") ||
    !trustedReviewSpecText.includes("**Enforcement status observed")) {
  fail("CODE_REVIEW_SPEC.md must record the trusted fallback, the review gate and what the repository rules enforce.");
}
if (/RETICLE\.md/.test(agents)) {
  fail("AGENTS.md references the absent RETICLE.md file; use the tracked Claude command instead.");
}
if (/These rules apply to every AI agent/.test(agents)) {
  fail("AGENTS.md overclaims that every tool automatically loads it.");
}
if (agents.includes("## Review guidelines")) {
  fail("Detailed review procedure must have one canonical owner in CODE_REVIEW_SPEC.md.");
}

const claude = readFileSync("CLAUDE.md", "utf8");
if (!claude.startsWith("# Claude Code adapter") || claude.length > 1200) {
  fail("CLAUDE.md must remain a short Claude-specific adapter.");
}
if (!claude.includes("@AGENTS.md")) {
  fail("CLAUDE.md must explicitly import the canonical AGENTS.md policy.");
}

const gemini = readFileSync("GEMINI.md", "utf8");
let geminiSettings;
try {
  geminiSettings = JSON.parse(readFileSync(".gemini/settings.json", "utf8"));
} catch (error) {
  fail(`.gemini/settings.json is not valid JSON: ${error.message}`);
}
const geminiContextFiles = geminiSettings?.context?.fileName;
if (!Array.isArray(geminiContextFiles) || !geminiContextFiles.includes("AGENTS.md") || !geminiContextFiles.includes("GEMINI.md")) {
  fail("Gemini context.fileName must load both AGENTS.md and GEMINI.md so nested policy files are discovered without duplicating root context.");
}

const copilot = readFileSync(".github/copilot-instructions.md", "utf8");
if (!copilot.includes("../AGENTS.md")) {
  fail("Copilot instructions must link to the canonical AGENTS.md policy.");
}

const cursor = readFileSync(".cursor/rules/repository.mdc", "utf8");
if (!cursor.includes("alwaysApply: true") || !cursor.includes("../../AGENTS.md")) {
  fail("Cursor rule must be always-applied and delegate to the root AGENTS.md.");
}
if (/Build files are read-only|build-file protection|protected build files/i.test(cursor)) {
  fail("Cursor rule contains a stale blanket build-file restriction.");
}

let claudeSettings;
try {
  claudeSettings = JSON.parse(readFileSync(".claude/settings.json", "utf8"));
} catch (error) {
  fail(`.claude/settings.json is not valid JSON: ${error.message}`);
}
const claudeDeny = claudeSettings?.permissions?.deny ?? [];
const claudeAsk = claudeSettings?.permissions?.ask ?? [];
for (const rule of ["Read(./.env)", "Read(./.env.production)", "Read(./.env.*.local)", "Read(./**/.env.*.local)", "Read(./.env.*)", "Read(./**/.env.*)", "Read(./secrets/**)", "Bash(gh pr merge *)", "Bash(gh pr review *)", "Bash(ssh *)"]) {
  if (!claudeDeny.includes(rule)) fail(`.claude/settings.json must deny ${rule}`);
}
for (const rule of ["Bash(git push *)", "Bash(pnpm db:migrate *)", "Bash(node scripts/release-preflight.mjs *)"]) {
  if (!claudeAsk.includes(rule)) fail(`.claude/settings.json must require confirmation for ${rule}`);
}

const codeowners = readFileSync(".github/CODEOWNERS", "utf8");
for (const path of ["/AGENTS.md", "/.github/CODEOWNERS", "/.github/workflows/", "/scripts/validate-agent-governance.mjs", "/scripts/verify-claude-fallback-artifact.sh", "/scripts/tests/verify-claude-fallback-artifact.test.mjs", "/scripts/verify-codex-usage-limit-signal.mjs", "/scripts/tests/verify-codex-usage-limit-signal.test.mjs", "/scripts/claude-fallback-outcome.mjs", "/scripts/tests/claude-fallback-outcome.test.mjs", "/scripts/verify-gateway-fallback-artifact.sh", "/scripts/tests/verify-gateway-fallback-artifact.test.mjs", "/docs/engineering/CODE_REVIEW_SPEC.md", "/supabase/migrations/"]) {
  if (!codeowners.includes(path) || !codeowners.includes("@yhsomani")) fail(`.github/CODEOWNERS must assign owner review for ${path}`);
}
if (!codeowners.split("\n").includes("/.github/CODEOWNERS @yhsomani")) {
  fail(".github/CODEOWNERS must assign owner review for itself.");
}
const prTemplate = readFileSync(".github/pull_request_template.md", "utf8");
if (!prTemplate.includes("## Product / release scope") ||
    !prTemplate.includes("Feature IDs (or N/A with reason):") ||
    !prTemplate.includes("Journey IDs (or N/A with reason):") ||
    !prTemplate.includes("owner-approved PRD §8 feature/journey IDs")) {
  fail("Pull request template must record product/release classification and feature/journey traceability.");
}
for (const heading of ["## Scope and risk", "## Validation", "## Security, data and operations", "## Review and readiness"]) {
  if (!prTemplate.includes(heading)) fail(`Pull request template is missing ${heading}`);
}

const agentIndex = readFileSync("docs/INDEX.md", "utf8");
if (!agentIndex.includes("## Agent instructions and governance") || !agentIndex.includes("[Repository-root AGENTS.md](../AGENTS.md)")) {
  fail("docs/INDEX.md must expose the canonical agent-instruction index and root policy link.");
}
if (agentIndex.includes("requires the `pull_request_target` event policy")) {
  fail("docs/INDEX.md must describe the trusted workflow_run event, not pull_request_target.");
}
const operations = readFileSync("docs/04-engineering/DEPLOYMENT_AND_OPERATIONS.md", "utf8");
if (/agents cannot run these operations without\\s+explicit authorization for protected build-file changes/i.test(operations)) {
  fail("DEPLOYMENT_AND_OPERATIONS.md contains a stale blanket build-file prohibition that conflicts with R0-R4 policy.");
}
const governanceWorkflow = readFileSync(".github/workflows/agent-governance.yml", "utf8");
if (!governanceWorkflow.includes("pull_request:") || governanceWorkflow.includes("paths:")) {
  fail("Agent governance validation must run on every pull request so it can be required by branch protection.");
}

const codexWorkflow = readFileSync(".github/workflows/codex-review.yml", "utf8");
if (!codexWorkflow.includes('gh pr view "$PR" --repo "$REPO" --json isDraft --jq')) {
  fail("Codex review workflow must inspect the live pull-request draft state.");
}
const readyGate = "steps.pr_state.outputs.is_draft == 'false'";
if (codexWorkflow.split(readyGate).length - 1 !== 2) {
  fail("Both the Codex review request and retry must be gated on the live PR being ready.");
}
if (!codexWorkflow.includes('repos/${REPO}/pulls/${PR}') || !codexWorkflow.includes(".base.sha")) {
  fail("Codex review retries must stop when the PR is closed, drafted, or its head/base revision changes.");
}
if (!codexWorkflow.includes("edited") || !codexWorkflow.includes("changes.base") || !codexWorkflow.includes("github.run_id")) {
  fail("Codex review must be requested again when the PR base branch is edited.");
}
if (!codexWorkflow.includes("push:") || !codexWorkflow.includes("request-after-base-advance") || !codexWorkflow.includes("Reviewed base:") || !codexWorkflow.includes("codex-review-request:") || !codexWorkflow.includes("REQUESTED_AT")) {
  fail("Codex must be re-requested when a target branch advances, with exact head and base revisions.");
}
if (!codexWorkflow.includes("ref: ${{ github.event.repository.default_branch }}") ||
    !codexWorkflow.includes("CODEX_SIGNAL_CHECK=recent") ||
    !codexWorkflow.includes("node trusted/scripts/verify-codex-usage-limit-signal.mjs")) {
  fail("Only the trusted default-branch check may decide that Codex is not asked again.");
}
if (!codexWorkflow.includes("Reviewed head: ${SHA}")) {
  fail("Codex review request must require an exact Reviewed head declaration.");
}

const reviewGate = readFileSync(".github/workflows/agent-review-gate.yml", "utf8");
for (const required of ["workflow_run:", "workflows: ['CI']", "workflow_run.event == 'pull_request'", "workflow_run.head_sha", "EVENT_SHA", "workflow_run.pull_requests[0].base.sha", "CI_CONCLUSION", "CI_RUN_ID", "actions/workflows/ci.yml", "actions/runs/", ".workflow_id", ".path", "codex-review-state:v1", "has_unresolved_findings", "completed", "verify-claude-fallback-artifact.sh", "actions: read", "github-actions[bot]", "push:", "checks: write", "check-runs", "EVENT_BASE_SHA", "EVENT_BASE_REF", "verify-open-prs-after-base-advance", "conclusion:\"stale\"", "sleep 30"]) {
  if (!reviewGate.includes(required)) fail(`Exact-head review gate is missing required marker: ${required}`);
}
if (!reviewGate.includes("codex-review-request:") ||
    !reviewGate.includes("request_time") ||
    !reviewGate.includes("Reviewed base:") ||
    !reviewGate.includes("ref: ${{ github.event.workflow_run.pull_requests[0].base.sha }}") ||
    !reviewGate.includes("ref: ${{ matrix.base_sha }}") ||
    !reviewGate.includes("CI did not pass") ||
    reviewGate.includes("pull_request_target") ||
    reviewGate.includes("github.event.pull_request") ||
    reviewGate.includes('marker="<!-- claude-fallback-review:') ||
    reviewGate.includes("Outcome: NO ISSUES FOUND") ||
    (reviewGate.split("bash trusted/scripts/verify-claude-fallback-artifact.sh").length - 1) < 2 ||
    (reviewGate.match(/actions: read/g) ?? []).length < 2) {
  fail("Trusted gate must fail closed on CI errors, use only trusted base code, and accept Claude solely through verified workflow artifacts.");
}
const fallbackVerifier = readFileSync("scripts/verify-claude-fallback-artifact.sh", "utf8");
const validatorSource = readFileSync("scripts/validate-agent-governance.mjs", "utf8");
const fallbackVerifierDeclarationIndex = validatorSource.indexOf("\nconst fallbackVerifier = readFileSync");
const fallbackVerifierFirstUseIndex = validatorSource.indexOf("\nif (!fallbackVerifier.includes");
if (fallbackVerifierDeclarationIndex < 0 ||
    fallbackVerifierFirstUseIndex < 0 ||
    fallbackVerifierDeclarationIndex > fallbackVerifierFirstUseIndex) {
  fail("Governance validator must initialize the fallback verifier before its first assertion.");
}
if (!fallbackVerifier.includes('.event == "issue_comment" and .head_branch == $default_branch') ||
    !fallbackVerifier.includes('.event == "workflow_run"') ||
    !fallbackVerifier.includes('.head_branch == $default_branch') ||
    !fallbackVerifier.includes('.workflow_id == $workflow_id')) {
  fail("Trusted fallback artifact verifier must accept only successful runs of the default-branch fallback workflow, including its workflow_run route.");
}
if (reviewGate.includes("\n  pull_request:")) {
  fail("The required review gate must not run from PR-supplied pull_request workflow code.");
}

for (const required of ["actions/workflows/claude-fallback-review.yml", "issue_comment", "workflow_run", "workflow_id", "head_branch", "claude-fallback-review.yml", "conclusion", "claude-fallback-review-result:v1", "NO ISSUES FOUND", "CHANGES REQUESTED", "INCOMPLETE REVIEW", "gh run download"]) {
  if (!fallbackVerifier.includes(required)) fail(`Trusted fallback artifact verifier is missing: ${required}`);
}

const fallbackWorkflow = readFileSync(".github/workflows/claude-fallback-review.yml", "utf8");
for (const required of ["issue_comment:", "workflow_run:", "BASE_SHA", "git show", "EAEIAS-NNNN", "P0 to P2", "Outcome: NO ISSUES FOUND", "claude-fallback-review:${SHA}:${BASE_SHA}", "claude-fallback-result.json", "actions/upload-artifact@", "GITHUB_RUN_ID", "claude-fallback-review-result:v1", "Read(./.env)", "Read(./.env.*.local)", "Read(./**/.env.*.local)", "Read(./.env.*)", "Read(./**/.env.*)", "Read(./.git/**)", "Read(./**/secrets/**)", "Restore trusted instructions and sanitize the review workspace", "TRUSTED_AGENTS.md", "TRUSTED_CODE_REVIEW_SPEC.md", "PR_DIFF.patch", "changed-files.txt", "git diff --no-ext-diff --no-renames", "-name '.env.*'", "-name 'credentials*.json'", "-name '*.pem'", "-name '*.key'", "\\) -exec rm -f {} +", "git rm -r -q -f --ignore-unmatch", "git checkout -q", "CLAUDE.local.md", "type l -exec rm -f {} +"]) {
  if (!fallbackWorkflow.includes(required)) fail(`Claude fallback is missing trusted-base or review-spec requirement: ${required}`);
}
if (!fallbackWorkflow.includes("WORKFLOW_BASE_SHA") ||
    !fallbackWorkflow.includes("WORKFLOW_HEAD_SHA") ||
    !fallbackWorkflow.includes('name: claude-fallback-review-${{ steps.pr.outputs.pr_number }}-${{ steps.pr.outputs.sha }}-${{ steps.pr.outputs.base_sha }}') ||
    !fallbackWorkflow.includes('verdict=$(PR_COMMENTS_FILE="$RUNNER_TEMP/pr-comments.json" CODEX_SIGNAL_ID="$COMMENT_ID" EXPECTED_HEAD_SHA="$sha" EXPECTED_BASE_SHA="$base_sha" node trusted/scripts/verify-codex-usage-limit-signal.mjs)') ||
    !fallbackWorkflow.includes('if [[ "$verdict" != "Accepted: "* ]]; then') ||
    fallbackWorkflow.split('echo "run=true"').length !== 2 ||
    fallbackWorkflow.indexOf('echo "run=true"') < fallbackWorkflow.indexOf("node trusted/scripts/verify-codex-usage-limit-signal.mjs") ||
    !fallbackWorkflow.includes("usage limits")) {
  fail("Claude fallback must authorize a review only after the trusted verifier accepts the usage-limit signal for the exact head and base.");
}
if (fallbackWorkflow.includes("codex-review-state:v1") ||
    fallbackWorkflow.includes("date -u -d")) {
  fail("Claude fallback must leave the usage-limit decision to the tested verifier, not repeat it in shell.");
}
const trustedVerifierCheckout = fallbackWorkflow.indexOf("name: Check out trusted default-branch signal verifier");
const trustedVerifierInvocation = fallbackWorkflow.indexOf("node trusted/scripts/verify-codex-usage-limit-signal.mjs");
const trustedVerifierStep = trustedVerifierCheckout >= 0
  ? fallbackWorkflow.slice(trustedVerifierCheckout, fallbackWorkflow.indexOf("      - name:", trustedVerifierCheckout + 1))
  : "";
if (trustedVerifierCheckout < 0 || trustedVerifierInvocation < trustedVerifierCheckout ||
    !trustedVerifierStep.includes("actions/checkout@") ||
    !trustedVerifierStep.includes("github.event.repository.default_branch") ||
    !trustedVerifierStep.includes("path: trusted") ||
    !trustedVerifierStep.includes("scripts/verify-codex-usage-limit-signal.mjs") ||
    !trustedVerifierStep.includes("persist-credentials: false") ||
    !trustedVerifierStep.includes("sparse-checkout-cone-mode: false")) {
  fail("Claude fallback must check out only the trusted default-branch signal verifier before invoking it, without persisting credentials or checking out PR code.");
}
const signalVerifier = readFileSync("scripts/verify-codex-usage-limit-signal.mjs", "utf8");
const signalTest = readFileSync("scripts/tests/verify-codex-usage-limit-signal.test.mjs", "utf8");
for (const required of ["codex-review-request:${head}:${base}", "codex-review-state:v1", "lower(review.commit_sha) !== head", 'review.status !== "failed"', "Date.parse(notice.created_at) >= Date.parse(latest.updated_at)", "chatgpt-codex-connector[bot]", "github-actions[bot]", "Reviewed head", "Reviewed base"]) {
  if (!signalVerifier.includes(required)) fail(`Codex usage-limit signal verifier is missing an exact-revision check: ${required}`);
}
for (const required of ["rejects a SHA-less notice that has no Codex review state", "rejects a stale head or base", "uses only the newest Codex state", "rejects a limit notice older than the state for this head", "rejects a review that has not failed", "rejects malformed or ambiguous state", "rejects malformed SHA values", "trusts only the Codex and GitHub Actions accounts", "rejects duplicate or conflicting revision lines", "a limit on an earlier commit of the PR counts for 24 hours", "a recent limit still needs the marker for this exact head and base", "a recent limit no longer counts once Codex has answered"]) {
  if (!signalTest.includes(required)) fail(`Codex usage-limit signal test is missing: ${required}`);
}
if (!fallbackWorkflow.includes("':(glob)**/AGENTS.md'") ||
    !fallbackWorkflow.includes("':(glob)**/CLAUDE.md'") ||
    !fallbackWorkflow.includes("':(glob)**/CLAUDE.local.md'")) {
  fail("Claude fallback must restore nested PR-head instruction files from the base version.");
}
if (fallbackWorkflow.includes("AGENTS.md (\\\"Review guidelines\\\")")) {
  fail("Claude fallback must not read policy from the untrusted PR head.");
}
const restoreStepStart = fallbackWorkflow.indexOf("Restore trusted instructions and sanitize the review workspace");
const restoreStepEnd = fallbackWorkflow.indexOf("\n      - name:", restoreStepStart + 1);
const restoreStep = restoreStepStart >= 0 ? fallbackWorkflow.slice(restoreStepStart, restoreStepEnd > restoreStepStart ? restoreStepEnd : undefined) : "";
const restorePatternLine = restoreStep.split("\n").find((line) => line.includes("grep -zE"));
if (!fallbackWorkflow.includes("WORKFLOW_BASE_SHA:")) {
  fail("Claude fallback must capture the workflow-run base SHA before comparing the exact head/base pair.");
}
if (!restorePatternLine ||
    !restorePatternLine.includes("CLAUDE\\.local") ||
    restorePatternLine.includes("CLAUDE\\\\.local") ||
    !restorePatternLine.includes(")\\.md")) {
  fail("Claude fallback must restore trusted instruction files using correctly escaped extended regular expressions.");
}
const restoreExpectedShaCount = restoreStep.split("\n").filter((line) => line.trim().startsWith("EXPECTED_SHA:")).length;
const restoreFindLines = restoreStep.split("\n").filter((line) => line.trim().startsWith("find ."));
if (restoreExpectedShaCount !== 1 || restoreFindLines.length !== 3 ||
    !restoreFindLines[0].includes(" \\( ") || !restoreFindLines[0].includes(" \\) -exec rm -f {} +") ||
    !restoreFindLines[1].includes(" \\( ") || !restoreFindLines[1].includes(" \\) -prune")) {
  fail("Claude fallback restore/sanitization step must define one expected SHA and valid find-expression grouping.");
}
const claudeArgsLine = fallbackWorkflow.split("\n").find((line) => line.includes("--allowedTools"));
if (!claudeArgsLine || !claudeArgsLine.includes('--allowedTools "Read,Grep,Glob"') || /Bash\(/.test(claudeArgsLine)) {
  fail("Claude fallback must not have shell-command access that can bypass file-read restrictions.");
}
if (fallbackWorkflow.includes("actions: write") ||
    fallbackWorkflow.includes("dispatch-review-gate:") ||
    !fallbackWorkflow.includes("Outcome: NO ISSUES FOUND")) {
  fail("Claude fallback must remain read-only and provide a machine-verifiable outcome; the polling gate must not require extra workflow-dispatch permissions.");
}

const gatewayVerifier = readFileSync("scripts/verify-gateway-fallback-artifact.sh", "utf8");
for (const required of ["actions/workflows/gateway-fallback-review.yml", ".workflow_id == $workflow_id", ".head_branch == $default_branch", "gateway-fallback-review-result:v1", ".head == $head", ".base == $base", "NO ISSUES FOUND", "CHANGES REQUESTED"]) {
  if (!gatewayVerifier.includes(required)) fail(`Trusted AI Gateway fallback artifact verifier is missing: ${required}`);
}
const gatewayWorkflow = readFileSync(".github/workflows/gateway-fallback-review.yml", "utf8");
for (const required of ["AI_GATEWAY_API_KEY", "codex-review-request:${sha}:${base_sha}", "codex-review-state:v1", ".code_review.commit_sha == $sha", '.code_review.status == "failed"', "usage limits", "WORKFLOW_BASE_SHA", "WORKFLOW_HEAD_SHA", "git show", "EAEIAS-NNNN", "Outcome: NO ISSUES FOUND", "gateway-fallback-result.json", "Authorization: Bearer ${AI_GATEWAY_API_KEY}", "finish_reason", "ai-gateway.vercel.sh/v1/chat/completions"]) {
  if (!gatewayWorkflow.includes(required)) fail(`AI Gateway fallback is missing a trust or review requirement: ${required}`);
}
if (gatewayWorkflow.includes("actions: write") || /ai-gateway\.vercel\.sh[^\n]*[?&]key=/.test(gatewayWorkflow) || /uses:\s*[^\n]*(gateway|vercel)/i.test(gatewayWorkflow)) {
  fail("AI Gateway fallback must stay read-only, send the key only in a header and use no third-party gateway action.");
}
if (!reviewGate.includes("bash trusted/scripts/verify-gateway-fallback-artifact.sh") ||
    (reviewGate.split("bash trusted/scripts/verify-gateway-fallback-artifact.sh").length - 1) < 2) {
  fail("Trusted gate must verify AI Gateway fallback results through the trusted artifact verifier in both review paths.");
}

const ciWorkflow = readFileSync(".github/workflows/ci.yml", "utf8");
if (!ciWorkflow.includes("types: [opened, reopened, ready_for_review, synchronize, edited]") ||
    !ciWorkflow.includes("node --test scripts/tests/verify-claude-fallback-artifact.test.mjs") ||
    !ciWorkflow.includes("node --test scripts/tests/verify-gateway-fallback-artifact.test.mjs") ||
    !ciWorkflow.includes("node --test scripts/tests/claude-fallback-outcome.test.mjs") ||
    !ciWorkflow.includes("node --test scripts/tests/verify-codex-usage-limit-signal.test.mjs") ||
    !ciWorkflow.includes("YAML.parse_file")) {
  fail("CI must run on PR base edits and execute the trusted fallback artifact verifier tests.");
}

const migrationRules = readFileSync("supabase/migrations/AGENTS.md", "utf8");
if (!migrationRules.includes("Every SQL migration is R3") || !agents.includes("every SQL migration")) {
  fail("Root and nested migration policy must consistently classify every migration as R3.");
}

const codeReviewSkill = readFileSync(".agents/skills/code-review/SKILL.md", "utf8");
if (!codeReviewSkill.includes("only when the user explicitly names CodeRabbit") ||
    codeReviewSkill.includes("- Review code changes / Review my code")) {
  fail("CodeRabbit CLI skill must not trigger for generic code-review requests.");
}
const autonomousSkill = readFileSync(".agents/skills/autonomous-engineering/SKILL.md", "utf8");
if (autonomousSkill.split("\n").length > 150 ||
    !autonomousSkill.includes("Do not create a GitHub issue for every finding") ||
    !autonomousSkill.includes("originating agent/session")) {
  fail("Autonomous engineering skill must stay concise and keep issue creation opt-in with exact-author dispatch semantics.");
}
const reviewPolicySpec = readFileSync("docs/engineering/CODE_REVIEW_SPEC.md", "utf8");
if (!autonomousSkill.includes("Never approve any PR.") ||
    !autonomousSkill.includes("Specialist or human assurance passes are supplemental only and never replace or satisfy the required Codex review.") ||
    !reviewPolicySpec.includes("must never submit an `APPROVE` review for any pull request") ||
    !reviewPolicySpec.includes("Specialist or human assurance is supplemental only.") ||
    fallbackWorkflow.includes("Codex still needs to review this head.")) {
  fail("Agent review policy must prohibit all agent approvals, keep Codex-first mandatory and make specialist assurance supplemental.");
}
if (!fallbackWorkflow.includes("State that this fallback satisfies the gate only") ||
    !fallbackWorkflow.includes("Outcome: CHANGES REQUESTED")) {
  fail("Claude fallback prompt must describe its exact-head exception and explicit machine-readable outcome.");
}
if (!trustedVerifierStep.includes("scripts/claude-fallback-outcome.mjs") ||
    !fallbackWorkflow.includes('cp trusted/scripts/claude-fallback-outcome.mjs "$RUNNER_TEMP/claude-fallback-outcome.mjs"') ||
    !fallbackWorkflow.includes('node "$RUNNER_TEMP/claude-fallback-outcome.mjs"') ||
    !fallbackWorkflow.includes("Outcome: INCOMPLETE REVIEW") ||
    /grep [^\n]*Outcome:/.test(fallbackWorkflow) ||
    (reviewGate.split('"${claude_outcome}" = "INCOMPLETE REVIEW"').length - 1) !== 2) {
  fail("A Claude fallback review that did not read every changed file must be recorded by the trusted script and must fail the gate.");
}
const ignore = readFileSync(".gitignore", "utf8");
for (const path of [".playwright-cli/", ".playwright-mcp/", ".audit/"]) {
  if (!ignore.split("\n").includes(path)) fail(`.gitignore must ignore generated captures: ${path}`);
}
const launch = JSON.parse(readFileSync(".claude/launch.json", "utf8"));
if (launch?.configurations?.[0]?.port !== 5173) {
  fail(".claude/launch.json preview port must match the Vite port 5173.");
}
const readme = readFileSync("README.md", "utf8");
if (!readme.includes("Reticle is optional") || /RETICLE\.md/.test(readme)) {
  fail("README must require browser evidence without making Reticle mandatory or linking to a deleted file.");
}

const governance = readFileSync("docs/governance/GOVERNANCE.md", "utf8");
const classesStart = governance.indexOf("## 3. Change classes");
const classesEnd = governance.indexOf("\n## ", classesStart + 5);
const classesSection = classesStart >= 0 && classesEnd > classesStart ? governance.slice(classesStart, classesEnd) : "";
if (!classesSection.includes("R0 to R4") || !classesSection.includes("Every SQL migration is R3") ||
    /Auto-merge on CI green|Two approvals/.test(classesSection)) {
  fail("GOVERNANCE.md section 3 must defer to the R0-R4 policy without agent auto-merge or invented approval counts.");
}
// The limits of agent automation, kept in GOVERNANCE.md since the separate
// design document was merged into it on 2026-12-23.
const limitsMatch = /^## \d+\. What agent automation can and cannot do$/m.exec(governance);
const limitsStart = limitsMatch ? limitsMatch.index : -1;
const limitsNext = governance.indexOf("\n## ", limitsStart + 5);
const limitsEnd = limitsNext > limitsStart ? limitsNext : governance.length;
const limits = limitsStart >= 0 ? governance.slice(limitsStart, limitsEnd) : "";
if (limits.length > 7000 || !limits.includes("it grants no authority") ||
    !limits.includes("stay with the owner")) {
  fail("GOVERNANCE.md section \"What agent automation can and cannot do\" must state the limits of agent automation and stay short, not duplicate the execution skill.");
}
const ssot = readFileSync("SSOT.md", "utf8");
if (!ssot.includes("It is not a description of any software") || !ssot.includes("does not by itself approve any work")) {
  fail("SSOT.md must state that the blueprint neither describes software nor approves work.");
}

const index = readFileSync("docs/INDEX.md", "utf8");
if (/RETICLE\.md|COMPANY\.md|protected build path/.test(index)) {
  fail("docs/INDEX.md contains stale file references or blanket build-path restrictions.");
}

const actionWorkflows = trackedPaths.filter((path) => path.startsWith(".github/workflows/") && path.endsWith(".yml"));
for (const path of actionWorkflows) {
  const content = readFileSync(path, "utf8");
  for (const line of content.split("\n")) {
    const match = line.match(/^\s*(?:-\s*)?uses:\s*([^\s#]+)(?:\s+#\s*(v[0-9][^\s]*))?/);
    if (!match) continue;
    const reference = match[1];
    if (reference.startsWith("./") || reference.startsWith("docker://")) continue;
    const at = reference.lastIndexOf("@");
    const revision = at >= 0 ? reference.slice(at + 1) : "";
    if (!/^[a-f0-9]{40}$/i.test(revision) || !match[2]) {
      fail(`External GitHub Action must be pinned to a full commit SHA with a version comment: ${path}: ${line.trim()}`);
    }
  }
}
const dependabot = readFileSync(".github/dependabot.yml", "utf8");
if (!dependabot.includes("package-ecosystem: github-actions")) {
  fail("Dependabot must retain GitHub Actions updates for SHA-pinned workflow dependencies.");
}

const reviewSpec = readFileSync("docs/engineering/CODE_REVIEW_SPEC.md", "utf8");
if (!reviewSpec.includes("owns detailed review methodology")) {
  fail("CODE_REVIEW_SPEC.md must own detailed review methodology and remain subordinate to AGENTS.md.");
}

// Validate lockfile structure and hash syntax. The lock points to external
// CodeRabbit source files, so this check does not claim to verify upstream bytes.
try {
  const lock = JSON.parse(readFileSync("skills-lock.json", "utf8"));
  if (lock.version !== 1 || !lock.skills || typeof lock.skills !== "object") {
    fail("skills-lock.json has an unsupported or malformed top-level structure.");
  } else {
    for (const [name, skill] of Object.entries(lock.skills)) {
      if (!skill.source || !skill.sourceType || !skill.skillPath ||
          !/^[a-f0-9]{64}$/i.test(skill.computedHash ?? "")) {
        fail(`skills-lock.json entry '${name}' has incomplete source metadata or an invalid SHA-256 hash.`);
      }
      if (["autofix", "code-review"].includes(name) && skill.localFork !== true) {
        fail(`skills-lock.json must identify locally modified upstream skill '${name}' as a fork.`);
      }
    }
  }
} catch (error) {
  fail(`skills-lock.json is not valid JSON: ${error.message}`);
}

if (failures.length) {
  console.error("Agent governance validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    "Agent governance validation passed: skill mirrors, tracked instruction inventory, native adapters, risk policy, workflow coverage, exact-head review gate, local links and lockfile structure are consistent.",
  );
}
