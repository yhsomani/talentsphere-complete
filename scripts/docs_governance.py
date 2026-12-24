#!/usr/bin/env python3
"""Read-only, source-derived TalentSphere documentation governance audit."""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
SOURCES = {
    "governance": "docs/governance/GOVERNANCE.md",
    "crosswalk": "docs/governance/IDENTIFIER_CROSSWALK.md",
    "index": "docs/INDEX.md",
    "ssot": "docs/SSOT.md",
    "architecture": "docs/ARCHITECTURE.md",
    "decisions": "docs/engineering/DECISIONS.md",
    "features": "docs/registries/FEATURE_REGISTRY.md",
    "business_rules": "docs/registries/BUSINESS_RULE_REGISTRY.md",
    "journeys": "docs/experience/JOURNEY_REGISTRY.md",
    "gaps": "docs/governance/GAP_REGISTER.md",
    "closed_work": "docs/history/CLOSED_WORK.md",
    "ssot_history": "docs/history/consolidated-2026-12/SSOT_MOVED_SECTIONS.md",
}
EXPECTED_COUNTS = {
    "features": 173, "business_rules": 261, "journeys": 28,
    "ssot_gaps": 38, "governance_gaps": 207,
}
KNOWN_CYCLE = [("F-45", "F-115", "F-45")]
KNOWN_PHASE_INVERSIONS = {
    ("F-36", "F-04"), ("F-86", "F-56"), ("F-87", "F-56"),
    ("F-90", "F-55"), ("F-94", "F-58"), ("F-98", "F-56"),
    ("F-100", "F-69"), ("F-106", "F-70"), ("F-107", "F-71"),
    ("F-115", "F-45"), ("F-121", "F-56"), ("F-127", "F-56"),
    ("F-127", "F-75"), ("F-128", "F-109"), ("F-137", "F-68"),
    ("F-138", "F-55"), ("F-139", "F-55"), ("F-139", "F-57"),
    ("F-140", "F-55"), ("F-144", "F-58"), ("F-144", "F-72"),
    ("F-149", "F-75"), ("F-169", "F-55"), ("F-171", "F-75"),
}


def section(source: str, start: str, end: str) -> str:
    left = source.find(start)
    if left < 0:
        raise ValueError(f"missing section marker: {start}")
    right = source.find(end, left + len(start))
    if right < 0:
        raise ValueError(f"missing section marker: {end}")
    return source[left:right]


def id_key(value: str) -> tuple[str, int]:
    match = re.fullmatch(r"([A-Z-]+?)-?(\d+)", value)
    return (match.group(1), int(match.group(2))) if match else (value, 0)


def table_ids(markdown: str, prefix: str) -> list[str]:
    pattern = re.compile(rf"^\s*\|\s*({re.escape(prefix)}-\d{{1,3}})\s*\|", re.M)
    return [match.group(1) for match in pattern.finditer(markdown)]


def feature_rows(markdown: str) -> list[dict[str, Any]]:
    rows = []
    for line in markdown.splitlines():
        if not line.lstrip().startswith("|"):
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if len(cells) < 6 or not re.fullmatch(r"F-\d{2,3}", cells[0]):
            continue
        phases = []
        for match in re.finditer(r"Ph(\d+)(?:\s*[-–]\s*(\d+))?", cells[4], re.I):
            phases.append(int(match.group(1)))
            if match.group(2):
                phases.append(int(match.group(2)))
        rows.append({
            "id": cells[0],
            "phase": cells[4],
            "phase_numbers": phases,
            "dependencies": re.findall(r"F-\d{2,3}", cells[5]),
        })
    return rows


def duplicates(values: list[str]) -> list[str]:
    seen, repeated = set(), set()
    for value in values:
        if value in seen:
            repeated.add(value)
        seen.add(value)
    return sorted(repeated, key=id_key)


def overlap(left: list[str], right: list[str]) -> list[str]:
    return sorted(set(left) & set(right), key=id_key)


