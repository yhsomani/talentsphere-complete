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
}
# Each family is defined once, in the files of its owner. The pattern matches a
# definition (a heading or the first cell of a row), never a mention.
FAMILIES = {
    "features": ("docs/01-product/FEATURE_CATALOG.md", r"^\| ([A-Z]{3}-F\d{2}) \|"),
    "specifications": ("docs/01-product/features/*.md", r"^### ([A-Z]{3}-F\d{2})\b"),
    "domain_rules": ("docs/01-product/features/*.md", r"^\| ([A-Z]{3}-B\d{2}) \|"),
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
    "features": 214, "specifications": 214, "domain_rules": 620, "entities": 286,
    "operations": 1298, "screens": 405, "tasks": 670, "risks": 34,
    "open_decisions": 43,
}
POLICY_MARKERS = (
    "A specification is not permission to build",
    "The owner approves scope, R3 work and release",
    "A number is never reused or renumbered",
    "Specified, built, verified and released are four different states",
    "Documentation is authored by hand (no generators)",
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
        if holes := missing_numbers(values):
            errors.append(f"IDs missing from {name}: {holes}")
        if counts[name] != EXPECTED_COUNTS[name]:
            errors.append(
                f"{name} count changed: expected {EXPECTED_COUNTS[name]}, got {counts[name]}"
            )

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
        "schema_version": 2, "source_commit": git_head(root),
        "scope": "read-only inventory of the blueprint; proves nothing about software",
        "counts": counts,
        "feature_graph": {
            "unknown_dependencies": unknown, "cycles": cycles,
            "release_inversions": inversions,
        },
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
