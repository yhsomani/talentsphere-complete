#!/usr/bin/env python3
"""Usage: python3 -I docs/mindmap/tools/docgraph.py [<workdir>]

Last step of the pipeline (after the second generate.py and after catalog.py). Adds the document-structure
layer to master/MASTER_PROJECT_GRAPH.json so the graph stays the one canonical dataset. Standard library only.
Read-only on the repository except docs/mindmap/master/MASTER_PROJECT_GRAPH.json and ID_LEDGER.json.
The optional <workdir> is accepted for symmetry with the other steps and is not used.

What the layer contains (all of it reproducible from the Markdown files and the graph):

  DOC  node   one per tracked Markdown file (`git ls-files '*.md'`), level DOCUMENT
  SEC  node   one per ATX heading outside fenced code, level SECTION (depth 1-2) or SUBSECTION (depth 3-6),
              with the GitHub-style anchor, so a section is addressable as <path>#<anchor>
  CONTAINS      document -> top-level section, section -> child section (source: the heading line)
  NEXT_SECTION  between consecutive sibling sections (source: the later heading line)
  LINKS_TO      the innermost section (or document) holding a relative Markdown link -> the linked section,
                or the linked document when the anchor is absent or not found (the note says so)
  DEFINES       the section holding the registry row -> the F-, BR- or J- node whose evidence is that line
  REFERENCES    the section citing an F-, BR- or J- identifier -> the node with that exact id

Not produced, deliberately: TABLE and DIAGRAM nodes; setext headings; links written as reference definitions;
and every relation that needs judgement (GOVERNS, SUPERSEDES, CONFLICTS_WITH, PROPOSES, APPLIES_TO,
EVIDENCED_BY, DESCRIBES). Those stay prose until an owner records them; this tool never infers them.
Authority class and lifecycle are not attached either: they are proposed per document group in
docs/mindmap/DOCUMENTATION_MAP.md section 6 and are not ratified.

Every node and edge carries `layer: document-structure` and a source file and line. The step is idempotent:
it drops its own previous layer and rebuilds it. IDs (DOC-nnn, SEC-nnn) are kept in master/ID_LEDGER.json under
keys starting with `docgraph:`; a renamed heading gets a new ID and the old one is never reused. Run this
step last: catalog.py clears `level` and `parent_id` on nodes that are not its own. The committed graph is
Prettier-formatted, so format it after this step (see docs/mindmap/README.md, "Regenerating").
"""
import bisect
import collections
import json
import os
import posixpath
import re
import subprocess
import sys
import urllib.parse

LAYER = 'document-structure'
REGISTRY_TYPES = ('DOCF', 'DOCBR', 'DOCJ')
FENCE = re.compile(r'^ {0,3}(`{3,}|~{3,})')
HEADING = re.compile(r'^ {0,3}(#{1,6})[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$')
LINK = re.compile(r'!?\[[^\]]*\]\(\s*<?([^)\s>]*)>?(?:\s+"[^"]*")?\s*\)')
CITATION = re.compile(r'(?<![\w-])((?:F|J|BR)-\d+)(?![\w-])')
SCHEME = re.compile(r'^[A-Za-z][A-Za-z0-9+.-]*:')


def _outside_fences(text):
    """Yield (line_number, line) for lines that are not inside a fenced code block (the fence lines are skipped)."""
    fence = None
    for number, line in enumerate(text.split('\n'), 1):
        m = FENCE.match(line)
        if m:
            marker = m.group(1)
            if fence is None:
                fence = marker
            elif marker[0] == fence[0] and len(marker) >= len(fence):
                fence = None
            continue
        if fence is None:
            yield number, line


def slugify(heading):
    """GitHub-style anchor for a heading's text (without the de-duplication suffix)."""
    t = re.sub(r'!?\[([^\]]*)\]\([^)]*\)', r'\1', heading)
    t = t.replace('`', '').replace('*', '').lower()
    t = re.sub(r'[^\w\- ]', '', t)
    return t.replace(' ', '-')


def parse_headings(text):
    heads, seen = [], collections.Counter()
    for number, line in _outside_fences(text):
        m = HEADING.match(line)
        if not m:
            continue
        label = m.group(2).strip()
        slug = slugify(label)
        anchor = slug if seen[slug] == 0 else f'{slug}-{seen[slug]}'
        seen[slug] += 1
        heads.append(dict(depth=len(m.group(1)), text=label, anchor=anchor, line=number))
    return heads


