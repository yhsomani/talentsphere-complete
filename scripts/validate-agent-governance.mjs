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

const requiredFiles = [
  "AGENTS.md",
  "CLAUDE.md",
  "GEMINI.md",
  ".gemini/settings.json",
  ".github/copilot-instructions.md",
  ".cursor/rules/repository.mdc",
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
if (/Build files are read-only for AI agents/i.test(agents)) {
  fail("AGENTS.md still contains the obsolete blanket build-file prohibition.");
}
if (!agents.includes("R0 — trivial") || !agents.includes("R4 — production/destructive")) {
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
if ((claude.match(/^# Claude Code instructions/gm) ?? []).length !== 1) {
  fail("CLAUDE.md must contain one canonical adapter heading.");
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

const governanceWorkflow = readFileSync(".github/workflows/agent-governance.yml", "utf8");
for (const required of ['"**/AGENTS.md"', '".cursor/rules/**"', '".gemini/**"', '"skills-lock.json"', '".github/workflows/**"']) {
  if (!governanceWorkflow.includes(required)) {
    fail(`Agent governance workflow path filters are missing ${required}.`);
  }
}

const codexWorkflow = readFileSync(".github/workflows/codex-review.yml", "utf8");
if (!codexWorkflow.includes('gh pr view "$PR" --repo "$REPO" --json isDraft --jq')) {
  fail("Codex review workflow must inspect the live pull-request draft state.");
}
const readyGate = "steps.pr_state.outputs.is_draft == 'false'";
if (codexWorkflow.split(readyGate).length - 1 !== 2) {
  fail("Both the Codex review request and retry must be gated on the live PR being ready.");
}
if (!codexWorkflow.includes('gh pr view "$PR" --repo "$REPO" --json state,isDraft')) {
  fail("Codex review retries must stop when the PR is closed or converted back to draft.");
}
if (!codexWorkflow.includes("Reviewed head: ${SHA}")) {
  fail("Codex review request must require an exact Reviewed head declaration.");
}

const reviewGate = readFileSync(".github/workflows/agent-review-gate.yml", "utf8");
for (const required of ["codex-review-state:v1", "has_unresolved_findings", "completed", "claude-fallback-review:", "github-actions[bot]", "Outcome: NO ISSUES FOUND", "pull_request", "issue_comment", "workflow_dispatch", "inputs.expected_head"]) {
  if (!reviewGate.includes(required)) {
    fail(`Exact-head review gate is missing required marker: ${required}`);
  }
}

const fallbackWorkflow = readFileSync(".github/workflows/claude-fallback-review.yml", "utf8");
const fallbackWorkflowPermissions = fallbackWorkflow.split("jobs:", 1)[0];
if (fallbackWorkflowPermissions.includes("actions: write") ||
    !fallbackWorkflow.includes("dispatch-review-gate:") ||
    !fallbackWorkflow.includes("needs: review") ||
    !fallbackWorkflow.includes("actions: write") ||
    !fallbackWorkflow.includes("gh workflow run agent-review-gate.yml") ||
    !fallbackWorkflow.includes("expected_head=\"$SHA\"") ||
    !fallbackWorkflow.includes("Outcome: NO ISSUES FOUND")) {
  fail("Claude fallback must keep workflow-dispatch permission isolated to its dispatch job and provide a machine-verifiable clean-review outcome.");
}

const migrationRules = readFileSync("supabase/migrations/AGENTS.md", "utf8");
if (/Treat migrations as R3 by default/i.test(migrationRules) ||
    !migrationRules.includes("Routine additive, backward-compatible schema changes are generally R2")) {
  fail("Migration instructions must classify by actual data/security impact rather than blanket R3.");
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