def unknown_dependencies(rows: list[dict[str, Any]]) -> list[tuple[str, str]]:
    known = {row["id"] for row in rows}
    return sorted({
        (row["id"], dep) for row in rows for dep in row["dependencies"]
        if dep not in known
    })


def dependency_cycles(rows: list[dict[str, Any]]) -> list[list[str]]:
    graph = {row["id"]: row["dependencies"] for row in rows}
    state: dict[str, int] = {}
    active: list[str] = []
    found: dict[tuple[str, ...], list[str]] = {}

    def visit(node: str) -> None:
        state[node] = 1
        active.append(node)
        for dep in graph.get(node, []):
            if dep not in graph:
                continue
            mark = state.get(dep, 0)
            if mark == 0:
                visit(dep)
            elif mark == 1:
                body = active[active.index(dep):]
                rotations = [body[i:] + body[:i] for i in range(len(body))]
                best = min(rotations, key=lambda seq: id_key(seq[0]))
                key = tuple(best + [best[0]])
                found[key] = list(key)
        active.pop()
        state[node] = 2

    for node in sorted(graph, key=id_key):
        if state.get(node, 0) == 0:
            visit(node)
    return [found[key] for key in sorted(found)]


def phase_inversions(rows: list[dict[str, Any]]) -> list[tuple[str, str]]:
    by_id = {row["id"]: row for row in rows}
    result = set()
    for row in rows:
        own = row["phase_numbers"]
        if not own:
            continue
        for dep in row["dependencies"]:
            prereq = by_id.get(dep)
            if prereq and prereq["phase_numbers"]:
                if min(prereq["phase_numbers"]) > max(own):
                    result.add((row["id"], dep))
    return sorted(result, key=lambda pair: (id_key(pair[0]), id_key(pair[1])))


def local_links(markdown_path: Path, markdown: str, root: Path) -> list[str]:
    errors = []
    for match in re.finditer(r"\[[^\]]+\]\(([^)]+)\)", markdown):
        target = match.group(1).strip().split("#", 1)[0]
        if not target or target.startswith(("https://", "http://", "mailto:", "data:")):
            continue
        candidate = (markdown_path.parent / target).resolve()
        try:
            candidate.relative_to(root.resolve())
        except ValueError:
            errors.append(f"link escapes repository: {target}")
            continue
        if not candidate.exists():
            errors.append(f"broken local link: {target}")
    return errors


def git_head(root: Path) -> str:
    try:
        return subprocess.run(
            ["git", "rev-parse", "HEAD"], cwd=root, check=True,
            capture_output=True, text=True, timeout=5,
        ).stdout.strip()
    except (OSError, subprocess.SubprocessError):
        return "unknown"


