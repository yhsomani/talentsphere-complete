import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SHA_PATTERN = /^[a-f0-9]{40}$/i;

function exactShaLine(body, label) {
  const pattern = new RegExp(`^${label}:\\s*([a-f0-9]{40})\\s*$`, "gim");
  const matches = [...body.matchAll(pattern)].map((match) => match[1].toLowerCase());
  return matches.length === 1 ? matches[0] : null;
}

export function isExactCodexUsageLimitSignal({ body, expectedHeadSha, expectedBaseSha }) {
  if (typeof body !== "string" || !/usage limits/i.test(body)) return false;
  if (!SHA_PATTERN.test(expectedHeadSha ?? "") || !SHA_PATTERN.test(expectedBaseSha ?? "")) {
    return false;
  }

  const signalHeadSha = exactShaLine(body, "Reviewed head");
  const signalBaseSha = exactShaLine(body, "Reviewed base");
  return signalHeadSha === expectedHeadSha.toLowerCase() &&
    signalBaseSha === expectedBaseSha.toLowerCase();
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const valid = isExactCodexUsageLimitSignal({
    body: process.env.CODEX_USAGE_LIMIT_BODY,
    expectedHeadSha: process.env.EXPECTED_HEAD_SHA,
    expectedBaseSha: process.env.EXPECTED_BASE_SHA,
  });
  if (!valid) {
    console.error(
      "Blocked: Codex usage-limit signal must contain exactly one Reviewed head and Reviewed base SHA matching the current PR revision."
    );
    process.exitCode = 1;
  }
}
