#!/usr/bin/env python3
"""Read-only audit of the TalentSphere blueprint: sources, IDs, coverage, feature graph."""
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
    "ssot": "SSOT.md",
    "governance": "docs/governance/GOVERNANCE.md",
    "index": "docs/INDEX.md",
    "catalogue": "docs/01-product/FEATURE_CATALOG.md",
    "traceability": "docs/05-project-management/REQUIREMENTS_TRACEABILITY.md",
    "risks": "docs/05-project-management/RISKS_AND_OPEN_DECISIONS.md",
    "general_rules": "docs/01-product/BUSINESS_RULES.md",
    "glossary": "docs/GLOSSARY.md",
    "document_registry": "docs/00-governance/DOCUMENT_REGISTRY.md",
}
# Each family is defined once, in the files of its owner. The pattern matches a
# definition (a heading or the first cell of a row), never a mention.
FAMILIES = {
    "features": ("docs/01-product/FEATURE_CATALOG.md", r"^\| ([A-Z]{3}-F\d{2}) \|"),
    "specifications": ("docs/01-product/features/*.md", r"^### ([A-Z]{3}-F\d{2})\b"),
    "domain_rules": ("docs/01-product/features/*.md", r"^\| ([A-Z]{3}-B\d{2}) \|"),
    "general_rules": (SOURCES["general_rules"], r"^\| (GEN-B\d{2}) \|"),
    "entities": ("docs/02-architecture/data/*.md", r"^### ([A-Z]{3}-E\d{2})\b"),
    "operations": ("docs/02-architecture/api/*.md", r"^\| ([A-Z]{3}-P\d{2}) \|"),
    "screens": ("docs/03-experience/screens/*.md", r"^### ([A-Z]{3}-S\d{2})\b"),
    "tasks": ("docs/05-project-management/backlog/*.md", r"^\| ([A-Z]{3}-W\d{2}) \|"),
    "risks": (SOURCES["risks"], r"^\| (RSK-\d{2}) \|"),
    "open_decisions": (SOURCES["risks"], r"^\| (OD-\d{2}) \|"),
}
# Removing the last IDs of a series leaves no hole in it, so the totals are
# pinned. Change a number here in the same change that adds an ID.
EXPECTED_COUNTS = {
    "features": 214, "specifications": 214, "domain_rules": 620, "general_rules": 51, "entities": 286,
    "operations": 1298, "screens": 405, "tasks": 670, "risks": 35,
    "open_decisions": 44,
}
POLICY_MARKERS = (
    "A specification is not permission to build",
    "The owner approves scope, R3 work and release",
    "A number is never reused or renumbered",
    "Specified, built, verified and released are four different states",
    "Human-owned specifications with Spec Kit support",
)
SSOT_MARKERS = (
    "It is not a description of any software",
    "does not by itself approve any work",
)


def section(source: str, start: str, end: str) -> str:
    left = source.find(start)
    if left < 0:
        raise ValueError(f"missing section marker: {start}")
    right = source.find(end, left + len(start))
    if right < 0:
        raise ValueError(f"missing section marker: {end}")
    return source[left:right]


def defined_ids(markdown: str, pattern: str) -> list[str]:
    return re.findall(pattern, markdown, flags=re.M)


def duplicates(values: list[str]) -> list[str]:
    seen, repeated = set(), set()
    for value in values:
        if value in seen:
            repeated.add(value)
        seen.add(value)
    return sorted(repeated)


def missing_numbers(values: list[str]) -> list[str]:
    """IDs skipped in a series. Numbers are never reused, so a hole is a deletion."""
    series: dict[str, set[int]] = {}
    for value in values:
        match = re.fullmatch(r"(.*?)(\d{2})", value)
        if match:
            series.setdefault(match.group(1), set()).add(int(match.group(2)))
    return [
        f"{prefix}{number:02d}"
        for prefix, numbers in sorted(series.items())
        for number in range(1, max(numbers) + 1) if number not in numbers
    ]


