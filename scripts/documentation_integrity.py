#!/usr/bin/env python3
"""Validate the proposed canonical document registry and report local Markdown links.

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

LIFECYCLE_STATES = {
    "CURRENT", "PROPOSED", "APPROVED", "SUPERSEDED",
    "HISTORICAL", "GENERATED", "DEPRECATED", "UNVERIFIED",
}
REGISTRY_PATH = Path("docs/governance/DOCUMENT_REGISTRY.md")
AUTHORITY_PATH = Path("docs/governance/DOCUMENT_AUTHORITY.md")
TABLE_HEADING = "## 2. Canonical document records"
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


def table_section(markdown: str, heading: str) -> str:
    start = markdown.find(heading)
    if start < 0:
        return ""
    end = markdown.find("\n## ", start + len(heading))
    return markdown[start:] if end < 0 else markdown[start:end]


def parse_registry_records(markdown: str) -> tuple[list[dict[str, str]], list[str]]:
    section = table_section(markdown, TABLE_HEADING)
    errors: list[str] = []
    if not section:
        return [], [f"missing required section: {TABLE_HEADING}"]

    rows: list[dict[str, str]] = []
    header: list[str] | None = None
    for line in section.splitlines():
        if not line.lstrip().startswith("|"):
            continue
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if not cells or all(re.fullmatch(r":?-{3,}:?", cell) for cell in cells):
            continue
        if header is None:
            header = cells
            required = {
                "Document identity (repository-relative path)", "Purpose / title",
                "Authority role", "Lifecycle", "Accountable owner",
                "Verification scope / dependencies", "Supersession",
            }
            missing = required - set(header)
            if missing:
                errors.append(f"registry table missing columns: {sorted(missing)}")
            continue
        if len(cells) != len(header):
            errors.append(f"registry row has {len(cells)} cells; expected {len(header)}")
            continue
        row = dict(zip(header, cells))
        match = re.search(r"\[([^\]]+)\]\(([^)]+)\)", row.get(
            "Document identity (repository-relative path)", ""
        ))
        if not match:
            errors.append("registry identity must be a Markdown link with a repository-relative path label")
            continue
        identity = match.group(1).strip()
        target = match.group(2).strip().split()[0].strip("<>")
        target = target.split("#", 1)[0]
        row["path"] = unquote(identity)
        row["target"] = unquote(target)
        rows.append(row)
    if header is None:
        errors.append("registry table has no header")
    return rows, errors


def local_link_issues(root: Path, markdown_path: Path, markdown: str) -> list[str]:
    """Check local link targets, not fragments or semantic correctness."""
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
        target = unquote(target.split("#", 1)[0])
        if not target:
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

    registry_file = root / REGISTRY_PATH
    authority_file = root / AUTHORITY_PATH
    if not registry_file.is_file():
        errors.append(f"missing document registry: {REGISTRY_PATH.as_posix()}")
        registry_text = ""
    else:
        registry_text = registry_file.read_text(encoding="utf-8")
    if not authority_file.is_file():
        errors.append(f"missing authority proposal: {AUTHORITY_PATH.as_posix()}")
        authority_text = ""
    else:
        authority_text = authority_file.read_text(encoding="utf-8")

    rows, parse_errors = parse_registry_records(registry_text)
    errors.extend(parse_errors)
    seen_paths: set[str] = set()
    seen_purposes: set[str] = set()
    invalid_statuses: list[str] = []
    unresolved_owners: list[str] = []
    for row in rows:
        path = row["path"]
        normalized = Path(path).as_posix()
        if normalized in seen_paths:
            errors.append(f"duplicate document identity: {normalized}")
        seen_paths.add(normalized)
        purpose = row.get("Purpose / title", "").strip().casefold()
        if purpose in seen_purposes:
            errors.append(f"duplicate registry purpose/title: {row.get('Purpose / title', '')}")
        seen_purposes.add(purpose)
        lifecycle = row.get("Lifecycle", "").strip()
        if lifecycle not in LIFECYCLE_STATES:
            invalid_statuses.append(f"{normalized}: {lifecycle or '<empty>'}")
        if not row.get("Purpose / title", "").strip():
            errors.append(f"missing purpose/title: {normalized}")
        if not row.get("Authority role", "").strip():
            errors.append(f"missing authority role: {normalized}")
        if not row.get("Accountable owner", "").strip():
            errors.append(f"missing accountable-owner state: {normalized}")
        target_path = (root / REGISTRY_PATH.parent / row["target"]).resolve()
        try:
            resolved_identity = target_path.relative_to(root.resolve()).as_posix()
        except ValueError:
            errors.append(f"registry target escapes repository: {normalized}")
            resolved_identity = ""
        if not target_path.is_file():
            errors.append(f"registry target does not exist: {normalized}")
        elif resolved_identity != normalized:
            errors.append(
                f"registry identity/link target mismatch: {normalized} -> {resolved_identity}"
            )
        if not row.get("Verification scope / dependencies", "").strip():
            errors.append(f"missing verification scope: {normalized}")
        if not row.get("Supersession", "").strip():
            errors.append(f"missing supersession state: {normalized}")
        if row.get("Accountable owner", "").startswith("UNASSIGNED"):
            unresolved_owners.append(normalized)
    if invalid_statuses:
        errors.append(f"invalid lifecycle values: {invalid_statuses}")

    if "DOCUMENT_REGISTRY.md" not in authority_text:
        errors.append("authority proposal must refer to the canonical document registry")
    if "until an owner ratifies" not in authority_text.lower():
        errors.append("authority proposal must preserve the existing governance gate")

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
            "document registry structure, local links, Markdown-only diagram policy and the "
            "no-code-line-number rule and no scripts under docs/; "
            "does not validate semantic agreement, implementation claims, approval or test coverage"
        ),
        "inventory": {
            "markdown_files": len(files),
            "markdown_bytes": total_bytes,
        },
        "registry": {
            "records": len(rows),
            "unassigned_accountable_owners": unresolved_owners,
            "duplicate_paths": sorted(path for path in seen_paths
                                      if sum(1 for row in rows if row["path"] == path) > 1),
        },
        "local_link_check": {
            "strict": strict_links,
            "issue_count": len(link_issues),
            "issues": link_issues,
            "fragments_checked": False,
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
        "registry_records": report["registry"]["records"],
        "unassigned_owner_count": len(report["registry"]["unassigned_accountable_owners"]),
        "local_link_issue_count": report["local_link_check"]["issue_count"],
        "warnings": len(report["warnings"]),
        "errors": report["errors"],
    }, indent=2))
    return 1 if report["errors"] else 0


if __name__ == "__main__":
    sys.exit(main())
