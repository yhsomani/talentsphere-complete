# TalentSphere — Architecture Knowledge Base

This directory is the executable architecture artifact set for the current repository. It complements [`../ARCHITECTURE.md`](../ARCHITECTURE.md), [`../FLOWMINDMAP.md`](../FLOWMINDMAP.md), and the source-derived [`../mindmap/`](../mindmap/README.md).

## Generated source and authority

The canonical source is [`../mindmap/master/MASTER_PROJECT_GRAPH.json`](../mindmap/master/MASTER_PROJECT_GRAPH.json), regenerated from the repository by `docs/mindmap/tools/`. [`knowledge_graph.json`](knowledge_graph.json) is a deterministic implementation-oriented projection that retains hierarchy, code, data, journeys, APIs, services, tests, and typed relationships while excluding raw document-section sequencing noise. The full source graph remains authoritative for document relationships.

Generated at **2026-12-19T12:47:04Z** from commit `93c1044d12d58480828f6eb02ead55b2251e4357`.

| Measure | Count |
| --- | ---: |
| Architecture nodes | 9,735 |
| Architecture relationships | 21,454 |
| Source graph nodes / edges | 21,006 / 59,759 |
| Node types | 28 |
| Relationship types | 20 |
| Hierarchy levels | 10 |

## Deliverables

- [`knowledge_graph.json`](knowledge_graph.json) — schema `2.0.0`, metadata, source references, nodes, hierarchy fields, evidence, statuses, and typed edges.
- [`explorer.html`](explorer.html) — self-contained searchable, filterable, expandable hierarchy explorer with relationship inspection and focused graph visualization. It embeds the exact JSON graph.
- [`diagrams/`](diagrams/) — seven generated Mermaid sources and rendered SVG/PNG files: overview, technical architecture, data flow, journeys, dependencies, traceability/gaps, and domain maps.
- [`HIERARCHY.md`](HIERARCHY.md), [`DOMAINS.md`](DOMAINS.md), [`TECHNICAL_AND_DATA.md`](TECHNICAL_AND_DATA.md), and [`VERIFICATION_AND_GAPS.md`](VERIFICATION_AND_GAPS.md) — curated architecture references; this generated set points back to the current graph rather than replacing those authority documents.
- [`VALIDATION_REPORT.md`](VALIDATION_REPORT.md) — exact generation and validation results.

## Regeneration

```bash
python3 -I docs/mindmap/tools/extract.py "$W"
python3 -I docs/mindmap/tools/enrich.py "$W"
python3 -I docs/mindmap/tools/generate.py "$W"
python3 -I docs/mindmap/tools/mermaid_master.py "$W"
python3 -I docs/mindmap/tools/generate.py "$W"
python3 -I docs/mindmap/tools/catalog.py "$W"
python3 -I docs/mindmap/tools/docgraph.py
python3 docs/architecture/tools/build_architecture.py
```

Do not commit, push, or deploy generated changes without explicit authorization. Code and tests remain as-built truth; registries and SSOT remain intended product truth.
