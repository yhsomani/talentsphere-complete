"""Tests for docs/mindmap/tools/docgraph.py, the document-structure layer of the master graph.

The layer adds one DOC node per tracked Markdown file, one SEC node per heading, and the sourced
edges CONTAINS, NEXT_SECTION, LINKS_TO, DEFINES and REFERENCES. Relations that need judgement
(GOVERNS, SUPERSEDES, CONFLICTS_WITH, ...) are not produced and are asserted absent.
"""
from __future__ import annotations

import copy
import importlib.util
import json
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
TOOL = ROOT / "docs" / "mindmap" / "tools" / "docgraph.py"


def load_tool():
    spec = importlib.util.spec_from_file_location("docgraph", TOOL)
    module = importlib.util.module_from_spec(spec)
    sys.modules["docgraph"] = module
    spec.loader.exec_module(module)
    return module


dg = load_tool()

LAYER = "document-structure"
JUDGEMENT_RELATIONS = {"GOVERNS", "SUPERSEDES", "CONFLICTS_WITH", "PROPOSES", "APPLIES_TO", "EVIDENCED_BY", "DESCRIBES"}


class SlugTests(unittest.TestCase):
    def test_github_style_slugs(self):
        cases = {
            "Hello, World!": "hello-world",
            "`code` and **bold**": "code-and-bold",
            "3.1 Authority classes": "31-authority-classes",
            "A — B": "a--b",
            "Section [link](x.md) text": "section-link-text",
            "Under_score stays": "under_score-stays",
            "7. Owner decisions that must remain open": "7-owner-decisions-that-must-remain-open",
        }
        for heading, anchor in cases.items():
            with self.subTest(heading=heading):
                self.assertEqual(dg.slugify(heading), anchor)


class ParseTests(unittest.TestCase):
    TEXT = (
        "# Title\n"
        "intro\n"
        "## Part\n"
        "```\n"
        "# not a heading\n"
        "```\n"
        "### Deep ###\n"
        "## Part\n"
        "~~~\n"
        "## also fenced\n"
        "~~~\n"
        "####### seven hashes is not a heading\n"
        "#nospace is not a heading\n"
    )

    def test_headings_skip_fences_and_dedupe_anchors(self):
        heads = dg.parse_headings(self.TEXT)
        self.assertEqual([(h["depth"], h["text"], h["anchor"], h["line"]) for h in heads], [
            (1, "Title", "title", 1),
            (2, "Part", "part", 3),
            (3, "Deep", "deep", 7),
            (2, "Part", "part-1", 8),
        ])

    def test_links_skip_fences_and_externals(self):
        text = (
            "see [a](other.md#sec) and [b](https://example.com/x) and [c](#local)\n"
            "```\n[hidden](nope.md)\n```\n"
            "and ![img](pic.png) plus [d](dir/)\n"
        )
        links = list(dg.iter_links(text))
        self.assertEqual(links, [(1, "other.md", "sec"), (1, "", "local"), (5, "pic.png", ""), (5, "dir/", "")])

    def test_citations_only_for_registry_series(self):
        text = "uses F-01 and BR-036, J-3; not GAP-12, ADR-1, XF-9 or F-01x.\n```\nF-02\n```\n"
        self.assertEqual([(l, t) for l, t in dg.iter_citations(text)], [(1, "F-01"), (1, "BR-036"), (1, "J-3")])

    def test_resolve_link(self):
        files = {"docs/a.md", "docs/sub/README.md", "docs/sub/b.md", "README.md"}
        r = dg.resolve_link
        self.assertEqual(r("docs/a.md", "sub/b.md", files), "docs/sub/b.md")
        self.assertEqual(r("docs/sub/b.md", "../a.md", files), "docs/a.md")
        self.assertEqual(r("docs/a.md", "sub/", files), "docs/sub/README.md")
        self.assertEqual(r("docs/a.md", "../README.md", files), "README.md")
        self.assertIsNone(r("docs/a.md", "missing.md", files))
        self.assertIsNone(r("docs/a.md", "../../../etc/passwd", files))
        self.assertEqual(r("docs/a.md", "", files), "docs/a.md")


FIXTURE = {
    "docs/a.md": (
        "# Alpha\n"            # 1
        "Registry row F-01 is defined below and BR-02 is cited.\n"  # 2
        "## Rules\n"           # 3
        "| F-01 | Feature one |\n"  # 4  (definition line, per the fixture graph)
        "See [beta](b.md#second) and [gone](b.md#nope) and [site](https://x.example).\n"  # 5
        "### Detail\n"         # 6
        "F-99 is not a known identifier.\n"  # 7
        "## Rules\n"           # 8
    ),
    "docs/b.md": (
        "Preamble cites F-01 before any heading.\n"  # 1
        "# Beta\n"             # 2
        "## First\n"           # 3
        "## Second\n"          # 4
        "Back to [alpha](a.md).\n"  # 5
    ),
}