def feature_rows(markdown: str) -> list[dict[str, Any]]:
    """Catalogue rows: ID, feature, purpose, users, release, priority, depends on."""
    rows = []
    for line in markdown.splitlines():
        if not re.match(r"\| [A-Z]{3}-F\d{2} \|", line):
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        release = cells[4] if len(cells) > 4 else ""
        rows.append({
            "id": cells[0],
            "release": int(release[1]) if re.fullmatch(r"R[0-5]", release) else None,
            "dropped": release == "Dropped",
            "dependencies": re.findall(r"[A-Z]{3}-F\d{2}", cells[6]) if len(cells) > 6 else [],
        })
    return rows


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
    found: set[tuple[str, ...]] = set()

    def visit(node: str) -> None:
        state[node] = 1
        active.append(node)
        for dep in graph[node]:
            if dep not in graph:
                continue
            if state.get(dep, 0) == 0:
                visit(dep)
            elif state[dep] == 1:
                body = active[active.index(dep):]
                first = body.index(min(body))
                body = body[first:] + body[:first]
                found.add((*body, body[0]))
        active.pop()
        state[node] = 2

    for node in sorted(graph):
        if state.get(node, 0) == 0:
            visit(node)
    return [list(cycle) for cycle in sorted(found)]


def release_inversions(rows: list[dict[str, Any]]) -> list[tuple[str, str]]:
    """Features that ship before something they depend on."""
    release = {row["id"]: row["release"] for row in rows}
    return sorted({
        (row["id"], dep) for row in rows for dep in row["dependencies"]
        if row["release"] is not None and release.get(dep) is not None
        and release[dep] > row["release"]
    })



def specified_dependencies(specifications: str) -> dict[str, set[str]]:
    """The "Depends on" row of each feature specification."""
    specified: dict[str, set[str]] = {}
    feature = None
    for line in specifications.splitlines():
        if heading := re.match(r"### ([A-Z]{3}-F\d{2}) ", line):
            feature = heading.group(1)
        elif feature and line.startswith("| Depends on |"):
            specified[feature] = set(re.findall(r"[A-Z]{3}-F\d{2}", line.split("|")[2])) - {feature}
    return specified


def dependency_mismatches(
    rows: list[dict[str, Any]], specified: dict[str, set[str]]
) -> list[tuple[str, str]]:
    """Dependencies on which the catalogue and a specification disagree.

    Every catalogue dependency must be named by the specification. The
    catalogue may leave out a specified one only when it ships later or would
    close a cycle.
    """
    by_id = {row["id"]: row for row in rows}

    def reaches(start: str, goal: str) -> bool:
        seen, todo = set(), [start]
        while todo:
            node = todo.pop()
            if node == goal:
                return True
            if node not in seen and node in by_id:
                seen.add(node)
                todo.extend(by_id[node]["dependencies"])
        return False

    found = []
    for feature, deps in specified.items():
        if feature not in by_id:
            continue
        row, listed = by_id[feature], set(by_id[feature]["dependencies"])
        found += [(feature, dep) for dep in listed - deps]
        for dep in deps - listed:
            release = by_id.get(dep, {}).get("release")
            if row["release"] is None or release is None or release > row["release"]:
                continue
            if not reaches(dep, feature):
                found.append((feature, dep))
    return sorted(found)


def glossary_terms(markdown: str) -> list[str]:
    """Read only canonical terms from the glossary's Term / Meaning table."""
    terms: list[str] = []
    active = False
    for line in markdown.splitlines():
        if line.strip() == "| Term | Meaning |":
            active = True
            continue
        if not active:
            continue
        if not line.startswith("|"):
            break
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if len(cells) >= 2 and cells[0].lower() != "term" and not set(cells[0]) <= {"-", " "}:
            terms.append(cells[0])
    return terms


def missing_controlled_terms(markdown: str) -> list[str]:
    """Ensure both sides of every controlled distinction are defined in the glossary."""
    known = {re.sub(r"\s+", " ", term.casefold()).strip() for term in glossary_terms(markdown)}
    marker = "## Controlled terminology"
    start = markdown.find(marker)
    if start < 0:
        return [f"missing section: {marker}"]
    missing: set[str] = set()
    for line in markdown[start + len(marker):].splitlines():
        if line.startswith("## ") or line.startswith("### "):
            break
        if not line.startswith("|"):
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if (len(cells) < 2 or cells[0].lower().startswith("concepts that")
                or not set(cells[0]) - {"-", " "}):
            continue
        for term in re.split(r"\s*/\s*", cells[0]):
            normalized = re.sub(r"\s+", " ", term.casefold()).strip()
            if normalized and normalized not in known:
                missing.add(term)
    return sorted(missing, key=str.casefold)


def business_rule_definitions(root: Path) -> list[tuple[str, str, str]]:
    """Return (ID, normalized rule text, source path) from canonical rule owners."""
    paths = [root / SOURCES["general_rules"], *sorted((root / "docs/01-product/features").glob("*.md"))]
    definitions: list[tuple[str, str, str]] = []
    pattern = re.compile(r"^\|\s*((?:GEN|[A-Z]{3})-B\d{2})\s*\|\s*([^|]+?)\s*\|", re.M)
    for path in paths:
        if not path.is_file():
            continue
        for match in pattern.finditer(path.read_text(encoding="utf-8")):
            rule_text = re.sub(r"\s+", " ", match.group(2).strip().casefold())
            rule_text = re.sub(r"[^\w ]+", "", rule_text).strip()
            definitions.append((match.group(1), rule_text, path.relative_to(root).as_posix()))
    return definitions


