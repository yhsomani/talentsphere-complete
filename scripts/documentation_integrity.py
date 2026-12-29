#!/usr/bin/env python3
"""Check that the index covers the documents and report local Markdown links.

This check is intentionally structural. It does not infer approval, establish semantic
consistency, prove implementation, or certify test coverage.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path
from typing import Any
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
FORBIDDEN_DIAGRAM_SUFFIXES = {'.mmd', '.svg'}

INDEX_PATH = Path("docs/INDEX.md")
MODULE_SPEC = re.compile(r"docs/features/[^/]+/SPEC\.md")
# Folders whose files are found through a page of their own, which the index links.
UNLISTED_DOC_FOLDERS = ("docs/archive/", "docs/history/")
LINK_PATTERN = re.compile(r"(?<!!)\[[^\]]+\]\((<[^>]+>|[^)]+)\)")


def source_commit(root: Path) -> str:
    try:
        result = subprocess.run(
            ["git", "rev-parse", "HEAD"], cwd=root, check=True,
            capture_output=True, text=True, timeout=5,
        )
        return result.stdout.strip()
    except (OSError, subprocess.SubprocessError):
        return "unknown"


def markdown_files(root: Path) -> list[Path]:
    """Return tracked Markdown/MDX files where Git is available, else filesystem files."""
    try:
        result = subprocess.run(
            ["git", "ls-files", "-z", "--", "*.md", "*.mdx"],
            cwd=root, check=True, capture_output=True, timeout=10,
        )
        paths = [root / item.decode("utf-8", errors="strict") for item in result.stdout.split(b"\0") if item]
        if paths:
            return sorted(path for path in paths if path.is_file())
    except (OSError, subprocess.SubprocessError, UnicodeError):
        pass
    excluded = {".git", "node_modules", "dist", "build", "coverage"}
    return sorted(
        path for path in root.rglob("*")
        if path.is_file() and path.suffix.lower() in {".md", ".mdx"}
        and not any(part in excluded for part in path.parts)
    )


def unindexed_documents(root: Path, files: list[Path]) -> list[str]:
    """Documents under docs/ that docs/INDEX.md does not link to.

    A module SPEC.md that the index links is itself the index of the feature
    files in its spec/ folder.

    A reader starts at the index, so a document it leaves out cannot be found
    (GOVERNANCE.md section 2)."""
    index_file = root / INDEX_PATH
    if not index_file.is_file():
        return []
    linked: set[str] = set()
    for match in LINK_PATTERN.finditer(index_file.read_text(encoding="utf-8")):
        target = unquote(match.group(1).strip().strip("<>").split("#", 1)[0])
        if not target or "://" in target:
            continue
        try:
            linked.add((index_file.parent / target).resolve().relative_to(root.resolve()).as_posix())
        except ValueError:
            continue
    for spec in [name for name in linked if MODULE_SPEC.fullmatch(name)]:
        module = root / spec
        if not module.is_file():
            continue
        for match in LINK_PATTERN.finditer(module.read_text(encoding="utf-8")):
            target = match.group(1).strip().strip("<>").split("#", 1)[0]
            if re.fullmatch(r"spec/[^/]+\.md", target):
                linked.add(f"{spec.rsplit('/', 1)[0]}/{target}")
    names = (path.relative_to(root).as_posix() for path in files)
    return sorted(
        name for name in names
        if name.startswith("docs/") and name != INDEX_PATH.as_posix()
        and not name.startswith(UNLISTED_DOC_FOLDERS) and name not in linked
    )


def heading_anchors(markdown: str) -> set[str]:
    """The anchors GitHub gives the headings of a document, and its explicit ones."""
    anchors: set[str] = set()
    seen: dict[str, int] = {}
    fence = ""
    for line in markdown.splitlines():
        marker = re.match(r" {0,3}(`{3,}|~{3,})", line)
        if marker:
            if not fence:
                fence = marker.group(1)
            elif marker.group(1).startswith(fence):
                fence = ""
            continue
        if fence:
            continue
        anchors.update(re.findall(r'<a (?:id|name)="([^"]+)"', line))
        heading = re.match(r" {0,3}#{1,6}[ \t]+(.*?)[ \t]*#*$", line)
        if not heading:
            continue
        text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", heading.group(1))
        slug = re.sub(r"[^\w\- ]", "", text.strip().lower()).replace(" ", "-")
        count = seen.get(slug, 0)
        seen[slug] = count + 1
        anchors.add(f"{slug}-{count}" if count else slug)
    return anchors


def local_link_issues(root: Path, markdown_path: Path, markdown: str) -> list[str]:
    """Check local link targets and their headings, not semantic correctness."""
    source = markdown
    issues: list[str] = []
    # Links in examples are literal source, not navigable Markdown links.
    markdown = re.sub(
        r"(?ms)^ {0,3}(`{3,}|~{3,})[^\n]*\n.*?^ {0,3}\1[ \t]*$",
        "",
        markdown,
    )
    # Code spans can hold link-like text, but a link whose text is a code span
    # (for example [`README.md`](README.md)) must still be checked, so the span
    # is replaced by a placeholder rather than removed.
    markdown = re.sub(r"`+[^`\n]*`+", "code", markdown)
    for match in LINK_PATTERN.finditer(markdown):
        target = match.group(1).strip()
        if target.startswith("<") and target.endswith(">"):
            target = target[1:-1]
        target = target.split()[0] if target else ""
        if not target or target.startswith(
            ("https://", "http://", "mailto:", "tel:", "data:", "//")
        ):
            continue
        path_part, _, fragment = target.partition("#")
        target, fragment = unquote(path_part), unquote(fragment)
        if not target:
            if fragment and fragment not in heading_anchors(source):
                issues.append(
                    f"{markdown_path.relative_to(root)}: no heading for link: #{fragment}")
            continue
        # A glob is an example/pattern, not a resolvable Markdown destination.
        if any(char in target for char in "*?[]"):
            continue
        if target.startswith("/"):
            candidate = root / target.lstrip("/")
        else:
            candidate = markdown_path.parent / target
        candidate = candidate.resolve()
        try:
            candidate.relative_to(root.resolve())
        except ValueError:
            issues.append(f"{markdown_path.relative_to(root)}: link escapes repository: {target}")
            continue
        if candidate.is_dir():
            # GitHub and many documentation renderers support directory URLs
            # without requiring a README/index file.
            continue
        elif not candidate.is_file():
            issues.append(f"{markdown_path.relative_to(root)}: broken local link: {target}")
        elif fragment and candidate.suffix.lower() in {".md", ".mdx"}:
            try:
                anchors = heading_anchors(candidate.read_text(encoding="utf-8"))
            except (OSError, UnicodeError):
                continue
            if fragment not in anchors:
                issues.append(
                    f"{markdown_path.relative_to(root)}: no heading for link: {target}#{fragment}")
    return issues



_CODE_EXT = r"(?:ts|tsx|js|mjs|cjs|py|sql|sh|ya?ml|json|css|toml)"
# Structural patterns for a code line number (GOVERNANCE.md section 2, "Code
# references"): path:line, path#Lline, path/line, the S:/C:/D:/A: abbreviations
# of the system-model records, a bare `:line` token and "line N of `file`".
CODE_LINE_PATTERNS = (
    re.compile(r"[\w./-]+\." + _CODE_EXT + r"(?::\d|#L\d|/\d)"),
    re.compile(r"\b[SDCA]:\d{2,5}\b"),
    re.compile(r"`:\d+"),
    re.compile(r"\." + _CODE_EXT + r"`?,? (?:near |at |on )?lines? \d+"),
    re.compile(r"\blines? \d+(?:[-\u2013]\d+)? (?:of|in) `?[\w./-]+\." + _CODE_EXT + r"\b"),
)


def code_line_reference_issues(root: Path, path: Path, text: str) -> list[str]:
    """Report code line-number references; documentation cites files and symbols."""
    issues: list[str] = []
    for number, line in enumerate(text.splitlines(), 1):
        for pattern in CODE_LINE_PATTERNS:
            match = pattern.search(line)
            if match:
                issues.append(
                    f"{path.relative_to(root)}:{number}: code line-number reference "
                    f"'{match.group(0)}' (cite the file and symbol instead)"
                )
                break
    return issues


DOC_SCRIPT_SUFFIXES = {".py", ".mjs", ".js", ".cjs", ".ts", ".sh"}


def scripts_under_docs(root: Path) -> list[str]:
    """Script files tracked under docs/. Documentation is written by hand, so no
    generator may live beside the documents (GOVERNANCE.md section 2)."""
    try:
        result = subprocess.run(
            ["git", "ls-files", "-z", "--", "docs"],
            cwd=root, check=True, capture_output=True, timeout=10,
        )
        paths = [item.decode("utf-8") for item in result.stdout.split(b"\0") if item]
    except (OSError, subprocess.SubprocessError, UnicodeError):
        docs = root / "docs"
        paths = [p.relative_to(root).as_posix() for p in docs.rglob("*") if p.is_file()] if docs.is_dir() else []
    return sorted(p for p in paths if Path(p).suffix.lower() in DOC_SCRIPT_SUFFIXES)


def tracked_csv_files(root: Path) -> list[Path]:
    """Tracked CSV documents; they follow the same no-line-number rule."""
    try:
        result = subprocess.run(
            ["git", "ls-files", "-z", "--", "*.csv"],
            cwd=root, check=True, capture_output=True, timeout=10,
        )
    except (OSError, subprocess.SubprocessError):
        return []
    return sorted(
        root / item.decode("utf-8") for item in result.stdout.split(b"\0")
        if item and (root / item.decode("utf-8")).is_file()
    )


def standalone_diagram_files(root: Path) -> list[str]:
    """Return standalone Mermaid source/render files under docs; diagrams belong in .md."""
    docs = root / "docs"
    if not docs.is_dir():
        return []
    return sorted(
        path.relative_to(root).as_posix()
        for path in docs.rglob("*")
        if path.is_file() and path.suffix.lower() in FORBIDDEN_DIAGRAM_SUFFIXES
    )


def audit(root: Path, strict_links: bool = False) -> dict[str, Any]:
    errors: list[str] = []
    warnings: list[str] = []
    files = markdown_files(root)
    total_bytes = 0
    for path in files:
        try:
            total_bytes += path.stat().st_size
        except OSError as exc:
            errors.append(f"cannot stat {path}: {exc}")

    for path in standalone_diagram_files(root):
        errors.append(
            f"standalone documentation diagram must be embedded in Markdown: {path}"
        )

    if not (root / INDEX_PATH).is_file():
        errors.append(f"missing documentation index: {INDEX_PATH.as_posix()}")
    unindexed = unindexed_documents(root, files)
    errors.extend(f"document is not linked from docs/INDEX.md: {name}" for name in unindexed)

    link_issues: list[str] = []
    for path in files:
        try:
            content = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError) as exc:
            warnings.append(f"cannot read Markdown file {path}: {exc}")
            continue
        link_issues.extend(local_link_issues(root, path, content))
    for path in scripts_under_docs(root):
        errors.append(
            f"script file under docs/ (documentation is written by hand, no generators): {path}"
        )

    for path in [*files, *tracked_csv_files(root)]:
        try:
            content = path.read_text(encoding="utf-8")
        except (OSError, UnicodeError):
            continue
        errors.extend(code_line_reference_issues(root, path, content))

    if strict_links:
        errors.extend(link_issues)
    else:
        warnings.extend(link_issues)

    return {
        "schema_version": 1,
        "source_commit": source_commit(root),
        "scope": (
            "index coverage, local links and the headings they name, Markdown-only diagram policy, the "
            "no-code-line-number rule and no scripts under docs/; "
            "does not validate semantic agreement, implementation claims, approval or test coverage"
        ),
        "inventory": {
            "markdown_files": len(files),
            "markdown_bytes": total_bytes,
        },
        "unindexed_documents": unindexed,
        "local_link_check": {
            "strict": strict_links,
            "issue_count": len(link_issues),
            "issues": link_issues,
            "fragments_checked": True,
        },
        "warnings": warnings,
        "errors": errors,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT)
    parser.add_argument("--json", type=Path, help="write the full machine-readable report")
    parser.add_argument(
        "--strict-links", action="store_true",
        help="treat all broken local Markdown links as errors",
    )
    args = parser.parse_args()
    report = audit(args.root.resolve(), args.strict_links)
    if args.json:
        args.json.parent.mkdir(parents=True, exist_ok=True)
        args.json.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n",
                             encoding="utf-8")
    print(json.dumps({
        "source_commit": report["source_commit"],
        "inventory": report["inventory"],
        "local_link_issue_count": report["local_link_check"]["issue_count"],
        "warnings": len(report["warnings"]),
        "errors": report["errors"],
    }, indent=2))
    return 1 if report["errors"] else 0


if __name__ == "__main__":
    sys.exit(main())
