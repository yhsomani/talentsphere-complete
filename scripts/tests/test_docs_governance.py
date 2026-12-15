"""Tests for the source-derived TalentSphere documentation audit."""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from docs_governance import (  # noqa: E402
    ROOT,
    audit,
    dependency_cycles,
    duplicates,
    feature_rows,
    overlap,
    phase_inversions,
    section,
    table_ids,
    unknown_dependencies,
)

FEATURE_FIXTURE = """\
| ID | Feature | Category | P | Phase | Key dependencies |
|---|---|---|---|---|---|
| F-01 | Identity | Core | 1 | Ph0 | – |
| F-02 | Dashboard | Shell | 2 | Ph2 | F-01 |
| F-03 | Reports | Core | 3 | Ph4 | F-02 |
"""


class DocumentationGovernanceTests(unittest.TestCase):
    def test_feature_parser_preserves_ids_phases_and_dependencies(self):
        rows = feature_rows(FEATURE_FIXTURE)
        self.assertEqual([row["id"] for row in rows], ["F-01", "F-02", "F-03"])
        self.assertEqual(rows[1]["phase"], "Ph2")
        self.assertEqual(rows[1]["phase_numbers"], [2])
        self.assertEqual(rows[1]["dependencies"], ["F-01"])

    def test_compact_phase_range_keeps_both_endpoints(self):
        rows = feature_rows("| F-01 | Compound | Core | 1 | Ph2–3 | – |\n")
        self.assertEqual(rows[0]["phase_numbers"], [2, 3])

    def test_bounded_section_excludes_repeated_status_rows(self):
        source = "## Canonical register\n| J-01 | Journey |\n## Status view\n| J-01 | Partial |\n"
        content = section(source, "## Canonical register", "## Status view")
        self.assertEqual(table_ids(content, "J"), ["J-01"])

    def test_business_rule_parser_preserves_legacy_spelling(self):
        source = "| BR-01 | Old |\n| BR-02 | Old |\n| BR-036 | New |\n"
        ids = table_ids(source, "BR")
        self.assertEqual(ids, ["BR-01", "BR-02", "BR-036"])
        self.assertNotIn("BR-001", ids)

    def test_cycle_detection_finds_two_node_cycle(self):
        rows = feature_rows("| F-01 | A | Core | 1 | Ph0 | F-02 |\n| F-02 | B | Core | 1 | Ph1 | F-01 |\n")
        cycles = dependency_cycles(rows)
        self.assertEqual(cycles, [["F-01", "F-02", "F-01"]])

    def test_cycle_detection_accepts_acyclic_graph(self):
        self.assertEqual(dependency_cycles(feature_rows(FEATURE_FIXTURE)), [])

    def test_phase_ordering_uses_phase_numbers_not_row_order(self):
        rows = feature_rows("| F-01 | A | Core | 1 | Ph2 | F-02 |\n| F-02 | B | Core | 1 | Ph5 | – |\n")
        self.assertEqual(phase_inversions(rows), [("F-01", "F-02")])

    def test_compound_phase_range_is_used_for_ordering(self):
        rows = feature_rows("| F-01 | A | Core | 1 | Ph2-3 | F-02 |\n| F-02 | B | Core | 1 | Ph4 | – |\n")
        self.assertEqual(phase_inversions(rows), [("F-01", "F-02")])

    def test_unknown_dependencies_are_reported(self):
        rows = feature_rows("| F-01 | A | Core | 1 | Ph0 | F-99 |\n")
        self.assertEqual(unknown_dependencies(rows), [("F-01", "F-99")])

    def test_duplicate_ids_are_reported_without_rewriting(self):
        self.assertEqual(duplicates(["BR-01", "BR-02", "BR-01"]), ["BR-01"])

    def test_gap_numeric_overlap_does_not_collapse_sources(self):
        ssot = ["GAP-001", "GAP-002", "GAP-010"]
        governance = ["GAP-001", "GAP-010", "GAP-020"]
        self.assertEqual(overlap(ssot, governance), ["GAP-001", "GAP-010"])
        self.assertNotEqual("SSOT GAP-001", "GAP_REGISTER GAP-001")

    def test_current_repository_inventory_matches_crosswalk(self):
        if not (ROOT / "docs" / "SSOT.md").is_file():
            self.skipTest("repository files are available in GitHub Actions, not in this isolated unit-test fixture")
        report = audit(ROOT)
        self.assertEqual(report["errors"], [], msg="\n".join(report["errors"]))
        self.assertEqual(report["inventory"]["counts"], {
            "features": 173, "business_rules": 248, "journeys": 28,
            "ssot_gaps": 38, "governance_gaps": 157,
        })
        self.assertEqual(report["feature_graph"]["cycles"], [["F-45", "F-115", "F-45"]])
        self.assertEqual(len(report["feature_graph"]["phase_inversions"]), 24)


if __name__ == "__main__":
    unittest.main()