def fixture_graph():
    return {
        "nodes": [
            {"id": "F-01", "type": "DOCF", "name": "Feature one", "evidence": [{"file": "docs/a.md", "line": 4, "symbol": "F-01"}]},
            {"id": "BR-02", "type": "DOCBR", "name": "Rule two", "evidence": [{"file": "docs/a.md", "line": 99, "symbol": "BR-02"}]},
            {"id": "API-001", "type": "API", "name": "GET /x", "evidence": [{"file": "apps/api/x.ts", "line": 1, "symbol": None}]},
        ],
        "edges": [{"src": "API-001", "rel": "TESTED_BY", "dst": "F-01", "file": None, "line": None, "note": None}],
    }


def fixture_ledger():
    return {"note": "n", "ids": {"API|x": "API-001", "TEST|y": "TEST-005"}}


def build(graph=None, ledger=None, files=None):
    graph = graph if graph is not None else fixture_graph()
    ledger = ledger if ledger is not None else fixture_ledger()
    files = files if files is not None else FIXTURE
    stats = dg.build_layer(graph, ledger, sorted(files), lambda p: files[p])
    return graph, ledger, stats


def layer_nodes(graph):
    return [n for n in graph["nodes"] if n.get("layer") == LAYER]


def layer_edges(graph):
    return [e for e in graph["edges"] if e.get("layer") == LAYER]


