"""GAP-259: the generated mind map must keep durable, stateless and ephemeral routes apart.

`apps/api/src/durability.ts` holds two lists: DURABLE_ROUTES (persisted to PostgreSQL) and
STATELESS_ROUTES (keep no state). Everything else is ephemeral. The mind-map generator used to
read both lists as one "durable" set, so stateless routes such as GET /health were described as
"durable (PostgreSQL)". These tests compare the committed graph with durability.ts, so they fail
if the generator regresses or the map is not regenerated after durability.ts changes.

Run: python3 -m unittest scripts/tests/test_mindmap_durability.py
"""
from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DURABILITY_TS = ROOT / "apps" / "api" / "src" / "durability.ts"
GRAPH = ROOT / "docs" / "mindmap" / "master" / "MASTER_PROJECT_GRAPH.json"
ROUTE = re.compile(r"'((?:GET|POST|PUT|PATCH|DELETE) /[^']+)'")


def route_sets() -> tuple[set[str], set[str]]:
    text = DURABILITY_TS.read_text(encoding="utf-8")
    split = text.index("export const STATELESS_ROUTES")
    return set(ROUTE.findall(text[:split])), set(ROUTE.findall(text[split:]))


class DurabilityClassesTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.durable, cls.stateless = route_sets()
        graph = json.loads(GRAPH.read_text(encoding="utf-8"))
        cls.apis = [n for n in graph["nodes"] if n["type"] == "API"]
        cls.minors = [n for n in graph["nodes"] if n["type"] == "MIN" and n.get("route")]

    def expected(self, key: str) -> str:
        if key in self.durable:
            return "durable"
        if key in self.stateless:
            return "stateless"
        return "ephemeral"

    def test_lists_are_disjoint_and_non_empty(self) -> None:
        self.assertTrue(self.durable)
        self.assertTrue(self.stateless)
        self.assertEqual(self.durable & self.stateless, set())

    def test_every_api_node_matches_durability_ts(self) -> None:
        self.assertTrue(self.apis)
        # A node's name can carry a variant suffix ("... [disabled-mode]"); method and path are the key.
        wrong = {
            n["name"]: n.get("durability")
            for n in self.apis
            if n.get("durability") != self.expected(f"{n['method']} {n['path']}")
        }
        self.assertEqual(wrong, {})

    def test_stateless_routes_are_not_described_as_postgresql(self) -> None:
        stateless_minors = [n for n in self.minors if n["route"] in self.stateless]
        self.assertTrue(stateless_minors)
        for node in stateless_minors:
            self.assertEqual(node.get("durability"), "stateless", node["route"])
            self.assertNotIn("durable (PostgreSQL)", node.get("description", ""), node["route"])
            self.assertNotIn("ephemeral", " ".join(node.get("known_gaps", [])), node["route"])


if __name__ == "__main__":
    unittest.main()