def duplicate_rule_text_candidates(definitions: list[tuple[str, str, str]]) -> list[dict[str, Any]]:
    """Find exact normalized duplicate rule text; humans decide semantic equivalence."""
    by_text: dict[str, list[dict[str, str]]] = {}
    for identifier, text, source in definitions:
        if text:
            by_text.setdefault(text, []).append({"id": identifier, "source": source})
    return [
        {"text": text, "definitions": entries}
        for text, entries in sorted(by_text.items())
        if len(entries) > 1
    ]


def requirement_completeness(root: Path) -> dict[str, Any]:
    """Screen feature specs for a requirement, acceptance row and linked test per feature."""
    findings: list[dict[str, str]] = []
    totals = {"features": 0, "with_requirements": 0, "with_acceptance": 0, "with_test_links": 0}
    heading = re.compile(r"^### ([A-Z]{3}-F\d{2})\b", re.M)
    for path in sorted((root / "docs/01-product/features").glob("*.md")):
        try:
            content = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError):
            continue
        matches = list(heading.finditer(content))
        for index, match in enumerate(matches):
            feature_id = match.group(1)
            end = matches[index + 1].start() if index + 1 < len(matches) else len(content)
            section_text = content[match.start():end]
            totals["features"] += 1
            requirements = re.findall(rf"^\|\s*{re.escape(feature_id)}\.R\d+\s*\|", section_text, re.M)
            acceptance_rows = [
                line for line in section_text.splitlines()
                if re.match(rf"^\|\s*{re.escape(feature_id)}\.A\d+\s*\|", line)
            ]
            if requirements:
                totals["with_requirements"] += 1
            else:
                findings.append({"feature": feature_id, "issue": "no feature requirement (.R) rows"})
            if acceptance_rows:
                totals["with_acceptance"] += 1
            else:
                findings.append({"feature": feature_id, "issue": "no acceptance criterion (.A) rows"})
            missing_tests = [
                line.strip() for line in acceptance_rows
                if not re.search(rf"\b{re.escape(feature_id)}\.T\d+\b", line)
            ]
            if acceptance_rows and not missing_tests:
                totals["with_test_links"] += 1
            for line in missing_tests:
                findings.append({
                    "feature": feature_id,
                    "issue": f"acceptance criterion has no feature test reference: {line[:180]}",
                })
    return {"counts": totals, "findings": findings}

def git_head(root: Path) -> str:
    try:
        return subprocess.run(
            ["git", "rev-parse", "HEAD"], cwd=root, check=True,
            capture_output=True, text=True, timeout=5,
        ).stdout.strip()
    except (OSError, subprocess.SubprocessError):
        return "unknown"


def read_family(root: Path, location: str) -> str:
    return "\n".join(
        path.read_text(encoding="utf-8") for path in sorted(root.glob(location))
    )