class BuildLayerTests(unittest.TestCase):
    def test_one_doc_node_per_file_and_one_section_node_per_heading(self):
        graph, _, stats = build()
        docs = [n for n in layer_nodes(graph) if n["type"] == "DOC"]
        secs = [n for n in layer_nodes(graph) if n["type"] == "SEC"]
        self.assertEqual(sorted(n["path"] for n in docs), ["docs/a.md", "docs/b.md"])
        self.assertEqual(len(secs), 4 + 3)
        self.assertEqual(stats["documents"], 2)
        self.assertEqual(stats["sections"], 7)
        for n in docs + secs:
            self.assertTrue(n["evidence"] and n["evidence"][0]["file"] in FIXTURE)

    def test_section_tree_and_order(self):
        graph, _, _ = build()
        by_id = {n["id"]: n for n in graph["nodes"]}
        secs = {(n["path"], n["anchor"]): n for n in layer_nodes(graph) if n["type"] == "SEC"}
        alpha = secs[("docs/a.md", "alpha")]
        rules = secs[("docs/a.md", "rules")]
        detail = secs[("docs/a.md", "detail")]
        rules2 = secs[("docs/a.md", "rules-1")]
        self.assertEqual(by_id[alpha["parent_id"]]["type"], "DOC")
        self.assertEqual(rules["parent_id"], alpha["id"])
        self.assertEqual(detail["parent_id"], rules["id"])
        self.assertEqual(rules2["parent_id"], alpha["id"])
        self.assertEqual(alpha["level"], "SECTION")
        self.assertEqual(detail["level"], "SUBSECTION")
        pairs = {(e["src"], e["dst"]) for e in layer_edges(graph) if e["rel"] == "NEXT_SECTION"}
        self.assertIn((rules["id"], rules2["id"]), pairs)
        self.assertNotIn((alpha["id"], rules["id"]), pairs)
        contains = {(e["src"], e["dst"]) for e in layer_edges(graph) if e["rel"] == "CONTAINS"}
        self.assertIn((rules["id"], detail["id"]), contains)
        self.assertIn((by_id[alpha["parent_id"]]["id"], alpha["id"]), contains)

    def test_links_resolve_to_documents_or_sections_and_keep_provenance(self):
        graph, _, stats = build()
        secs = {(n["path"], n["anchor"]): n for n in layer_nodes(graph) if n["type"] == "SEC"}
        docs = {n["path"]: n for n in layer_nodes(graph) if n["type"] == "DOC"}
        links = [e for e in layer_edges(graph) if e["rel"] == "LINKS_TO"]
        to_second = [e for e in links if e["dst"] == secs[("docs/b.md", "second")]["id"]]
        self.assertEqual(len(to_second), 1)
        self.assertEqual(to_second[0]["src"], secs[("docs/a.md", "rules")]["id"])
        self.assertEqual((to_second[0]["file"], to_second[0]["line"]), ("docs/a.md", 5))
        broken_anchor = [e for e in links if e["dst"] == docs["docs/b.md"]["id"]]
        self.assertEqual(len(broken_anchor), 1)
        self.assertIn("anchor not found", broken_anchor[0]["note"])
        self.assertEqual(stats["links_unresolved_anchor"], 1)
        back = [e for e in links if e["dst"] == secs[("docs/a.md", "alpha")]["id"] or e["dst"] == docs["docs/a.md"]["id"]]
        self.assertEqual(len(back), 1)
        self.assertEqual(back[0]["src"], secs[("docs/b.md", "second")]["id"])

    def test_defines_and_references_use_known_identifiers_only(self):
        graph, _, stats = build()
        secs = {(n["path"], n["anchor"]): n for n in layer_nodes(graph) if n["type"] == "SEC"}
        docs = {n["path"]: n for n in layer_nodes(graph) if n["type"] == "DOC"}
        defines = [e for e in layer_edges(graph) if e["rel"] == "DEFINES"]
        self.assertEqual([(e["src"], e["dst"], e["file"], e["line"]) for e in defines], [
            (secs[("docs/a.md", "rules")]["id"], "F-01", "docs/a.md", 4)])
        refs = {(e["src"], e["dst"]) for e in layer_edges(graph) if e["rel"] == "REFERENCES"}
        self.assertIn((secs[("docs/a.md", "alpha")]["id"], "BR-02"), refs)
        self.assertIn((docs["docs/b.md"]["id"], "F-01"), refs)
        # the defining line itself is a definition, not a reference
        self.assertNotIn((secs[("docs/a.md", "rules")]["id"], "F-01"), refs)
        self.assertFalse([r for r in refs if r[1] == "F-99"])
        self.assertEqual(stats["citations_unresolved"], 1)
        self.assertEqual(stats["definitions_without_document"], 0)
        self.assertEqual(stats["definitions_line_out_of_range"], 1)

    def test_no_judgement_relations_and_no_dangling_edges(self):
        graph, _, _ = build()
        ids = {n["id"] for n in graph["nodes"]}
        for e in layer_edges(graph):
            self.assertNotIn(e["rel"], JUDGEMENT_RELATIONS)
            self.assertIn(e["src"], ids)
            self.assertIn(e["dst"], ids)
            self.assertEqual(e["layer"], LAYER)
        self.assertEqual({n["type"] for n in layer_nodes(graph)}, {"DOC", "SEC"})

    def test_existing_nodes_and_edges_are_untouched(self):
        before = fixture_graph()
        graph, _, _ = build()
        for n in before["nodes"]:
            self.assertEqual([m for m in graph["nodes"] if m["id"] == n["id"]], [n])
        for e in before["edges"]:
            self.assertIn(e, graph["edges"])

    def test_idempotent_and_ids_stable(self):
        graph, ledger, _ = build()
        snapshot = (copy.deepcopy(graph), copy.deepcopy(ledger))
        graph2, ledger2, _ = build(graph, ledger)
        self.assertEqual(graph2, snapshot[0])
        self.assertEqual(ledger2, snapshot[1])

    def test_ids_use_the_shared_ledger_and_never_collide(self):
        graph, ledger, _ = build()
        self.assertEqual(ledger["ids"]["API|x"], "API-001")
        keys = [k for k in ledger["ids"] if k.startswith("docgraph:")]
        self.assertEqual(len(keys), len(layer_nodes(graph)))
        values = list(ledger["ids"].values())
        self.assertEqual(len(values), len(set(values)))
        self.assertTrue(all(re.fullmatch(r"(DOC|SEC)-\d{3,}", ledger["ids"][k]) for k in keys))

    def test_renamed_heading_gets_a_new_id_and_old_id_is_not_reused(self):
        graph, ledger, _ = build()
        old = next(n["id"] for n in layer_nodes(graph) if n["type"] == "SEC" and n.get("anchor") == "first")
        files = dict(FIXTURE)
        files["docs/b.md"] = FIXTURE["docs/b.md"].replace("## First", "## Renamed")
        graph2, ledger2, _ = build(graph, ledger, files)
        ids = {n["id"] for n in layer_nodes(graph2)}
        self.assertNotIn(old, ids)
        self.assertIn(old, ledger2["ids"].values())
        new = next(n["id"] for n in layer_nodes(graph2) if n.get("anchor") == "renamed")
        self.assertNotEqual(new, old)
        self.assertEqual(len(ledger2["ids"].values()), len(set(ledger2["ids"].values())))

    def test_document_without_headings_still_gets_a_node(self):
        files = {"docs/empty.md": "just text, cites F-01.\n"}
        graph, _, stats = build(files=files)
        docs = [n for n in layer_nodes(graph) if n["type"] == "DOC"]
        self.assertEqual(len(docs), 1)
        self.assertEqual(stats["sections"], 0)
        self.assertIn(("DOC", "REFERENCES", "F-01"), {(next(n for n in graph["nodes"] if n["id"] == e["src"])["type"], e["rel"], e["dst"]) for e in layer_edges(graph)})


