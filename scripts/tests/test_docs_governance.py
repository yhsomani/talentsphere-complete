"""Tests for the source-derived TalentSphere documentation governance audit.

Run with:
    python -m unittest discover -s scripts/tests -p "test_docs_governance.py" -v
"""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from docs_governance import (  # noqa: E402
    compute_overlap,
    find_dependency_cycles,
    find_duplicates,
    find_phase_inversions,
    find_unknown_dependencies,
    parse_feature_registry,
    parse_table_ids,
)


FEATURE_FIXTURE = """| ID | Feature | Category | P | Phase | Key dependencies |
|---|---|---|---|---|---|
| F-01 | Identity | Core | 1 | Ph0 | – |
| F-02 | Dashboard | Shell | 2 | Ph2 | F-01 |
| F-03 | Reports | Core | 3 | Ph4 | F-02 |
"""

BUSINESS_RULE_FIXTURE = """| ID | Rule |
|---|---|
| BR-01 | First legacy label |
| BR-02 | Second legacy label |
| BR-036 | Three digit label |
"""

class DocumentationGovernanceTests(unittest.TestCase):
    def test_feature_parser_preserves_ids_phases_and_dependencies(self):
        rows = parse_feature_registry(FEATURE_FIXTURE)
        self.assertEqual([row["id"] for row in rows], ["F-01", "F-02", "F-03"])
        self.assertEqual(rows[1]["phase"], "Ph2")
        self.assertEqual(rows[1]["dependencies"], ["F-01"])

    def test_business_rule_parser_does_not_zero_pad_legacy_ids(self):
        ids = parse_table_ids(BUSINESS_RULE_FIXTURE, "BR")
        self.assertEqual(ids, ["BR-01", "BR-02", "BR-036"])
        self.assertNotIn("BR-001", ids)

    def test_dependency_cycle_detection_finds_a_two_node_cycle(self):
        rows = parse_feature_registry(
            """\
| F-01 | Alpha | Core | 1 | Ph0 | F-02 |
| F-02 | Beta | Core | 1 | Ph1 | F-01 |
"""
        )
        cycles = find_dependency_cycles(rows)
        self.assertEqual(len(cycles), 1)
        self.assertEqual(set(cycles[0]), {"F-01", "F-02"})
        self.assertEqual(cycles[0][0], cycles[0][-1])

    def test_dependency_cycle_detection_accepts_acyclic_graph(self):
        rows = parse_feature_registry(FEATURE_FIXTURE)
        self.assertEqual(find_dependency_cycles(rows), [])

    def test_phase_ordering_uses_phase_numbers_not_row_order(self):
        rows = parse_feature_registry(
            """\
| F-01 | Early item | Core | 1 | Ph2 | F-02 |
| F-02 | Later prerequisite | Core | 1 | Ph5 | – |
"""
        )
        inversions = find_phase_inversions(rows)
        self.assertEqual(inversions, [("F-01", "F-02")])

    def test_compound_phases_are_compared_by_their_declared_range(self):
        rows = parse_feature_registry(
            """\
| F-01 | Compound | Core | 1 | Ph2-3 | F-02 |
| F-02 | Prerequisite | Core | 1 | Ph4 | – |
"""
        )
        self.assertEqual(find_phase_inversions(rows), [("F-01", "F-02")])

    def test_unknown_dependencies_are_reported(self):
        rows = parse_feature_registry(
            """\
| F-01 | Alpha | Core | 1 | Ph0 | F-99 |
"""
        )
        self.assertEqual(find_unknown_dependencies(rows), [("F-01", "F-99")])

    def test_duplicate_ids_are_detected_without_rewriting_them(self):
        self.assertEqual(find_duplicates(["BR-01", "BR-02", "BR-01"]), ["BR-01"])

    def test_overlapping_numbers_remain_source_scoped(self):
        ssot = ["GAP-001", "GAP-002", "GAP-010"]
        governance = ["GAP-001", "GAP-010", "GAP-020"]
        self.assertEqual(compute_overlap(ssot, governance), ["GAP-001", "GAP-010"])
        self.assertNotEqual("SSOT GAP-001", "GAP_REGISTER GAP-001")


if __name__ == "__main__":
    unittest.main()
