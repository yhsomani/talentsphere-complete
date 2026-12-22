// Decides whether Codex reported its usage limit for one exact PR revision.
//
// The connector's limit notice names no commit. Codex names the commit in its
// own machine-readable state comment, so the notice counts only when the newest
// state says that Codex failed on this exact head and the notice came after it.
// The base comes from the trusted request marker. Anything else is blocked.
import { readFileSync, realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

const CODEX_LOGIN = "chatgpt-codex-connector[bot]";
const REQUEST_LOGIN = "github-actions[bot]";
const SHA_PATTERN = /^[a-f0-9]{40}$/;
const STATE_MARKER = "codex-review-state:v1";

const lower = (value) => (typeof value === "string" ? value.toLowerCase() : "");
const bodyOf = (comment) => (typeof comment?.body === "string" ? comment.body : "");
const isFrom = (comment, login) => comment?.user?.login === login;
const blocked = (reason) => ({ ok: false, reason });

function exactShaLine(body, label) {
  const pattern = new RegExp(`^${label}:\\s*([a-f0-9]{40})\\s*$`, "gim");
  const matches = [...body.matchAll(pattern)].map((match) => match[1].toLowerCase());
  return matches.length === 1 ? matches[0] : null;
}

/** The newest comment by the given time field; the higher id wins a tie. */
function newest(comments, timeField) {
  return comments.reduce((latest, comment) => {
    if (!latest) return comment;
    const difference = Date.parse(comment[timeField]) - Date.parse(latest[timeField]);
    return difference > 0 || (difference === 0 && comment.id > latest.id) ? comment : latest;
  }, null);
}

function readState(comment) {
  const body = bodyOf(comment);
  if (body.split(STATE_MARKER).length !== 2) return null;
  const match = body.match(/<!-- codex-review-state:v1 (\{[^\n]*\}) -->/);
  if (!match) return null;
  try {
    return JSON.parse(match[1])?.code_review ?? null;
  } catch {
    return null;
  }
}

export function verifyCodexUsageLimitSignal({
  comments,
  signalId,
  expectedHeadSha,
  expectedBaseSha,
}) {
  const head = lower(expectedHeadSha);
  const base = lower(expectedBaseSha);
  if (!SHA_PATTERN.test(head) || !SHA_PATTERN.test(base)) {
    return blocked("the expected head and base must be 40-character SHAs");
  }
  if (!Array.isArray(comments)) return blocked("the PR comments could not be read");

  const notices = comments.filter(
    (comment) =>
      isFrom(comment, CODEX_LOGIN) &&
      /usage limits/i.test(bodyOf(comment)) &&
      !bodyOf(comment).includes(STATE_MARKER),
  );
  const notice = signalId
    ? notices.find((comment) => String(comment.id) === String(signalId))
    : newest(notices, "created_at");
  if (!notice) return blocked("no Codex usage-limit notice was found");

  const marker = `<!-- codex-review-request:${head}:${base} -->`;
  if (
    !comments.some(
      (comment) => isFrom(comment, REQUEST_LOGIN) && bodyOf(comment).includes(marker),
    )
  ) {
    return blocked("no Codex request marker exists for this exact head and base");
  }

  const noticeBody = bodyOf(notice);
  if (/Reviewed (head|base)/i.test(noticeBody)) {
    return exactShaLine(noticeBody, "Reviewed head") === head &&
      exactShaLine(noticeBody, "Reviewed base") === base
      ? { ok: true, reason: "the notice names this exact head and base" }
      : blocked("the usage-limit notice names a different or ambiguous revision");
  }

  const states = comments.filter(
    (comment) => isFrom(comment, CODEX_LOGIN) && bodyOf(comment).includes(STATE_MARKER),
  );
  if (states.length === 0) {
    return blocked("no Codex review state names the commit that hit the limit");
  }
  if (states.some((comment) => Number.isNaN(Date.parse(comment.updated_at)))) {
    return blocked("the Codex review state is not readable");
  }
  const latest = newest(states, "updated_at");
  const review = readState(latest);
  if (!review) return blocked("the Codex review state is not readable");
  if (lower(review.commit_sha) !== head) {
    return blocked("the newest Codex review state names a different head");
  }
  if (review.status !== "failed") {
    return blocked("the newest Codex review state for this head has not failed");
  }
  // NaN fails this comparison, so a missing time is blocked too.
  if (!(Date.parse(notice.created_at) >= Date.parse(latest.updated_at))) {
    return blocked("the usage-limit notice is older than the Codex review state for this head");
  }
  return { ok: true, reason: "the newest Codex review state failed on this exact head" };
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  let comments = null;
  try {
    comments = JSON.parse(readFileSync(process.env.PR_COMMENTS_FILE ?? "", "utf8"));
  } catch {
    // Left null: an unreadable file is blocked below.
  }
  const result = verifyCodexUsageLimitSignal({
    comments,
    signalId: process.env.CODEX_SIGNAL_ID,
    expectedHeadSha: process.env.EXPECTED_HEAD_SHA,
    expectedBaseSha: process.env.EXPECTED_BASE_SHA,
  });
  console.log(`${result.ok ? "Accepted" : "Blocked"}: ${result.reason}.`);
  if (!result.ok) process.exitCode = 1;
}