def iter_links(text):
    """Yield (line, path, anchor) for inline links with a relative target; external schemes are skipped."""
    for number, line in _outside_fences(text):
        plain = re.sub(r'`[^`]*`', lambda m: ' ' * len(m.group(0)), line)
        for m in LINK.finditer(plain):
            target = m.group(1)
            if SCHEME.match(target):
                continue
            path, _, anchor = target.partition('#')
            yield number, path, anchor


def iter_citations(text):
    for number, line in _outside_fences(text):
        for m in CITATION.finditer(line):
            yield number, m.group(1)


def resolve_link(src, target, files):
    """Repository path of a relative link target, or None when it leaves the repository or is not a known file."""
    if target == '':
        return src
    target = urllib.parse.unquote(target)
    path = posixpath.normpath(posixpath.join(posixpath.dirname(src), target))
    if path.startswith('..') or path.startswith('/'):
        return None
    if path in files:
        return path
    readme = posixpath.join(path, 'README.md')
    return readme if readme in files else None


def group_of(path):
    parts = path.split('/')
    if parts[0] == 'docs':
        return 'docs' if len(parts) == 2 else f'docs/{parts[1]}'
    return parts[0] if len(parts) > 1 else 'root'


def build_layer(graph, ledger, files, read):
    """Replace the document-structure layer of `graph` (and the `docgraph:` ledger keys) and return statistics."""
    graph['nodes'] = [n for n in graph['nodes'] if n.get('layer') != LAYER]
    graph['edges'] = [e for e in graph['edges'] if e.get('layer') != LAYER]
    existing = {n['id']: n for n in graph['nodes']}
    ids = ledger['ids']
    used = collections.defaultdict(set)
    for value in ids.values():
        prefix, number = value.rsplit('-', 1)
        used[prefix].add(int(number))
    taken = set()

    def allocate(prefix, key):
        k = f'docgraph:{prefix}|{key}'
        if k in taken:
            raise SystemExit(f'duplicate docgraph key {k}')
        taken.add(k)
        if k not in ids:
            number = max(used[prefix] | {0}) + 1
            used[prefix].add(number)
            ids[k] = f'{prefix}-{number:03d}'
        return ids[k]

    nodes, edges = [], []
    edge_seen = set()
    stats = collections.Counter({k: 0 for k in (
        'documents', 'sections', 'links_resolved_to_document', 'links_resolved_to_section', 'links_unresolved_anchor',
        'links_unresolved_anchor_live', 'links_target_not_a_tracked_markdown_file', 'definitions',
        'definitions_without_evidence', 'definitions_without_document', 'definitions_line_out_of_range',
        'references', 'citations_unresolved')})

    def add_edge(src, rel, dst, file, line, note=None, dedupe=True):
        key = (src, rel, dst)
        if dedupe and key in edge_seen:
            return False
        edge_seen.add(key)
        edges.append(dict(src=src, rel=rel, dst=dst, file=file, line=line, note=note, layer=LAYER))
        return True

    files = sorted(files)
    fileset = set(files)
    texts, doc_id, heads_of, sec_ids, line_index, anchor_map = {}, {}, {}, {}, {}, {}

    # ---- documents and sections
    for path in files:
        text = read(path)
        texts[path] = text
        heads = parse_headings(text)
        heads_of[path] = heads
        title = next((h['text'] for h in heads if h['depth'] == 1), posixpath.basename(path))
        d = allocate('DOC', path)
        doc_id[path] = d
        nodes.append(dict(id=d, type='DOC', level='DOCUMENT', name=title, path=path, group=group_of(path),
                          lines=text.count('\n') + (0 if text.endswith('\n') or text == '' else 1), headings=len(heads),
                          parent_id=None, status=None, confidence=None,
                          evidence=[dict(file=path, line=1, symbol=None)], layer=LAYER, notes=[]))
        stack, last_child = [], {}
        sec_ids[path] = []
        for h in heads:
            while stack and stack[-1][0] >= h['depth']:
                stack.pop()
            parent = stack[-1][1] if stack else d
            s = allocate('SEC', f'{path}|{h["anchor"]}')
            sec_ids[path].append(s)
            anchor_map[(path, h['anchor'].lower())] = s
            nodes.append(dict(id=s, type='SEC', level='SECTION' if h['depth'] <= 2 else 'SUBSECTION', name=h['text'],
                              path=path, anchor=h['anchor'], heading_level=h['depth'], parent_id=parent, status=None,
                              confidence=None, evidence=[dict(file=path, line=h['line'], symbol=h['anchor'])],
                              layer=LAYER, notes=[]))
            add_edge(parent, 'CONTAINS', s, path, h['line'])
            if parent in last_child:
                add_edge(last_child[parent], 'NEXT_SECTION', s, path, h['line'])
            last_child[parent] = s
            stack.append((h['depth'], s))
        line_index[path] = [h['line'] for h in heads]
        stats['documents'] += 1
        stats['sections'] += len(heads)

    def holder(path, line):
        """Innermost-preceding section id for a line, or the document id before the first heading."""
        i = bisect.bisect_right(line_index[path], line) - 1
        return sec_ids[path][i] if i >= 0 else doc_id[path]

    # ---- links between documents and sections
    for path in files:
        for line, target, anchor in iter_links(texts[path]):
            dest = resolve_link(path, target, fileset)
            if dest is None:
                stats['links_target_not_a_tracked_markdown_file'] += 1
                continue
            src = holder(path, line)
            note = None
            if anchor:
                dst = anchor_map.get((dest, anchor.lower()))
                if dst is None:
                    dst, note = doc_id[dest], f'anchor not found: #{anchor}'
                    stats['links_unresolved_anchor'] += 1
                    if not path.startswith(('docs/archive/', 'docs/history/')):
                        stats['links_unresolved_anchor_live'] += 1
                else:
                    stats['links_resolved_to_section'] += 1
            else:
                dst = doc_id[dest]
                stats['links_resolved_to_document'] += 1
            if src != dst:
                add_edge(src, 'LINKS_TO', dst, path, line, note)

    # ---- definitions and references of registry identifiers
    registry = {i: n for i, n in existing.items() if n.get('type') in REGISTRY_TYPES}
    defined = set()
    for i in sorted(registry):
        evidence = registry[i].get('evidence') or []
        if not evidence or not evidence[0].get('file'):
            stats['definitions_without_evidence'] += 1
            continue
        file, line = evidence[0]['file'], evidence[0].get('line')
        if file not in fileset:
            stats['definitions_without_document'] += 1
            continue
        if not isinstance(line, int) or line < 1 or line > len(texts[file].split('\n')):
            stats['definitions_line_out_of_range'] += 1
            continue
        add_edge(holder(file, line), 'DEFINES', i, file, line)
        defined.add((file, line, i))
        stats['definitions'] += 1
    for path in files:
        for line, token in iter_citations(texts[path]):
            if token not in registry:
                stats['citations_unresolved'] += 1
                continue
            if (path, line, token) in defined:
                continue
            if add_edge(holder(path, line), 'REFERENCES', token, path, line):
                stats['references'] += 1

    graph['nodes'].extend(nodes)
    graph['edges'].extend(edges)
    for rel, count in collections.Counter(e['rel'] for e in edges).items():
        stats[f'edges_{rel}'] = count
    graph_ids = {n['id'] for n in graph['nodes']}
    stats['dangling_edges'] = sum(1 for e in edges if e['src'] not in graph_ids or e['dst'] not in graph_ids)
    ledger['ids'] = dict(sorted(ids.items()))
    return dict(stats)


