#!/usr/bin/env bash
# Verify a Claude fallback result from the trusted default-branch workflow run.
# A github-actions[bot] issue comment is not sufficient evidence: PR workflows
# can also post comments under that identity.
set -euo pipefail

REPO="${1:?repository is required}"
PR="${2:?pull request number is required}"
HEAD_SHA="${3:?head SHA is required}"
BASE_SHA="${4:?base SHA is required}"
ARTIFACT_NAME="claude-fallback-review-${PR}-${HEAD_SHA}-${BASE_SHA}"

workflow_id=$(gh api "repos/${REPO}/actions/workflows/claude-fallback-review.yml" --jq '.id')
default_branch=$(gh api "repos/${REPO}" --jq '.default_branch')
artifact_rows=$(gh api --paginate "repos/${REPO}/actions/artifacts?name=${ARTIFACT_NAME}&per_page=100" --jq '.artifacts[]' 2>/dev/null || true)
if [ -z "${artifact_rows}" ]; then
  exit 1
fi

mapfile -t run_ids < <(
  jq -s -r --arg name "${ARTIFACT_NAME}" '
    [ .[] | select(.name == $name and .expired == false) | .workflow_run.id ]
    | unique | .[]
  ' <<<"${artifact_rows}"
)

incomplete=false
for run_id in "${run_ids[@]}"; do
  run_json=$(gh api "repos/${REPO}/actions/runs/${run_id}" 2>/dev/null || true)
  if [ -z "${run_json}" ] || ! jq -e \
    --argjson workflow_id "${workflow_id}" \
    --arg default_branch "${default_branch}" '
      .workflow_id == $workflow_id and
      .path == ".github/workflows/claude-fallback-review.yml" and
      .conclusion == "success" and
      (
        (.event == "issue_comment" and .head_branch == $default_branch) or
        .event == "workflow_run"
      )
    ' <<<"${run_json}" >/dev/null; then
    continue
  fi

  result_dir="${RUNNER_TEMP:-/tmp}/claude-fallback-${run_id}"
  mkdir -p "${result_dir}"
  if ! gh run download "${run_id}" --repo "${REPO}" --name "${ARTIFACT_NAME}" --dir "${result_dir}" >/dev/null 2>&1; then
    continue
  fi

  result_file="${result_dir}/claude-fallback-result.json"
  if [ ! -f "${result_file}" ] || ! jq -e \
    --arg repo "${REPO}" \
    --arg pr "${PR}" \
    --arg head "${HEAD_SHA}" \
    --arg base "${BASE_SHA}" \
    --arg run_id "${run_id}" '
      .schema == "claude-fallback-review-result:v1" and
      .repo == $repo and
      (.pr | tostring) == $pr and
      .head == $head and
      .base == $base and
      .run_id == $run_id and
      (.outcome == "NO ISSUES FOUND" or .outcome == "CHANGES REQUESTED" or .outcome == "INCOMPLETE REVIEW")
    ' "${result_file}" >/dev/null; then
    continue
  fi

  outcome=$(jq -r '.outcome' "${result_file}")
  if [ "${outcome}" = "INCOMPLETE REVIEW" ]; then
    # A later run may have reviewed the same head completely (GAP-299).
    incomplete=true
    continue
  fi
  echo "${outcome}"
  exit 0
done

if [ "${incomplete}" = "true" ]; then
  echo "INCOMPLETE REVIEW"
  exit 0
fi

exit 1
