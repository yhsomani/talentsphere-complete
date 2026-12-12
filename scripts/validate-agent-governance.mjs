import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const failures = [];
const canonical = ".agents/skills";
const mirror = ".claude/skills";

function walk(root) {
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
      failures.push(`Skill mirror differs: ${rel}`);
    }
  } catch {
    failures.push(`Missing Claude skill mirror: ${rel}`);
  }
}
for (const target of walk(mirror)) {
  const rel = relative(mirror, target);
  try {
    readFileSync(join(canonical, rel));
  } catch {
    failures.push(`Claude-only skill file has no canonical source: ${rel}`);
  }
}

const trackedPaths = execFileSync("git", ["ls-files", "-z"], {
  encoding: "utf8",
});
const trackedRuntime = trackedPaths
  .split("\0")
  .filter(Boolean)
  .filter((path) => path.split(/[\\/]/).includes(".omc"));
if (trackedRuntime.length) {
  failures.push(
    `Machine-local .omc runtime state is tracked by Git: ${trackedRuntime.join(", ")}`,
  );
}

const agents = readFileSync("AGENTS.md", "utf8");
if (/Build files are read-only for AI agents/i.test(agents)) {
  failures.push("AGENTS.md still contains the obsolete blanket build-file prohibition.");
}
if (!agents.includes("R0 — trivial") || !agents.includes("R4 — production/destructive")) {
  failures.push("AGENTS.md risk classification is missing or incomplete.");
}

const codexWorkflow = readFileSync(".github/workflows/codex-review.yml", "utf8");
if (!codexWorkflow.includes('gh pr view "$PR" --repo "$REPO" --json isDraft --jq')) {
  failures.push("Codex review workflow must inspect the live pull-request draft state.");
}
const readyGate = "steps.pr_state.outputs.is_draft == 'false'";
const readyGateCount = codexWorkflow.split(readyGate).length - 1;
if (readyGateCount !== 2) {
  failures.push("Both the Codex review request and retry must be gated on the live PR being ready.");
}
if (!codexWorkflow.includes('gh pr view "$PR" --repo "$REPO" --json state,isDraft')) {
  failures.push("Codex review retries must stop when the PR is closed or converted to draft.");
}

const claude = readFileSync("CLAUDE.md", "utf8");
if ((claude.match(/^# Claude Code instructions/gm) ?? []).length !== 1) {
  failures.push("CLAUDE.md must contain one canonical adapter heading.");
}
if (!claude.includes("Read AGENTS.md first")) {
  failures.push("CLAUDE.md does not delegate policy to AGENTS.md.");
}

if (failures.length) {
  console.error("Agent governance validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exitCode = 1;
} else {
  console.log(
    "Agent governance validation passed: skill mirrors, nested runtime-state hygiene and policy adapters are consistent.",
  );
}
