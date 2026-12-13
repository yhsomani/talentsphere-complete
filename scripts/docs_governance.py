#!/usr/bin/env python3
"""Read-only, source-derived TalentSphere documentation governance audit."""
from __future__ import annotations

import argparse
import csv
import io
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
    "id_ledger": "docs/mindmap/master/ID_LEDGER.json",
    "traceability_matrix": "docs/mindmap/quality/TRACEABILITY_MATRIX.csv",
    "execution_results": "docs/mindmap/quality/EXECUTION_RESULTS.json",
    "feature_catalog": "docs/mindmap/catalog/FEATURE_CATALOG.md",
}
EXPECTED_COUNTS = {
    "features": 173, "business_rules": 248, "journeys": 28,
    "ssot_gaps": 38, "governance_gaps": 143,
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
        phase = cells[4]
        phases = [int(value) for value in re.findall(r"\d+", phase)]
        if not phases:
            phase_kind = "missing"
        elif "/" in phase:
            phase_kind = "slash_multi"
        elif "+" in phase:
            phase_kind = "open_ended"
        elif re.search(r"[-–]", phase):
            phase_kind = "range"
        elif len(phases) == 1:
            phase_kind = "single"
        else:
            phase_kind = "compound_unknown"
        rows.append({
            "id": cells[0],
            "phase": phase,
            "phase_numbers": phases,
            "phase_kind": phase_kind,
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
    """Find prerequisites scheduled later than the dependent's earliest phase.

    Slash-separated phase labels are ambiguous (alternative vs. multi-stage)
    and are excluded from automatic ordering judgments until their meaning is
    owner-defined. Ranges and open-ended labels use their earliest phase.
    """
    by_id = {row["id"]: row for row in rows}
    result = set()
    for row in rows:
        own = row["phase_numbers"]
        if not own or row["phase_kind"] == "slash_multi":
            continue
        for dep in row["dependencies"]:
            prereq = by_id.get(dep)
            if not prereq or not prereq["phase_numbers"]:
                continue
            if prereq["phase_kind"] == "slash_multi":
                continue
            if min(prereq["phase_numbers"]) > min(own):
                result.add((row["id"], dep))
    return sorted(result, key=lambda pair: (id_key(pair[0]), id_key(pair[1])))


def phase_order_ambiguities(rows: list[dict[str, Any]]) -> list[tuple[str, str]]:
    """Return dependency edges whose slash-multi phase semantics need owner clarification."""
    by_id = {row["id"]: row for row in rows}
    result = set()
    for row in rows:
        for dep in row["dependencies"]:
            prereq = by_id.get(dep)
            if row["phase_kind"] == "slash_multi" or (
                prereq and prereq["phase_kind"] == "slash_multi"
            ):
                result.add((row["id"], dep))
    return sorted(result, key=lambda pair: (id_key(pair[0]), id_key(pair[1])))


TRACEABILITY_ID_FIELDS = {
    "journey_ids": "JOUR",
    "feature_id": "FEAT",
    "screen_ids": "SCR",
    "component_ids": "COMP",
    "interaction_ids": "INT",
    "api_id": "API",
    "rule_ids": "RULE",
    "service_ids": "SVC",
    "db_ids": "DB",
    "test_ids": "TEST",
}


def traceability_reference_report(matrix_text: str, ledger_data: dict[str, Any]) -> dict[str, Any]:
    """Check generated traceability references against the existing stable ID ledger."""
    reader = csv.DictReader(io.StringIO(matrix_text))
    fields = reader.fieldnames or []
    missing_columns = sorted(set(TRACEABILITY_ID_FIELDS) - set(fields))
    if missing_columns:
        return {
            "rows": 0,
            "reference_count": 0,
            "field_counts": {},
            "missing_columns": missing_columns,
            "missing": [],
            "invalid_tokens": [],
            "type_mismatches": [],
            "ledger_duplicate_ids": [],
            "ledger_id_count": 0,
            "has_requirement_acceptance_columns": False,
        }

    ids_object = ledger_data.get("ids")
    if not isinstance(ids_object, dict):
        raise ValueError("ID_LEDGER.json must contain an 'ids' object")
    ledger_values = [value for value in ids_object.values() if isinstance(value, str)]
    ledger_set = set(ledger_values)
    ledger_duplicate_ids = duplicates(ledger_values)
    field_counts = {field: 0 for field in TRACEABILITY_ID_FIELDS}
    missing, invalid_tokens, type_mismatches = [], [], []
    rows = 0

    for row_number, row in enumerate(reader, start=2):
        rows += 1
        for field, expected_prefix in TRACEABILITY_ID_FIELDS.items():
            value = row.get(field) or ""
            for token in (part.strip() for part in value.split(";")):
                if not token:
                    continue
                if not re.fullmatch(r"[A-Z]+-\d+", token):
                    invalid_tokens.append({"row": row_number, "field": field, "value": token})
                    continue
                field_counts[field] += 1
                if token not in ledger_set:
                    missing.append({"row": row_number, "field": field, "id": token})
                actual_prefix = token.split("-", 1)[0]
                if actual_prefix != expected_prefix:
                    type_mismatches.append({
                        "row": row_number,
                        "field": field,
                        "id": token,
                        "expected_prefix": expected_prefix,
                    })

    has_requirement_acceptance_columns = any(
        re.search(r"requirement|acceptance", field, re.I) for field in fields
    )
    return {
        "rows": rows,
        "reference_count": sum(field_counts.values()),
        "field_counts": field_counts,
        "missing_columns": missing_columns,
        "missing": missing,
        "invalid_tokens": invalid_tokens,
        "type_mismatches": type_mismatches,
        "ledger_duplicate_ids": ledger_duplicate_ids,
        "ledger_id_count": len(ledger_set),
        "has_requirement_acceptance_columns": has_requirement_acceptance_columns,
    }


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
            docs["ssot"], "### 24.1 Resolved Gaps", "### 24.3 Schema Gaps"
        ), "GAP")
        ssot_adrs = table_ids(section(
            docs["ssot"], "### 12.12 Architecture decisions — Refined",
            "### 12.13 Aura Design System"
        ), "ADR")
        architecture_adrs_all = table_ids(section(
            docs["architecture"], "## 26. Decision register",
            "## 27. Agent quick reference"
        ), "ADR")
        architecture_adrs = [
            value for value in architecture_adrs_all
            if 1 <= int(value.split("-")[1]) <= 11
        ]
        decisions = re.findall(
            r"^#{2,3}\s+(ADR-\d{3})\b", docs["decisions"], flags=re.M
        )
        governance_gaps = table_ids(docs["gaps"], "GAP")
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
                           *(f"BR-{n:03d}" for n in range(36, 249))],
        "journeys": [f"J-{n:02d}" for n in range(1, 29)],
        "ssot_gaps": [f"GAP-{n:03d}" for n in range(1, 39)],
        "governance_gaps": [f"GAP-{n:03d}" for n in (
            *range(1, 15), *range(20, 31), *range(40, 47), *range(50, 56),
            *range(60, 68), *range(70, 73), *range(80, 86), *range(90, 92),
            *range(100, 105), *range(110, 114), *range(200, 277)
        )],
        "ssot_adrs": [f"ADR-{n:03d}" for n in range(1, 14)],
        "architecture_adrs": [f"ADR-{n:03d}" for n in range(1, 12)],
        "detailed_decisions": [f"ADR-{n:03d}" for n in range(15, 50)],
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
    phase_missing = [row["id"] for row in features if row["phase_kind"] == "missing"]
    phase_ranges = [row["id"] for row in features if row["phase_kind"] == "range"]
    phase_slash_multi = [row["id"] for row in features if row["phase_kind"] == "slash_multi"]
    phase_open_ended = [row["id"] for row in features if row["phase_kind"] == "open_ended"]
    phase_unknown_compound = [row["id"] for row in features if row["phase_kind"] == "compound_unknown"]
    phase_ambiguities = phase_order_ambiguities(features)
    if phase_missing:
        warnings.append(f"features without a parseable phase: {phase_missing}")
    if phase_ranges:
        warnings.append(f"features with phase ranges; earliest phase used for dependency ordering: {phase_ranges}")
    if phase_slash_multi:
        warnings.append(f"features with slash-separated phase labels; dependency ordering is not inferred: {phase_slash_multi}")
    if phase_open_ended:
        warnings.append(f"features with open-ended phase labels; earliest phase used for dependency ordering: {phase_open_ended}")
    if phase_unknown_compound:
        warnings.append(f"features with unclassified compound phase labels: {phase_unknown_compound}")
    if phase_ambiguities:
        warnings.append(f"dependency edges with slash-phase ordering ambiguity: {phase_ambiguities}")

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

    try:
        ledger_data = json.loads(docs["id_ledger"])
        traceability_report = traceability_reference_report(
            docs["traceability_matrix"], ledger_data
        )
        execution_data = json.loads(docs["execution_results"])
    except (json.JSONDecodeError, ValueError) as exc:
        errors.append(f"invalid generated traceability input: {exc}")
        traceability_report = {
            "rows": 0, "reference_count": 0, "field_counts": {},
            "missing_columns": [], "missing": [], "invalid_tokens": [],
            "type_mismatches": [], "ledger_duplicate_ids": [],
            "ledger_id_count": 0, "has_requirement_acceptance_columns": False,
        }
        execution_data = {}

    if traceability_report["missing_columns"]:
        errors.append(
            "traceability matrix is missing ID-bearing columns: "
            + ", ".join(traceability_report["missing_columns"])
        )
    if traceability_report["missing"]:
        errors.append(
            "traceability matrix contains IDs absent from ID_LEDGER.json: "
            + str(traceability_report["missing"][:20])
        )
    if traceability_report["invalid_tokens"]:
        errors.append(
            "traceability matrix contains malformed ID-field values: "
            + str(traceability_report["invalid_tokens"][:20])
        )
    if traceability_report["type_mismatches"]:
        errors.append(
            "traceability matrix has identifier-type mismatches: "
            + str(traceability_report["type_mismatches"][:20])
        )
    if traceability_report["ledger_duplicate_ids"]:
        errors.append(
            "ID_LEDGER.json assigns duplicate stable IDs: "
            + str(traceability_report["ledger_duplicate_ids"][:20])
        )
    if (
        traceability_report["rows"] != 305
        or traceability_report["reference_count"] != 3787
        or traceability_report["ledger_id_count"] != 9497
    ):
        errors.append(
            "generated traceability inventory changed; refresh its documented snapshot "
            "and crosswalk after checking the generator"
        )
    if not traceability_report["has_requirement_acceptance_columns"]:
        warnings.append(
            "generated traceability matrix has no functional-requirement or acceptance-criterion columns; "
            "it cannot prove requirement-to-acceptance coverage"
        )

    current_commit = git_head(root)
    execution_commit = execution_data.get("commit")
    if execution_commit and current_commit != execution_commit:
        warnings.append(
            f"generated execution evidence is historical at {execution_commit}; "
            f"it does not certify current source {current_commit}"
        )
    catalog_header = docs["feature_catalog"].splitlines()[:6]
    catalog_source_commit = None
    for line in catalog_header:
        match = re.search(r"generated from source .* at commit `([0-9a-f]{7,40})`", line)
        if match:
            catalog_source_commit = match.group(1)
            break
    if catalog_source_commit and not current_commit.startswith(catalog_source_commit):
        warnings.append(
            f"generated feature catalog is based on {catalog_source_commit}; "
            f"current source is {current_commit}"
        )

    crosswalk = docs["crosswalk"]
    markers = [
        "173 rows", "248 rows", "28 rows", "GAP-038", "GAP-014",
        "GAP-030", "25 exact numeric overlaps", "F-45 → F-115 → F-45",
        "24 dependency/phase inversions", "ADR-049", "ADR-050",
        "305 data rows", "3,787 identifier references", "9,497 unique IDs",
        "five bounded ranges", "four slash-multi labels", "five open-ended labels",
        "F-11 → F-12", "F-44 → F-11", "F-64 → F-12", "F-65 → F-64", "F-80 → F-12",
        "no functional-requirement", "acceptance-criterion", "e2fac96",
    ]
    for marker in markers:
        if marker.casefold() not in crosswalk.casefold():
            errors.append(f"crosswalk missing verified inventory marker: {marker}")
    if not any("SSOT GAP-*" in line and re.search(r"\|\s*38\s*\|$", line)
               for line in crosswalk.splitlines()):
        errors.append("crosswalk SSOT GAP row count is not 38")
    if not any("GAP_REGISTER GAP-*" in line and re.search(r"\|\s*143\s*\|$", line)
               for line in crosswalk.splitlines()):
        errors.append("crosswalk governance GAP row count is not 143")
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
    if len(legacy_br) != 35 or len(modern_br) != 213:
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
            "detailed_decisions": decisions,
            "business_rule_legacy_two_digit": legacy_br,
            "business_rule_three_digit": modern_br,
        },
        "feature_graph": {
            "count": len(features), "unknown_dependencies": unknown,
            "cycles": cycles, "phase_inversions": [list(pair) for pair in inversions],
            "phase_missing": phase_missing, "phase_ranges": phase_ranges,
            "phase_slash_multi": phase_slash_multi, "phase_open_ended": phase_open_ended,
            "phase_unknown_compound": phase_unknown_compound,
            "phase_order_ambiguities": [list(pair) for pair in phase_ambiguities],
        },
        "traceability": {
            **traceability_report,
            "execution_commit": execution_commit,
            "execution_date": execution_data.get("date"),
            "catalog_source_commit": catalog_source_commit,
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
        "traceability": {
            "rows": report.get("traceability", {}).get("rows"),
            "references": report.get("traceability", {}).get("reference_count"),
            "ledger_ids": report.get("traceability", {}).get("ledger_id_count"),
            "missing": len(report.get("traceability", {}).get("missing", [])),
            "invalid_tokens": len(report.get("traceability", {}).get("invalid_tokens", [])),
            "type_mismatches": len(report.get("traceability", {}).get("type_mismatches", [])),
            "has_requirement_acceptance_columns": report.get("traceability", {}).get("has_requirement_acceptance_columns"),
            "execution_commit": report.get("traceability", {}).get("execution_commit"),
            "catalog_source_commit": report.get("traceability", {}).get("catalog_source_commit"),
        },
        "warnings": report.get("warnings", []), "errors": report.get("errors", []),
    }, indent=2))
    return 1 if report.get("errors") else 0


if __name__ == "__main__":
    sys.exit(main())