def main():
    root = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
    os.chdir(root)
    out = os.path.join(root, 'docs', 'mindmap', 'master')
    gp, lp = os.path.join(out, 'MASTER_PROJECT_GRAPH.json'), os.path.join(out, 'ID_LEDGER.json')
    graph = json.load(open(gp, encoding='utf8'))
    ledger = json.load(open(lp, encoding='utf8'))
    listing = subprocess.run(['git', 'ls-files', '*.md'], capture_output=True, text=True, check=True).stdout
    files = [f for f in listing.split('\n') if f]
    stats = build_layer(graph, ledger, files, lambda p: open(p, encoding='utf8', errors='replace').read())
    problems = []
    if stats['documents'] != len(files):
        problems.append('a tracked Markdown file has no document node')
    if stats['dangling_edges']:
        problems.append(f'{stats["dangling_edges"]} edges point at missing nodes')
    if problems:
        print('VALIDATION FAILED:\n  ' + '\n  '.join(problems))
        sys.exit(1)
    json.dump(graph, open(gp, 'w', encoding='utf8'), indent=2)
    open(gp, 'a').write('\n')
    with open(lp, 'w', encoding='utf8') as fh:
        json.dump(ledger, fh, indent=2)
        fh.write('\n')
    print(json.dumps(stats, indent=1, sort_keys=True))


if __name__ == '__main__':
    main()