def audit(root: Path) -> dict[str, Any]:
    errors: list[str] = []
    docs: dict[str, str] = {}
    for key, relative in SOURCES.items():
        try:
            docs[key] = (root / relative).read_text(encoding="utf-8")
        except FileNotFoundError:
            errors.append(f"missing canonical source: {relative}")
        except (OSError, UnicodeError) as exc:
            errors.append(f"cannot read {relative}: {exc}")
    if errors:
        return {"schema_version": 2, "source_commit": git_head(root), "errors": errors}

    inventories = {
        name: defined_ids(read_family(root, location), pattern)
        for name, (location, pattern) in FAMILIES.items()
    }
    counts = {name: len(values) for name, values in inventories.items()}
    for name, values in inventories.items():
        if repeated := duplicates(values):
            errors.append(f"duplicate IDs in {name}: {repeated}")
        # General rule IDs are intentionally grouped by topic, so numeric gaps
        # do not imply a deleted rule in that family.
        if name != "general_rules":
            if holes := missing_numbers(values):
                errors.append(f"IDs missing from {name}: {holes}")
        if counts[name] != EXPECTED_COUNTS[name]:
            errors.append(
                f"{name} count changed: expected {EXPECTED_COUNTS[name]}, got {counts[name]}"
            )

    warnings: list[str] = []
    rule_definitions = business_rule_definitions(root)
    rule_ids = [item[0] for item in rule_definitions]
    if repeated := duplicates(rule_ids):
        errors.append(f"duplicate business rule definitions across canonical owners: {repeated}")
    duplicate_rule_texts = duplicate_rule_text_candidates(rule_definitions)
    for candidate in duplicate_rule_texts:
        warnings.append(
            "exact duplicate business-rule wording requires human review: "
            + ", ".join(item["id"] for item in candidate["definitions"])
        )

    terms = glossary_terms(docs["glossary"])
    normalized_terms = [re.sub(r"\s+", " ", term.casefold()).strip() for term in terms]
    glossary_term_duplicates = duplicates(normalized_terms)
    if glossary_term_duplicates:
        errors.append(f"duplicate canonical glossary terms: {glossary_term_duplicates}")
    missing_terms = missing_controlled_terms(docs["glossary"])
    if missing_terms:
        errors.append(f"controlled terminology references terms missing from glossary: {missing_terms}")

    requirement_quality = requirement_completeness(root)
    for finding in requirement_quality["findings"]:
        warnings.append(f"{finding['feature']}: {finding['issue']}")

    features = set(inventories["features"])
    specified = set(inventories["specifications"])
    if features != specified:
        errors.append(
            f"catalogue and specifications differ: {sorted(features ^ specified)}"
        )
    try:
        matrix = section(docs["traceability"], "## 5. Matrix", "## 6. ")
        traced = [
            value for line in matrix.splitlines() if line.startswith("|")
            for value in re.findall(r"[A-Z]{3}-F\d{2}", line.split("|")[1])
        ]
        if repeated := duplicates(traced):
            errors.append(f"features traced twice: {repeated}")
        if features != set(traced):
            errors.append(
                f"catalogue and traceability matrix differ: {sorted(features ^ set(traced))}"
            )
    except ValueError as exc:
        errors.append(str(exc))
    for name in ("screens", "tasks"):
        text = read_family(root, FAMILIES[name][0])
        if absent := sorted(value for value in features if value not in text):
            errors.append(f"features without {name}: {absent}")

    rows = feature_rows(docs["catalogue"])
    unknown = unknown_dependencies(rows)
    if mismatched := dependency_mismatches(
        rows, specified_dependencies(read_family(root, FAMILIES["specifications"][0]))
    ):
        errors.append(f"catalogue dependencies differ from specifications: {mismatched}")
    cycles = dependency_cycles(rows)
    inversions = release_inversions(rows)
    unreleased = [row["id"] for row in rows if row["release"] is None and not row["dropped"]]
    if unknown:
        errors.append(f"unknown feature dependencies: {unknown}")
    if cycles:
        errors.append(f"feature dependency cycles: {cycles}")
    if inversions:
        errors.append(f"features released before a dependency: {inversions}")
    if unreleased:
        errors.append(f"features without a valid release: {unreleased}")

    for name, key, markers in (
        ("GOVERNANCE.md", "governance", POLICY_MARKERS), ("SSOT.md", "ssot", SSOT_MARKERS),
    ):
        for marker in markers:
            if marker not in docs[key]:
                errors.append(f"{name} missing policy marker: {marker}")
    if "](../SSOT.md)" not in docs["index"]:
        errors.append("docs/INDEX.md does not link SSOT.md")

    return {
        "schema_version": 3, "source_commit": git_head(root),
        "scope": (
            "read-only inventory of the blueprint: owned IDs, feature mapping, dependency graph, "
            "business-rule duplication candidates, glossary terminology and requirement/acceptance/test "
            "structure; proves nothing about software or semantic completeness"
        ),
        "counts": counts,
        "feature_graph": {
            "unknown_dependencies": unknown, "cycles": cycles,
            "release_inversions": inversions,
        },
        "documentation_quality": {
            "business_rule_definitions": len(rule_definitions),
            "duplicate_rule_text_candidates": duplicate_rule_texts,
            "glossary_terms": len(terms),
            "glossary_term_duplicates": glossary_term_duplicates,
            "controlled_terms_missing_from_glossary": missing_terms,
            "requirement_completeness": requirement_quality,
        },
        "warnings": warnings,
        "errors": errors,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--json", type=Path, help="write the report as JSON")
    args = parser.parse_args()
    report = audit(args.root.resolve())
    text = json.dumps(report, indent=2, sort_keys=True)
    if args.json:
        args.json.parent.mkdir(parents=True, exist_ok=True)
        args.json.write_text(text + "\n", encoding="utf-8")
    print(text)
    return 1 if report["errors"] else 0


if __name__ == "__main__":
    sys.exit(main())
