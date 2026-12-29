#!/usr/bin/env python3
"""Rebuild the generated tables of the screen inventory from their owners.

Owners: the module SCREENS.md files (screens) and the feature catalogue (names,
releases). `--check` writes nothing and fails when the inventory is out of date.
"""
from __future__ import annotations

import re
import sys
from collections import Counter
from pathlib import Path

INVENTORY = "docs/03-experience/SCREEN_INVENTORY.md"
CATALOG = "docs/01-product/FEATURE_CATALOG.md"
SCREEN = re.compile(r"^### ([A-Z]{3}-S\d{2,3}) +(.+?)\s*$")
FEATURE = re.compile(r"\b[A-Z]{3}-F\d{2}\b")
# The module files label the same three facts in different ways.
ACCESS = ("Persona and access", "Access", "Purpose, access")
ROUTE = ("Route", "Route, layout")
PATH = ("Reached from / leads to", "From / to", "Path")
RELEASES = ("R0", "R1", "R2", "R3", "R4", "R5")


def cells(line: str) -> list[str]:
    return [c.strip() for c in re.split(r"(?<!\\)\|", line.strip())[1:-1]]


def features(root: Path) -> dict[str, tuple[str, str]]:
    found = {}
    for line in (root / CATALOG).read_text(encoding="utf-8").splitlines():
        row = cells(line) if line.startswith("|") else []
        if len(row) > 4 and FEATURE.fullmatch(row[0]):
            release = next((c for c in row[1:] if c in RELEASES), None)
            if release:
                found[row[0]] = (row[1], release)
    return found


def screens(root: Path) -> list[dict[str, str]]:
    found: list[dict[str, str]] = []
    for path in sorted((root / "docs/features").glob("*/SCREENS.md")):
        screen = None
        for line in path.read_text(encoding="utf-8").splitlines():
            heading = SCREEN.match(line)
            if heading:
                slug = re.sub(r"[^\w\- ]", "", line[4:].strip().lower()).replace(" ", "-")
                screen = {"id": heading[1], "name": heading[2],
                          "link": f"../features/{path.parent.name}/SCREENS.md#{slug}"}
                found.append(screen)
            elif line.startswith("#"):
                screen = None
            elif screen is not None and line.startswith("|"):
                row = cells(line)
                if len(row) == 2:
                    screen.setdefault(row[0], row[1].replace("`", ""))
    return found


def first(screen: dict[str, str], labels: tuple[str, ...]) -> str:
    """The value under whichever label the screen uses, without a paired second fact."""
    for label in labels:
        if label in screen:
            value = screen[label]
            if label == "Purpose, access":
                return value.rsplit(" · ", 1)[-1]
            return value.split(" · ")[0] if label == "Route, layout" else value
    raise SystemExit(f"{screen['id']}: no row labelled {' or '.join(labels)}")


def table(head: list[str], rows: list[list[object]], right: int = 0) -> str:
    rule = ["---:" if right and 0 < i <= right else "---" for i in range(len(head))]
    return "\n".join("| " + " | ".join(str(c) for c in r) + " |" for r in [head, rule, *rows])


def sections(root: Path) -> dict[str, str]:
    catalog, all_screens = features(root), screens(root)
    domains = list(dict.fromkeys(f[:3] for f in catalog))
    register, links = [], {}
    all_screens.sort(key=lambda s: (domains.index(s["id"][:3]) if s["id"][:3] in domains else 99, s["id"]))
    for screen in all_screens:
        ids = FEATURE.findall(screen.get("Features", ""))
        for feature in ids:
            links.setdefault(feature, []).append(screen["id"])
        releases = sorted({catalog[f][1] for f in ids if f in catalog})
        register.append([screen["id"], screen["name"], screen["id"][:3], ", ".join(releases), ", ".join(ids),
                         first(screen, ACCESS), first(screen, ROUTE),
                         first(screen, PATH), f"[Spec]({screen['link']})"])
    per_release = Counter(release for _, release in catalog.values())
    owner = {s["id"][:3]: s["link"].split("#")[0] for s in all_screens}
    return {
        "census": table(["Measure", "Count"], [
            ["Product domains", len(domains)],
            ["Catalogued features", len(catalog)],
            ["Screen specifications", len(all_screens)],
            ["Unique screen IDs", len({s["id"] for s in all_screens})],
            ["Release distribution", "; ".join(f"{r} {per_release[r]}" for r in RELEASES)],
        ]),
        "domains": table(["Domain", "Features", "Screens", "Canonical specification"], [
            [d, sum(f.startswith(d) for f in catalog), sum(s["id"].startswith(d) for s in all_screens),
             f"[{d} screens]({owner.get(d, '')})"] for d in sorted(domains)], right=2),
        "register": table(["Screen ID", "Screen", "Domain", "Release(s)", "Feature IDs", "Role/access wording",
                           "Route", "Entry / exit wording", "Specification"], register),
        "features": table(["Feature ID", "Feature", "Release", "Screen IDs"], [
            [f, name, release, ", ".join(sorted(links.get(f, []))) or "None"]
            for f, (name, release) in catalog.items()]),
    }


def render(root: Path, text: str) -> str:
    for name, body in sections(root).items():
        start, end = f"<!-- generated:{name} -->", f"<!-- /generated:{name} -->"
        if text.count(start) != 1 or text.count(end) != 1:
            raise SystemExit(f"{INVENTORY}: needs one {start} and one {end}")
        head, rest = text.split(start)
        text = f"{head}{start}\n\n{body}\n\n{end}{rest.split(end)[1]}"
    return text


def normalized(text: str) -> list[str]:
    """Compare table cells, not the column padding that Prettier adds."""
    lines = []
    for line in text.splitlines():
        if line.startswith("|"):
            line = "|".join("---" if re.fullmatch(r":?-+:?", c) else c for c in cells(line))
        lines.append(line.strip())
    return lines


def main(argv: list[str]) -> int:
    root = Path(__file__).resolve().parent.parent
    path = root / INVENTORY
    text = path.read_text(encoding="utf-8")
    fresh = render(root, text)
    if "--check" in argv:
        if normalized(fresh) != normalized(text):
            print(f"{INVENTORY} is out of date: run python3 scripts/generate_screen_inventory.py", file=sys.stderr)
            return 1
        return 0
    path.write_text(fresh, encoding="utf-8")
    print(f"wrote {INVENTORY}; run prettier on it")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