def tracked_markdown():
    out = subprocess.run(["git", "ls-files", "*.md"], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    return sorted(p for p in out.split("\n") if p)


class RepositoryTests(unittest.TestCase):
    """The layer built from the real repository (in memory; nothing is written)."""

    @classmethod
    def setUpClass(cls):
        cls.files = tracked_markdown()
        graph_path = ROOT / "docs" / "mindmap" / "master" / "MASTER_PROJECT_GRAPH.json"
        ledger_path = ROOT / "docs" / "mindmap" / "master" / "ID_LEDGER.json"
        cls.committed = json.loads(graph_path.read_text(encoding="utf8"))
        graph = copy.deepcopy(cls.committed)
        ledger = json.loads(ledger_path.read_text(encoding="utf8"))
        cls.stats = dg.build_layer(graph, ledger, cls.files, lambda p: (ROOT / p).read_text(encoding="utf8", errors="replace"))
        cls.graph = graph

    def test_every_tracked_markdown_file_has_a_document_node(self):
        docs = {n["path"] for n in layer_nodes(self.graph) if n["type"] == "DOC"}
        self.assertEqual(docs, set(self.files))

    def test_section_count_matches_headings_counted_independently(self):
        total = 0
        for p in self.files:
            in_fence = None
            for line in (ROOT / p).read_text(encoding="utf8", errors="replace").split("\n"):
                m = re.match(r"^ {0,3}(`{3,}|~{3,})", line)
                if m:
                    if in_fence is None:
                        in_fence = m.group(1)[0]
                    elif m.group(1)[0] == in_fence:
                        in_fence = None
                    continue
                if in_fence is None and re.match(r"^ {0,3}#{1,6}[ \t]+\S", line):
                    total += 1
        self.assertEqual(self.stats["sections"], total)

    def test_anchor_slugs_agree_with_every_resolvable_anchor_link_in_the_documents(self):
        """Conformance: GitHub-style anchors that live documents already link to must be found."""
        self.assertGreater(self.stats["links_resolved_to_section"], 500)
        live_unresolved = self.stats["links_unresolved_anchor_live"]
        self.assertLessEqual(live_unresolved, 5, "slug rules disagree with anchors the live documents use")

    def test_no_dangling_edges_and_no_judgement_relations(self):
        ids = {n["id"] for n in self.graph["nodes"]}
        self.assertEqual(len(ids), len(self.graph["nodes"]), "duplicate node ids")
        for e in layer_edges(self.graph):
            self.assertIn(e["src"], ids)
            self.assertIn(e["dst"], ids)
            self.assertNotIn(e["rel"], JUDGEMENT_RELATIONS)

    def test_every_registry_identifier_defined_in_markdown_has_a_defines_edge(self):
        defined = {e["dst"] for e in layer_edges(self.graph) if e["rel"] == "DEFINES"}
        expected = {n["id"] for n in self.graph["nodes"]
                    if n["type"] in ("DOCF", "DOCBR", "DOCJ") and n["evidence"] and n["evidence"][0]["file"] in set(self.files)}
        self.assertEqual(defined, expected)

    def test_existing_graph_content_is_preserved(self):
        old_nodes = {n["id"]: n for n in self.committed["nodes"] if n.get("layer") != LAYER}
        new_nodes = {n["id"]: n for n in self.graph["nodes"] if n.get("layer") != LAYER}
        self.assertEqual(old_nodes, new_nodes)
        old_edges = [e for e in self.committed["edges"] if e.get("layer") != LAYER]
        new_edges = [e for e in self.graph["edges"] if e.get("layer") != LAYER]
        self.assertEqual(old_edges, new_edges)


class CommittedGraphTests(unittest.TestCase):
    """The committed graph must contain the layer (regenerate with docgraph.py when documents change)."""

    def test_committed_graph_contains_the_document_structure_layer(self):
        graph = json.loads((ROOT / "docs" / "mindmap" / "master" / "MASTER_PROJECT_GRAPH.json").read_text(encoding="utf8"))
        docs = {n["path"] for n in graph["nodes"] if n.get("layer") == LAYER and n["type"] == "DOC"}
        self.assertEqual(docs, set(tracked_markdown()), "regenerate: python3 -I docs/mindmap/tools/docgraph.py")


if __name__ == "__main__":
    unittest.main()
