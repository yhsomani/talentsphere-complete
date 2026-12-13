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
    phase_order_ambiguities,
    section,
    table_ids,
    traceability_reference_report,
    unknown_dependencies,
)

TRACEABILITY_HEADER = "journey_ids,feature_id,screen_ids,component_ids,interaction_ids,api_id,api,rule_ids,service_ids,db_ids,test_ids"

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

    def test_dependency_order_uses_earliest_phase_in_a_range(self):
        rows = feature_rows(
            "| F-01 | Dependent | Core | 1 | Ph2–3 | F-02 |" + chr(10)
            + "| F-02 | Prerequisite | Core | 1 | Ph3 | – |" + chr(10)
        )
        self.assertEqual(rows[0]["phase_kind"], "range")
        self.assertEqual(phase_inversions(rows), [("F-01", "F-02")])

    def test_slash_multi_phase_edges_are_marked_ambiguous_not_guessed(self):
        rows = feature_rows(
            "| F-01 | Dependent | Core | 1 | Ph1/Ph4 | F-02 |" + chr(10)
            + "| F-02 | Prerequisite | Core | 1 | Ph2 | – |" + chr(10)
        )
        self.assertEqual(rows[0]["phase_kind"], "slash_multi")
        self.assertEqual(phase_inversions(rows), [])
        self.assertEqual(phase_order_ambiguities(rows), [("F-01", "F-02")])

    def test_open_ended_phase_is_classified(self):
        rows = feature_rows("| F-01 | Platform | Core | 1 | Ph2+ | – |" + chr(10))
        self.assertEqual(rows[0]["phase_kind"], "open_ended")
        self.assertEqual(rows[0]["phase_numbers"], [2])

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

    def test_traceability_matrix_references_resolve_to_unique_stable_ids(self):
        header = TRACEABILITY_HEADER + ",status,confidence,durability"
        row = [
            "JOUR-001", "FEAT-001", "SCR-001", "COMP-001", "INT-001",
            "API-001", "GET /health", "RULE-001", "SVC-001", "DB-001",
            "TEST-001", "IMPLEMENTED", "HIGH", "durable",
        ]
        matrix = header + chr(10) + ",".join(row) + chr(10)
        ledger = {"ids": {f"key-{prefix}": f"{prefix}-001" for prefix in (
            "JOUR", "FEAT", "SCR", "COMP", "INT", "API", "RULE", "SVC", "DB", "TEST"
        )}}
        report = traceability_reference_report(matrix, ledger)
        self.assertEqual(report["rows"], 1)
        self.assertEqual(report["reference_count"], 10)
        self.assertEqual(report["invalid_tokens"], [])
        self.assertEqual(report["missing"], [])
        self.assertEqual(report["type_mismatches"], [])
        self.assertEqual(report["ledger_duplicate_ids"], [])
        self.assertFalse(report["has_requirement_acceptance_columns"])

    def test_traceability_matrix_rejects_unknown_ledger_reference(self):
        matrix = TRACEABILITY_HEADER + chr(10) + ",".join(
            ["", "FEAT-404", "", "", "", "", "", "", "", "", "TEST-001"]
        ) + chr(10)
        ledger = {"ids": {"feature": "FEAT-001", "test": "TEST-001"}}
        report = traceability_reference_report(matrix, ledger)
        self.assertEqual(report["missing"], [{"row": 2, "field": "feature_id", "id": "FEAT-404"}])

    def test_traceability_matrix_rejects_wrong_identifier_type(self):
        matrix = TRACEABILITY_HEADER + chr(10) + ",".join(
            ["", "TEST-001", "", "", "", "", "", "", "", "", "FEAT-001"]
        ) + chr(10)
        ledger = {"ids": {"test": "TEST-001", "feature": "FEAT-001"}}
        report = traceability_reference_report(matrix, ledger)
        self.assertEqual(report["type_mismatches"], [
            {"row": 2, "field": "feature_id", "id": "TEST-001", "expected_prefix": "FEAT"},
            {"row": 2, "field": "test_ids", "id": "FEAT-001", "expected_prefix": "TEST"},
        ])

    def test_traceability_matrix_flags_duplicate_id_ledger_entries(self):
        matrix = TRACEABILITY_HEADER + chr(10) + ",".join(
            ["", "FEAT-001", "", "", "", "", "", "", "", "", ""]
        ) + chr(10)
        ledger = {"ids": {"first": "FEAT-001", "second": "FEAT-001"}}
        report = traceability_reference_report(matrix, ledger)
        self.assertEqual(report["ledger_duplicate_ids"], ["FEAT-001"])

    def test_traceability_matrix_rejects_malformed_id_field_values(self):
        matrix = TRACEABILITY_HEADER + chr(10) + ",".join(
            ["", "FEAT-ABC", "", "", "", "", "", "", "", "", ""]
        ) + chr(10)
        ledger = {"ids": {}}
        report = traceability_reference_report(matrix, ledger)
        self.assertEqual(report["invalid_tokens"], [
            {"row": 2, "field": "feature_id", "value": "FEAT-ABC"}
        ])

    def test_traceability_matrix_detects_requirement_acceptance_columns(self):
        header = TRACEABILITY_HEADER + ",acceptance_criteria_ids"
        row = ",".join(["", "FEAT-001", "", "", "", "", "", "", "", "", "", "AC-001"])
        matrix = header + chr(10) + row + chr(10)
        ledger = {"ids": {"feature": "FEAT-001", "criterion": "AC-001"}}
        report = traceability_reference_report(matrix, ledger)
        self.assertTrue(report["has_requirement_acceptance_columns"])

    def test_traceability_matrix_does_not_claim_acceptance_coverage(self):
        matrix = TRACEABILITY_HEADER + chr(10) + ",".join(
            ["", "FEAT-001", "", "", "", "", "", "", "", "", "TEST-001"]
        ) + chr(10)
        ledger = {"ids": {"feature": "FEAT-001", "test": "TEST-001"}}
        report = traceability_reference_report(matrix, ledger)
        self.assertFalse(report["has_requirement_acceptance_columns"])

    def test_current_repository_inventory_matches_crosswalk(self):
        if not (ROOT / "docs" / "SSOT.md").is_file():
            self.skipTest("repository files are available in GitHub Actions, not in this isolated unit-test fixture")
        report = audit(ROOT)
        self.assertEqual(report["errors"], [], msg="\n".join(report["errors"]))
        self.assertEqual(report["inventory"]["counts"], {
            "features": 173, "business_rules": 248, "journeys": 28,
            "ssot_gaps": 38, "governance_gaps": 143,
        })
        self.assertEqual(report["feature_graph"]["cycles"], [["F-45", "F-115", "F-45"]])
        self.assertEqual(len(report["feature_graph"]["phase_inversions"]), 24)
        self.assertEqual(report["feature_graph"]["phase_missing"], ["F-38", "F-39"])
        self.assertEqual(report["feature_graph"]["phase_ranges"], ["F-06", "F-84", "F-145", "F-156", "F-161"])
        self.assertEqual(report["feature_graph"]["phase_slash_multi"], ["F-11", "F-64", "F-65", "F-80"])
        self.assertEqual(report["feature_graph"]["phase_open_ended"], ["F-48", "F-49", "F-61", "F-62", "F-63"])
        self.assertEqual(report["feature_graph"]["phase_order_ambiguities"], [
            ["F-11", "F-12"], ["F-44", "F-11"], ["F-64", "F-12"],
            ["F-65", "F-64"], ["F-80", "F-12"]
        ])
        self.assertEqual(report["traceability"]["rows"], 305)
        self.assertEqual(report["traceability"]["reference_count"], 3787)
        self.assertEqual(report["traceability"]["ledger_id_count"], 9497)
        self.assertFalse(report["traceability"]["has_requirement_acceptance_columns"])
        self.assertEqual(report["inventory"]["detailed_decisions"][-1], "ADR-049")


if __name__ == "__main__":
    unittest.main()