def audit(root: Path, strict_graph: bool = False) -> dict[str, Any]:
    errors, warnings, docs = [], [], {}
    for key, relative in SOURCES.items():
        path = root / relative
        if not path.is_file():
            errors.append(f"missing canonical source: {relative}")
            continue
        try:
            docs[key] = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError) as exc:
            errors.append(f"cannot read {relative}: {exc}")
    if errors:
        return {"schema_version": 1, "source_commit": git_head(root),
                "errors": errors, "warnings": warnings}

    try:
        features = feature_rows(section(
            docs["features"], "## Canonical register",
            "## Detailed feature contracts (moved)"
        ))
        br_ids = table_ids(section(
            docs["business_rules"], "## Canonical rules", "## Migration rules"
        ), "BR")
        journeys = table_ids(section(
            docs["journeys"], "### 16.1 Complete Journey Register", "### Built today:"
        ), "J")
        ssot_gaps = table_ids(section(
            docs["ssot_history"], "### 24.1 Resolved Gaps", "### 24.3 Schema Gaps"
        ), "GAP")
        ssot_adrs = table_ids(section(
            docs["decisions"], "## Early decisions, ADR-001 to ADR-013",
            "## ADR-015"
        ), "ADR")
        architecture_adrs_all = table_ids(section(
            docs["decisions"], "## Early decisions, ADR-001 to ADR-013",
            "## ADR-015"
        ), "ADR")
        architecture_adrs = [
            value for value in architecture_adrs_all
            if 1 <= int(value.split("-")[1]) <= 11
        ]
        decisions = re.findall(
            r"^#{2,3}\s+(ADR-\d{3})\b", docs["decisions"], flags=re.M
        )
        # A gap row lives in exactly one of the two files: the register while
        # something in it is open, the history file once nothing is. The
        # duplicate check below reports a row that is in both.
        governance_gaps = [
            *table_ids(docs["gaps"], "GAP"), *table_ids(docs["closed_work"], "GAP"),
        ]
    except ValueError as exc:
        return {"schema_version": 1, "source_commit": git_head(root),
                "errors": [str(exc)], "warnings": warnings}

    features_ids = [row["id"] for row in features]
    inventories = {
        "features": features_ids, "business_rules": br_ids,
        "journeys": journeys, "ssot_gaps": ssot_gaps,
        "governance_gaps": governance_gaps, "ssot_adrs": ssot_adrs,
        "architecture_adrs": architecture_adrs, "detailed_decisions": decisions,
    }
    for name, values in inventories.items():
        repeated = duplicates(values)
        if repeated:
            errors.append(f"duplicate IDs in {name}: {repeated}")

    expected = {
        "features": [f"F-{n:02d}" if n < 100 else f"F-{n:03d}" for n in range(1, 174)],
        "business_rules": [*(f"BR-{n:02d}" for n in range(1, 36)),
                           *(f"BR-{n:03d}" for n in range(36, 249)),
                           *(f"BR-{n:03d}" for n in range(269, 282))],
        "journeys": [f"J-{n:02d}" for n in range(1, 29)],
        "ssot_gaps": [f"GAP-{n:03d}" for n in range(1, 39)],
        "governance_gaps": [f"GAP-{n:03d}" for n in (
            *range(1, 15), *range(20, 31), *range(40, 47), *range(50, 56),
            *range(60, 68), *range(70, 73), *range(80, 86), *range(90, 92),
            *range(100, 105), *range(110, 114), *range(200, 341)
        )],
        "ssot_adrs": [f"ADR-{n:03d}" for n in range(1, 14)],
        "architecture_adrs": [f"ADR-{n:03d}" for n in range(1, 12)],
        "detailed_decisions": [f"ADR-{n:03d}" for n in range(15, 57)],
    }
    for name, target in expected.items():
        if sorted(inventories[name], key=id_key) != target:
            errors.append(f"{name} ID membership changed; reconcile its owner and crosswalk")

    unknown = unknown_dependencies(features)
    cycles = dependency_cycles(features)
    inversions = phase_inversions(features)
    if unknown:
        errors.append(f"unknown feature dependencies: {unknown}")
    if cycles != [list(item) for item in KNOWN_CYCLE]:
        errors.append(f"dependency cycle set changed; owner review required: {cycles}")
    if set(inversions) != KNOWN_PHASE_INVERSIONS:
        errors.append(f"phase inversion set changed; owner review required: {inversions}")
    if cycles:
        warnings.append(f"known owner-gated cycle remains: {cycles}")
    if inversions:
        warnings.append(f"known owner-gated phase inversions remain: {len(inversions)}")
    phase_missing = [row["id"] for row in features if not row["phase_numbers"]]
    phase_compound = [row["id"] for row in features if len(row["phase_numbers"]) > 1]
    if phase_missing:
        warnings.append(f"features without a parseable phase: {phase_missing}")
    if phase_compound:
        warnings.append(f"features with compound phase labels: {phase_compound}")

    gap_overlap = overlap(ssot_gaps, governance_gaps)
    adr_overlap = overlap(ssot_adrs, architecture_adrs)
    expected_gap_overlap = [
        *(f"GAP-{n:03d}" for n in range(1, 15)),
        *(f"GAP-{n:03d}" for n in range(20, 31)),
    ]
    if gap_overlap != expected_gap_overlap:
        errors.append("GAP collision membership changed; review C-23 and crosswalk")
    expected_adr_overlap = [f"ADR-{n:03d}" for n in range(1, 12)]
    if adr_overlap != expected_adr_overlap:
        errors.append("ADR collision membership changed; review C-13 and crosswalk")

    crosswalk = docs["crosswalk"]
    markers = [
        "173 rows", "261 rows", "28 rows", "GAP-038", "GAP-014",
        "GAP-030", "25 exact numeric overlaps", "F-45 → F-115 → F-45",
        "24 dependency/phase inversions",
    ]
    for marker in markers:
        if marker not in crosswalk:
            errors.append(f"crosswalk missing verified inventory marker: {marker}")
    if not any("SSOT GAP-*" in line and re.search(r"\|\s*38\s*\|$", line)
               for line in crosswalk.splitlines()):
        errors.append("crosswalk SSOT GAP row count is not 38")
    if not any("GAP_REGISTER GAP-*" in line and re.search(r"\|\s*207\s*\|$", line)
               for line in crosswalk.splitlines()):
        errors.append("crosswalk governance GAP row count is not 207")
    errors.extend(local_links(root / SOURCES["crosswalk"], crosswalk, root))

    policy = docs["governance"].lower()
    policy_markers = [
        "approved_requirement", "as_built_evidence", "decision_record",
        "execution_state", "gap_or_risk", "proposal", "generated", "historical",
        "requirement maturity", "implementation", "verification",
        "release readiness", "path_level", "exact-run evidence",
    ]
    for marker in policy_markers:
        if marker.lower() not in policy:
            errors.append(f"GOVERNANCE.md missing policy marker: {marker}")
    if "IDENTIFIER_CROSSWALK.md" not in docs["index"]:
        errors.append("docs/INDEX.md does not link the identifier crosswalk")

    legacy_br = [value for value in br_ids if re.fullmatch(r"BR-\d{2}", value)]
    modern_br = [value for value in br_ids if re.fullmatch(r"BR-\d{3}", value)]
    if len(legacy_br) != 35 or len(modern_br) != 226:
        errors.append("BR spelling inventory changed; resolve C-9 before normalizing")

    counts = {
        "features": len(features_ids), "business_rules": len(br_ids),
        "journeys": len(journeys), "ssot_gaps": len(ssot_gaps),
        "governance_gaps": len(governance_gaps),
    }
    for name, expected_count in EXPECTED_COUNTS.items():
        if counts[name] != expected_count:
            errors.append(f"{name} count changed: expected {expected_count}, got {counts[name]}")

    report = {
        "schema_version": 1, "source_commit": git_head(root),
        "scope": "read-only source-derived inventory; no ID allocation or application verification",
        "inventory": {
            "counts": counts, "gap_overlap": gap_overlap, "adr_overlap": adr_overlap,
            "business_rule_legacy_two_digit": legacy_br,
            "business_rule_three_digit": modern_br,
        },
        "feature_graph": {
            "count": len(features), "unknown_dependencies": unknown,
            "cycles": cycles, "phase_inversions": [list(pair) for pair in inversions],
            "phase_missing": phase_missing, "phase_compound": phase_compound,
        },
        "warnings": warnings, "errors": errors,
    }
    if strict_graph and (cycles or inversions):
        report["errors"].append("strict graph mode: owner-gated dependency findings remain")
    return report


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--json", type=Path, help="write derived inventory JSON")
    parser.add_argument("--strict-graph", action="store_true")
    args = parser.parse_args()
    report = audit(args.root.resolve(), args.strict_graph)
    if args.json:
        args.json.parent.mkdir(parents=True, exist_ok=True)
        args.json.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(json.dumps({
        "source_commit": report.get("source_commit"),
        "counts": report.get("inventory", {}).get("counts", {}),
        "cycles": report.get("feature_graph", {}).get("cycles", []),
        "phase_inversion_count": len(report.get("feature_graph", {}).get("phase_inversions", [])),
        "warnings": report.get("warnings", []), "errors": report.get("errors", []),
    }, indent=2))
    return 1 if report.get("errors") else 0


if __name__ == "__main__":
    sys.exit(main())
