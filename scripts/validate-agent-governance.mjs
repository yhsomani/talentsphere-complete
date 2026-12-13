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
if (agents.includes("--mode=schema|operational|pre-00043")) {
  fail("AGENTS.md must list release preflight modes as separate executable commands, not a shell pipe expression.");
}
if (agents.includes("--mode=schema|operational|pre-00043") ||
    !agents.includes("node scripts/release-preflight.mjs --mode=schema") ||
    !agents.includes("node scripts/release-preflight.mjs --mode=operational") ||
    !agents.includes("node scripts/release-preflight.mjs --mode=pre-00043")) {
  fail("AGENTS.md must document the three release-preflight modes as separate executable commands, not a shell pipe expression.");
}
const operations = readFileSync("docs/quality/OPERATIONS.md", "utf8");
for (const required of ["### Agent and operator handling", "### Agent release preflight", "--mode=pre-00043", "--mode=schema", "--mode=operational", "production containment or recovery"]) {
  if (!operations.includes(required)) fail(`Operations runbook is missing agent incident or release guidance: ${required}`);
}
if (!agents.includes("Definition of done") || !agents.includes("docs/quality/OPERATIONS.md") || !agents.includes("Use a topic branch; never push directly to main") || !agents.includes("one coherent outcome per PR")) {
  fail("AGENTS.md must define completion criteria and link the operational runbook.");
}
const operations = readFileSync("docs/quality/OPERATIONS.md", "utf8");
for (const required of ["## 6. Incident lifecycle", "### Agent and operator handling", "### Agent release preflight", "--mode=schema", "--mode=operational", "--mode=pre-00043"]) {
  if (!operations.includes(required)) fail(`Operations runbook is missing incident or release guidance: ${required}`);
}
if (/Build files are read-only for AI agents/i.test(agents)) {
  fail("AGENTS.md still contains the obsolete blanket build-file prohibition.");
}
if (!/R0:/.test(agents) || !/R4:/.test(agents)) {
  fail("AGENTS.md risk classification is missing or incomplete.");
}
if (!agents.includes("CODE_REVIEW_SPEC.md") || !agents.includes("agent-review-gate.yml")) {
  fail("AGENTS.md must delegate detailed review procedure and identify the exact-head review gate.");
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
for (const rule of ["Read(./.env)", "Read(./.env.production)", "Read(./secrets/**)", "Bash(gh pr merge *)", "Bash(gh pr review *)", "Bash(ssh *)"]) {
  if (!claudeDeny.includes(rule)) fail(`.claude/settings.json must deny ${rule}`);
}
for (const rule of ["Bash(git push *)", "Bash(pnpm db:migrate *)", "Bash(node scripts/release-preflight.mjs *)"]) {
  if (!claudeAsk.includes(rule)) fail(`.claude/settings.json must require confirmation for ${rule}`);
}

const codeowners = readFileSync(".github/CODEOWNERS", "utf8");
for (const path of ["/AGENTS.md", "**/AGENTS.md", "**/CLAUDE.md", "**/GEMINI.md", "/.github/workflows/", "/supabase/migrations/", "/docs/engineering/CODE_REVIEW_SPEC.md", "/scripts/validate-agent-governance.mjs", "/skills-lock.json"]) {
  if (!codeowners.includes(path) || !codeowners.includes("@yhsomani")) fail(`.github/CODEOWNERS must assign owner review for ${path}`);
}
if (!codeowners.split("\n").includes("/.github/CODEOWNERS @yhsomani")) {
  fail(".github/CODEOWNERS must assign owner review for itself.");
}
const prTemplate = readFileSync(".github/pull_request_template.md", "utf8");
for (const heading of ["## Scope and risk", "## Validation", "## Security, data and operations", "## Review and readiness"]) {
  if (!prTemplate.includes(heading)) fail(`Pull request template is missing ${heading}`);
}

const governanceWorkflow = readFileSync(".github/workflows/agent-governance.yml", "utf8");
if (!governanceWorkflow.includes("pull_request:") || governanceWorkflow.includes("paths:")) {
  fail("Agent governance validation must run on every pull request so it can be required by branch protection.");
}

const codexWorkflow = readFileSync(".github/workflows/codex-review.yml", "utf8");
if (!codexWorkflow.includes('comments=$(gh api --paginate') ||
    !codexWorkflow.includes('codex_state_comment=$(jq --arg sha "$SHA"') ||
    codexWorkflow.includes('codex_state_comment=$(jq -s --arg sha "$SHA"')) {
  fail("Codex retry must parse the flattened paginated comments array as one JSON value, not as a stream of arrays.");
}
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
if (!codexWorkflow.includes("edited") || !codexWorkflow.includes("changes.base")) {
  fail("Codex review must be requested again when the PR base branch is edited.");
}
for (const required of ['contains("usage limits")', "codex-review-state:v1", "sort_by(.comment_time)", "state_delta", "Codex hit its usage limit for exact head", "gh api --paginate \"repos/${REPO}/issues/${PR}/comments?per_page=100\""]) {
  if (!codexWorkflow.includes(required)) fail(`Codex retry loop must stop on a SHA-less usage-limit signal correlated to the exact failed head: missing ${required}`);
}
if (!codexWorkflow.includes("push:") || !codexWorkflow.includes("request-after-base-advance") || !codexWorkflow.includes("Reviewed base:") || !codexWorkflow.includes("codex-review-request:") || !codexWorkflow.includes("REQUESTED_AT")) {
  fail("Codex must be re-requested when a target branch advances, with exact head and base revisions.");
}
if (!codexWorkflow.includes("Reviewed head: ${SHA}")) {
  fail("Codex review request must require an exact Reviewed head declaration.");
}

const reviewGate = readFileSync(".github/workflows/agent-review-gate.yml", "utf8");
for (const required of ["codex-review-state:v1", "has_unresolved_findings", "completed", "claude-fallback-review:", "github-actions[bot]", "Outcome: NO ISSUES FOUND", "pull_request_target", "push:", "checks: write", "check-runs", "EVENT_BASE_SHA", "EVENT_BASE_REF", "edited", "verify-open-prs-after-base-advance", "conclusion:\"stale\"", "sleep 30"]) {
  if (!reviewGate.includes(required)) {
    fail(`Exact-head review gate is missing required marker: ${required}`);
  }
}
if (!reviewGate.includes("head_sha") || !reviewGate.includes("github.event.pull_request.base.sha") || !reviewGate.includes("codex-review-request:") || !reviewGate.includes("request_time") || !reviewGate.includes("Reviewed base:") || reviewGate.includes("actions/checkout")) {
  fail("Trusted review gate must publish against the PR head, validate the base snapshot and never check out PR code.");
}
if (!reviewGate.includes("if: github.event_name == 'pull_request_target'") || !reviewGate.includes("EVENT_ACTION:") || !reviewGate.includes("BASE_CHANGED:") || !reviewGate.includes("Ignoring PR metadata edit")) {
  fail("Trusted review gate must use a simple PR event admission condition and filter non-base metadata edits inside the job.");
}
if (reviewGate.includes("\n  pull_request:")) {
  fail("The required review gate must not run from PR-supplied pull_request workflow code.");
}

const fallbackWorkflow = readFileSync(".github/workflows/claude-fallback-review.yml", "utf8");
for (const required of ["BASE_SHA", "git show", "EAEIAS-NNNN", "P0 to P2", "Outcome: NO ISSUES FOUND", "claude-fallback-review:${SHA}:${BASE_SHA}", "Read(./.env)", "Read(./**/secrets/**)", "codex-review-request:${sha}:${base_sha}", "sort_by(.comment_time)", "jq -r .state.code_review.status", "limit_time", "date -u -d", "state_delta", "not contemporaneous", "codex_findings", "CODEX FAILED STATE", "CURRENT-HEAD CODEX INLINE FINDINGS", "no current-head Codex"]) {
  if (!fallbackWorkflow.includes(required)) fail(`Claude fallback is missing trusted-base or review-spec requirement: ${required}`);
}
if (fallbackWorkflow.includes("AGENTS.md (\"Review guidelines\")")) {
  fail("Claude fallback must not read policy from the untrusted PR head.");
}
if (!fallbackWorkflow.includes("jq -r .draft") || fallbackWorkflow.includes("signal_sha") || fallbackWorkflow.includes("must contain exactly one full 40-character commit SHA")) {
  fail("Claude fallback must bind the limit signal to the current PR request/state, not require a SHA in the bot comment.");
}
for (const required of ["Replace PR-authored agent context with trusted base context", 'git checkout "${BASE_SHA}" -- "$path"', "cmp -s CLAUDE.md", "git show HEAD_SHA:path", "git ls-tree -r --name-only", "AGENTS|CLAUDE(\\.local)?|GEMINI", "head_instruction_paths", "base_instruction_paths", "CLAUDE.local.md", "reviewer workspace instruction inventory", "expected_instruction_paths", "LC_ALL=C sort"]) {
  if (!fallbackWorkflow.includes(required)) fail(`Claude fallback must neutralize PR-authored auto-loaded context: missing ${required}`);
}
if (fallbackWorkflow.includes("actions: write") ||
    fallbackWorkflow.includes("dispatch-review-gate:") ||
    !fallbackWorkflow.includes("Outcome: NO ISSUES FOUND")) {
  fail("Claude fallback must remain read-only and provide a machine-verifiable clean-review outcome; the polling gate must not require extra workflow-dispatch permissions.");
}

const apiRules = readFileSync("apps/api/AGENTS.md", "utf8");
if (!apiRules.includes("apps/api/src/durability.ts") || !apiRules.includes("one API process per database") || !apiRules.includes("pnpm test:integration")) {
  fail("API instructions must name the durability classification, single-process constraint and focused integration suite.");
}
const webRules = readFileSync("apps/web/AGENTS.md", "utf8");
if (!webRules.includes("packages/ui/src/tokens.ts") || !webRules.includes("pnpm test:a11y") || /loaders\/actions|shared (?:ui )?(?:primitives|component library)/i.test(webRules)) {
  fail("Web instructions must describe the token-only UI package and valid browser/accessibility checks without obsolete router or component claims.");
}
const workerRules = readFileSync("apps/worker/AGENTS.md", "utf8");
if (!workerRules.includes("apps/worker/src/claim.ts") || !workerRules.includes("apps/worker/src/loop.ts") || !workerRules.includes("pnpm test:pg")) {
  fail("Worker instructions must name the claim/loop implementation and database validation.");
}
const contractRules = readFileSync("packages/contracts/AGENTS.md", "utf8");
if (!contractRules.includes("tests/unit") || !contractRules.includes("pnpm test:unit")) {
  fail("Contract instructions must name the actual contract test location and command.");
}
const domainRules = readFileSync("packages/domain/AGENTS.md", "utf8");
if (!domainRules.includes("auth.ts") || !domainRules.includes("process.env")) {
  fail("Domain instructions must document the isolated auth configuration exception.");
}
const testRules = readFileSync("tests/AGENTS.md", "utf8");
for (const suite of ["tests/unit", "tests/integration", "tests/security", "tests/e2e", "tests/pg", "tests/*.ps1", "manual PowerShell helpers"]) {
  if (!testRules.includes(suite)) fail(`Test instructions must classify the actual suite or runner: ${suite}`);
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
const autonomousDesign = readFileSync("docs/engineering/AUTONOMOUS_ENGINEERING_SYSTEM.md", "utf8");
if (autonomousDesign.length > 7000 ||
    !autonomousDesign.includes("not an execution manual") ||
    !autonomousDesign.includes("Known limits and owner controls")) {
  fail("Autonomous engineering design doc must remain rationale/limits only, not duplicate the execution skill.");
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
if (!governance.includes("SSOT §24.8.2") || !governance.includes("R0–R4")) {
  fail("GOVERNANCE.md must map legacy change classes to the R0-R4 policy.");
}
const ssot = readFileSync("docs/SSOT.md", "utf8");
const classesStart = ssot.indexOf("#### 24.8.2 Change Classes");
const classesEnd = ssot.indexOf("#### 24.8.3 Register-Integrity Invariant", classesStart);
const classesSection = classesStart >= 0 && classesEnd > classesStart ? ssot.slice(classesStart, classesEnd) : "";
if (!classesSection.includes("R0") || !classesSection.includes("R4") ||
    !classesSection.includes("does not define a numeric count") ||
    /Auto-merge on CI green|Two approvals/.test(classesSection)) {
  fail("SSOT §24.8.2 must map C1-C7 to R0-R4 without agent auto-merge or invented approval counts.");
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
