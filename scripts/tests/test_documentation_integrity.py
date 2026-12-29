"""Tests for the index-coverage and link-integrity audit."""
from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from documentation_integrity import (  # noqa: E402
    audit,
    code_line_reference_issues,
    scripts_under_docs,
    local_link_issues,
    unindexed_documents,
)


class DocumentationIntegrityTests(unittest.TestCase):
    def make_root(self, root: Path, index: str = "[SSOT](SSOT.md)\n") -> None:
        (root / "docs/governance").mkdir(parents=True)
        (root / "docs/SSOT.md").write_text("# SSOT\n", encoding="utf-8")
        (root / "docs/INDEX.md").write_text(index, encoding="utf-8")

    def test_ssot_reality_statement_is_evidence_scoped(self):
        repository = Path(__file__).resolve().parents[2]
        ssot = (repository / "SSOT.md").read_text(encoding="utf-8")
        self.assertNotIn("no application code exists on this branch", ssot)
        self.assertNotIn("approved target blueprint", ssot)
        self.assertIn("It is not a description of any software and says nothing about progress", ssot)
        self.assertIn("It takes effect when the owner accepts it", ssot)

    def test_indexed_repository_has_no_structural_errors(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_root(root)
            self.assertEqual(audit(root)["errors"], [])

    def test_document_missing_from_the_index_is_reported(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_root(root)
            (root / "docs/governance/NEW.md").write_text("# New\n", encoding="utf-8")
            report = audit(root)
            self.assertEqual(report["unindexed_documents"], ["docs/governance/NEW.md"])
            self.assertTrue(any("not linked from docs/INDEX.md" in error
                                for error in report["errors"]))

    def test_module_spec_indexes_only_its_own_feature_files(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "docs/features/sample/spec").mkdir(parents=True)
            (root / "docs/INDEX.md").write_text(
                "[Sample](features/sample/SPEC.md)\n", encoding="utf-8"
            )
            spec = root / "docs/features/sample/SPEC.md"
            spec.write_text("[F01](spec/LRN-F01.md) [other](DATA.md)\n", encoding="utf-8")
            files = [spec]
            for name in ("spec/LRN-F01.md", "spec/LRN-F02.md", "DATA.md"):
                path = spec.parent / name
                path.write_text("# x\n", encoding="utf-8")
                files.append(path)
            self.assertEqual(
                unindexed_documents(root, files),
                ["docs/features/sample/DATA.md", "docs/features/sample/spec/LRN-F02.md"],
            )

    def test_index_link_with_an_anchor_counts_and_history_needs_no_entry(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_root(root, "[SSOT](SSOT.md#scope) [docs](https://example.com/x.md)\n")
            (root / "docs/history").mkdir()
            old = root / "docs/history/OLD.md"
            old.write_text("# Old\n", encoding="utf-8")
            self.assertEqual(unindexed_documents(root, [root / "docs/SSOT.md", old]), [])

    def test_missing_index_is_reported(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_root(root)
            (root / "docs/INDEX.md").unlink()
            self.assertTrue(any("missing documentation index" in error
                                for error in audit(root)["errors"]))

    def test_standalone_diagram_sources_are_rejected_under_docs(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_root(root)
            diagrams = root / "docs/architecture/diagrams"
            diagrams.mkdir(parents=True)
            (diagrams / "overview.mmd").write_text("flowchart TD\n A-->B\n", encoding="utf-8")
            (diagrams / "overview.svg").write_text("<svg/>\n", encoding="utf-8")
            report = audit(root)
            self.assertEqual(
                sum("standalone documentation diagram" in error for error in report["errors"]),
                2,
            )

    def test_application_svg_asset_outside_docs_is_not_a_documentation_diagram(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_root(root)
            asset = root / "apps/web/public/favicon.svg"
            asset.parent.mkdir(parents=True)
            asset.write_text("<svg/>\n", encoding="utf-8")
            report = audit(root)
            self.assertEqual(report["errors"], [])

    def test_local_link_check_reports_broken_target(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / "docs/source.md"
            source.parent.mkdir(parents=True)
            source.write_text("[missing](not-here.md)\n", encoding="utf-8")
            issues = local_link_issues(root, source, source.read_text(encoding="utf-8"))
            self.assertEqual(len(issues), 1)
            self.assertIn("broken local link", issues[0])

    def test_link_to_a_heading_that_does_not_exist_is_reported(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / "docs/source.md"
            source.parent.mkdir(parents=True)
            (root / "docs/other.md").write_text(
                "# Status `now` (2026-12-24)\n## Twice\n## Twice\n"
                "```sh\n# only a comment\n```\n<a id=\"kept\"></a>\n",
                encoding="utf-8",
            )
            text = (
                "## Here\n[a](#here) [b](other.md#status-now-2026-12-24) "
                "[c](other.md#twice-1) [d](other.md#kept)\n"
                "[e](#gone) [f](other.md#status-now-2026-12-23) "
                "[g](other.md#only-a-comment) [h](other.md#twice-2)\n"
            )
            self.assertEqual(
                local_link_issues(root, source, text),
                [
                    "docs/source.md: no heading for link: #gone",
                    "docs/source.md: no heading for link: other.md#status-now-2026-12-23",
                    "docs/source.md: no heading for link: other.md#only-a-comment",
                    "docs/source.md: no heading for link: other.md#twice-2",
                ],
            )

    def test_the_documents_of_this_repository_have_no_broken_link(self):
        repository = Path(__file__).resolve().parents[2]
        self.assertEqual(audit(repository)["local_link_check"]["issues"], [])

    def test_directory_link_is_valid_without_readme(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / "docs/source.md"
            source.parent.mkdir(parents=True)
            (root / "docs/section").mkdir()
            source.write_text("[section](section/)\n", encoding="utf-8")
            issues = local_link_issues(root, source, source.read_text(encoding="utf-8"))
            self.assertEqual(issues, [])

    def test_code_examples_are_not_interpreted_as_markdown_links(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / "docs/source.md"
            source.parent.mkdir(parents=True)
            source.write_text(
                "```md\n[missing](not-a-real-link.md)\n```\n"
                "`[missing](also-not-a-link.md)`\n",
                encoding="utf-8",
            )
            issues = local_link_issues(root, source, source.read_text(encoding="utf-8"))
            self.assertEqual(issues, [])

    def test_link_whose_text_is_a_code_span_is_still_checked(self):
        # Stripping code spans used to leave "[](target)", which the link
        # pattern ignores, so a broken [`name`](target) link went unreported.
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / "docs/source.md"
            source.parent.mkdir(parents=True)
            (root / "docs/present.md").write_text("ok\n", encoding="utf-8")
            source.write_text(
                "[`present.md`](present.md)\n[`missing.md`](../missing.md)\n",
                encoding="utf-8",
            )
            issues = local_link_issues(root, source, source.read_text(encoding="utf-8"))
            self.assertEqual(len(issues), 1)
            self.assertIn("../missing.md", issues[0])

    def test_code_line_numbers_are_reported(self):
        # GOVERNANCE.md section 2: documentation cites files and symbols, not lines.
        root = Path("/repo")
        source = root / "docs/source.md"
        for text in (
            "See `apps/api/src/server.ts:123`.",
            "See apps/web/src/App.tsx:10-20 for the routes.",
            "Evidence: S:2763.",
            "The guard is at `server.ts`, `:934`.",
            "Check `packages/domain/src/auth.ts` line 42.",
            "Read lines 10-20 of `apps/api/src/server.ts` first.",
            "Link: server.ts#L55",
        ):
            with self.subTest(text=text):
                self.assertEqual(len(code_line_reference_issues(root, source, text)), 1)

    def test_files_symbols_and_placeholders_are_not_reported(self):
        root = Path("/repo")
        source = root / "docs/source.md"
        for text in (
            "See `apps/api/src/server.ts` (`buildApp`).",
            "Forms such as `<file>:<line>` and `S:<line>` are excluded.",
            "`SSOT.md` line 5 is a document line, not code.",
            "The L10 verification level and port 4000.",
        ):
            with self.subTest(text=text):
                self.assertEqual(code_line_reference_issues(root, source, text), [])

    def test_script_under_docs_is_reported(self):
        # GOVERNANCE.md section 2: documentation is written by hand, so no
        # generator script may be tracked beside the documents.
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "docs/tools").mkdir(parents=True)
            (root / "docs/tools/generate.py").write_text("print('x')\n", encoding="utf-8")
            (root / "docs/page.md").write_text("# Page\n", encoding="utf-8")
            (root / "docs/data.json").write_text("{}\n", encoding="utf-8")
            self.assertEqual(scripts_under_docs(root), ["docs/tools/generate.py"])

    def test_glob_pattern_is_not_treated_as_a_file_link(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            source = root / "docs/source.md"
            source.parent.mkdir(parents=True)
            source.write_text("[SVG files](*.svg)\n", encoding="utf-8")
            issues = local_link_issues(root, source, source.read_text(encoding="utf-8"))
            self.assertEqual(issues, [])

    def test_strict_links_promotes_broken_targets_to_errors(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            self.make_root(root)
            (root / "docs/extra.md").write_text(
                "[missing](not-here.md)\n", encoding="utf-8"
            )
            report = audit(root, strict_links=True)
            self.assertTrue(any("broken local link" in error for error in report["errors"]))


if __name__ == "__main__":
    unittest.main()
