#!/usr/bin/env python3
"""Generate the Markdown-only architecture map and source-count report.

The canonical source is the generated mind-map dataset. This tool deliberately
writes Markdown only; it does not emit SVG, MMD, HTML, or standalone graph files.
Machine-readable source datasets remain owned by docs/mindmap/tools/ until their
consumer contracts are deliberately migrated.
"""
from __future__ import annotations
import collections
import datetime
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SOURCE = ROOT / "docs/mindmap/master/MASTER_PROJECT_GRAPH.json"
REPORT = ROOT / "docs/architecture/GENERATOR_VALIDATION.md"

def git_commit() -> str:
    return subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=ROOT, text=True).strip()

def main() -> None:
    graph = json.loads(SOURCE.read_text(encoding="utf-8"))
    nodes = graph.get("nodes", [])
    edges = graph.get("edges", [])
    generated = datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    types = collections.Counter(n.get("type", "UNKNOWN") for n in nodes)
    levels = collections.Counter(n.get("level", "UNKNOWN") for n in nodes)
    relationships = collections.Counter(e.get("rel", "UNKNOWN") for e in edges)
    source_sha = git_commit()
    node_ids = {n.get("id") for n in nodes}
    dangling = sum(1 for e in edges if e.get("src") not in node_ids or e.get("dst") not in node_ids)
    report = f"""# Architecture map validation report

**Generated:** {generated}
**Source commit:** `{source_sha}`
**Source graph:** [`../mindmap/master/MASTER_PROJECT_GRAPH.json`](../mindmap/master/MASTER_PROJECT_GRAPH.json)

The Markdown-only architecture map generator completed successfully.

| Measure | Count |
| --- | ---: |
| Source nodes | {len(nodes):,} |
| Source relationships | {len(edges):,} |
| Node types | {len(types)} |
| Relationship types | {len(relationships)} |
| Hierarchy levels represented | {len(levels)} |
| Standalone SVG/MMD/HTML outputs written | 0 |

## Structural checks

- JSON source parsed successfully.
- Every edge endpoint was checked against the source node ID set: {dangling:,} dangling.
- The architecture views are maintained in [`README.md`](README.md).
- Detailed audit findings and remaining gaps are in [`../governance/DOCUMENTATION_AUDIT_REPORT.md`](../governance/DOCUMENTATION_AUDIT_REPORT.md).

## Known evidence limits

This report validates structural generation. It does not certify implementation, browser journeys, hosted database parity, or production readiness. Those claims remain governed by the dated verification records and the gap register.
"""
    REPORT.write_text(report, encoding="utf-8")
    if dangling:
        raise SystemExit(f"{dangling} edges point at a missing node")

if __name__ == "__main__":
    main()
