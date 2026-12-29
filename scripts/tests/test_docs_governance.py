"""Tests for the audit of the TalentSphere blueprint."""
from __future__ import annotations

import subprocess
import shutil
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from docs_governance import (  # noqa: E402
    dependency_mismatches,
    EXPECTED_COUNTS,
    FAMILIES,
    ROOT,
    SOURCES,
    audit,
    defined_ids,
    dependency_cycles,
    duplicates,
    duplicate_rule_text_candidates,
    feature_rows,
    glossary_terms,
    missing_controlled_terms,
    requirement_completeness,
    missing_numbers,
    release_inversions,
    section,
    unknown_dependencies,
)


def row(identifier: str, release: str, depends: str = "—") -> str:
    return f"| {identifier} | Name | Purpose | Everyone | {release} | M | {depends} |\n"


class HelperTests(unittest.TestCase):
    def test_feature_rows_keep_id_release_and_dependencies(self):
        rows = feature_rows(row("IDN-F01", "R0") + row("PRO-F02", "R1", "IDN-F01, SKL-F03"))
        self.assertEqual([item["id"] for item in rows], ["IDN-F01", "PRO-F02"])
        self.assertEqual([item["release"] for item in rows], [0, 1])
        self.assertEqual(rows[1]["dependencies"], ["IDN-F01", "SKL-F03"])

    def test_catalogue_dependencies_must_match_specifications(self):
        rows = [
            {"id": "AAA-F01", "release": 1, "dependencies": []},
            {"id": "AAA-F02", "release": 2, "dependencies": ["AAA-F01"]},
        ]
        specified = {"AAA-F01": {"AAA-F02"}, "AAA-F02": {"AAA-F01"}}
        self.assertEqual(dependency_mismatches(rows, specified), [])
        self.assertEqual(
            dependency_mismatches(rows, {"AAA-F02": set()}), [("AAA-F02", "AAA-F01")]
        )

    def test_dropped_and_invalid_releases_are_told_apart(self):
        rows = feature_rows(row("IDN-F01", "Dropped") + row("IDN-F02", "R9"))
        self.assertEqual([item["release"] for item in rows], [None, None])
        self.assertEqual([item["dropped"] for item in rows], [True, False])

    def test_a_mention_is_not_a_definition(self):
        text = "| IDN-B01 | Rule |\n| Other | see IDN-B02 |\nIDN-B03 applies.\n"
        self.assertEqual(defined_ids(text, FAMILIES["domain_rules"][1]), ["IDN-B01"])

    def test_section_is_bounded_and_missing_markers_fail(self):
        self.assertEqual(section("## A\nx\n## B\ny\n", "## A", "## B"), "## A\nx\n")
        with self.assertRaises(ValueError):
            section("## A\n", "## A", "## B")

    def test_duplicates_and_holes_are_reported(self):
        self.assertEqual(duplicates(["OD-01", "OD-02", "OD-01"]), ["OD-01"])
        self.assertEqual(missing_numbers(["IDN-F01", "IDN-F03", "PRO-F01"]), ["IDN-F02"])

    def test_cycles_are_found_once_and_an_acyclic_graph_passes(self):
        cyclic = row("IDN-F02", "R0", "IDN-F01") + row("IDN-F01", "R0", "IDN-F02")
        self.assertEqual(
            dependency_cycles(feature_rows(cyclic)), [["IDN-F01", "IDN-F02", "IDN-F01"]]
        )
        self.assertEqual(
            dependency_cycles(feature_rows(row("IDN-F01", "R0") + row("IDN-F02", "R0", "IDN-F01"))),
            [],
        )

    def test_release_inversions_and_unknown_dependencies(self):
        rows = feature_rows(
            row("IDN-F01", "R1", "IDN-F02, IDN-F09") + row("IDN-F02", "R3")
        )
        self.assertEqual(release_inversions(rows), [("IDN-F01", "IDN-F02")])
        self.assertEqual(unknown_dependencies(rows), [("IDN-F01", "IDN-F09")])


    def test_glossary_inventory_and_controlled_terms(self):
        markdown = (
            "| Term | Meaning |\n| --- | --- |\n"
            "| Account | An identity |\n| Person | A human |\n"
            "## Controlled terminology\n"
            "| Concepts that must remain distinct | Required distinction |\n"
            "| --- | --- |\n"
            "| Person / account | Different concepts |\n"
        )
        self.assertEqual(glossary_terms(markdown), ["Account", "Person"])
        self.assertEqual(missing_controlled_terms(markdown), [])

    def test_duplicate_controlled_term_is_missing_until_defined(self):
        markdown = (
            "| Term | Meaning |\n| --- | --- |\n| Account | One identity |\n"
            "## Controlled terminology\n"
            "| Concepts that must remain distinct | Required distinction |\n"
            "| --- | --- |\n| Person / account | Different concepts |\n"
        )
        self.assertEqual(missing_controlled_terms(markdown), ["Person"])

    def test_duplicate_rule_wording_is_reported_as_a_review_candidate(self):
        definitions = [
            ("GEN-B01", "same normalized rule text", "docs/01-product/BUSINESS_RULES.md"),
            ("LRN-B02", "same normalized rule text", "docs/features/learning/SPEC.md"),
            ("JOB-B03", "different rule text", "docs/features/jobs-recruitment/SPEC.md"),
        ]
        candidates = duplicate_rule_text_candidates(definitions)
        self.assertEqual(len(candidates), 1)
        self.assertEqual(
            [row["id"] for row in candidates[0]["definitions"]],
            ["GEN-B01", "LRN-B02"],
        )

    def test_requirement_completeness_reports_missing_acceptance_test_links(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            feature_dir = root / "docs/features/sample/spec"
            feature_dir.mkdir(parents=True)
            for feature, title, test in (
                ("LRN-F01", "Complete", "LRN-F01.T1"),
                ("LRN-F02", "Incomplete", "—"),
            ):
                (feature_dir / f"{feature}.md").write_text(
                    f"# {feature} {title}\n"
                    f"| ID | Requirement |\n| --- | --- |\n| {feature}.R1 | Must work |\n"
                    f"| {feature}.A1 | Given X, when Y, then Z | {test} | unit |\n",
                    encoding="utf-8",
                )
            report = requirement_completeness(root)
        self.assertEqual(report["counts"]["features"], 2)
        self.assertEqual(report["counts"]["with_requirements"], 2)
        self.assertEqual(report["counts"]["with_acceptance"], 2)
        self.assertEqual(report["counts"]["with_test_links"], 1)
        self.assertEqual(len(report["findings"]), 1)
        self.assertIn("no feature test reference", report["findings"][0]["issue"])


class RepositoryTests(unittest.TestCase):
    def test_the_blueprint_of_this_repository_is_consistent(self):
        report = audit(ROOT)
        self.assertEqual(report["errors"], [], msg="\n".join(report["errors"]))
        self.assertEqual(report["counts"], EXPECTED_COUNTS)

    def damaged(self, relative: str, old: str, new: str) -> str:
        """Errors of a copy of the blueprint in which one text was replaced."""
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            shutil.copytree(ROOT / "docs", root / "docs")
            shutil.copy(ROOT / "SSOT.md", root / "SSOT.md")
            path = root / relative
            text = path.read_text(encoding="utf-8")
            self.assertIn(old, text)
            path.write_text(text.replace(old, new), encoding="utf-8")
            return "\n".join(audit(root)["errors"])

    def test_damage_to_the_blueprint_is_reported(self):
        for relative, old, new, expected in (
            (SOURCES["catalogue"], "\n| IDN-F01 |", "\n| gone |", "IDs missing from features"),
            (SOURCES["risks"], "\n| OD-43 |", "\n| gone |", "IDs missing from open_decisions"),
            (SOURCES["traceability"], "IDN-F01", "gone", "traceability matrix differ"),
            (SOURCES["ssot"], "does not by itself approve any work", "is approved",
             "SSOT.md missing policy marker"),
            (SOURCES["governance"], "A specification is not permission to build", "Build it",
             "GOVERNANCE.md missing policy marker"),
        ):
            with self.subTest(relative=relative):
                self.assertIn(expected, self.damaged(relative, old, new))

    def test_a_missing_source_is_reported(self):
        with tempfile.TemporaryDirectory() as directory:
            errors = audit(Path(directory))["errors"]
        self.assertEqual(errors, [f"missing canonical source: {path}" for path in SOURCES.values()])


class ScreenInventoryTest(unittest.TestCase):
    def test_generated_tables_are_current(self) -> None:
        root = Path(__file__).resolve().parents[2]
        result = subprocess.run(
            [sys.executable, str(root / "scripts/generate_screen_inventory.py"), "--check"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(result.returncode, 0, result.stderr)


if __name__ == "__main__":
    unittest.main()
