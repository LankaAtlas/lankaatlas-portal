---
name: dhamma-atlas-research
description: Evidence-grounded Pāli and Sinhala Buddhist textual research across Dhamma Ontology, Tipiṭaka Cosmos, Jātaka Cosmos (550 catalogue), Buddhist Historical Atlas (30 sites), and Quote Verification via the read-only DhammaAtlas MCP endpoint.
---

# DhammaAtlas Research Skill

## Purpose
Query verified, quote-free canonical Buddhist reference datasets and verify widely circulated Buddha quotes against pinned primary editions (Buddha Jayanthi Tipiṭaka / Tipitaka.lk and SuttaCentral Bilara CC0).

## Endpoint
- Read-only Streamable HTTP MCP: `https://mcp.lankaatlas.org/dhamma/mcp` (no API key required)
- Human portal & documentation: `https://dhamma.lankaatlas.org/developers/`

## Available Tools (11 Read-Only Tools)
- `corpus_overview` — Verified coverage counts, SHA-256 snapshot identity, and scope boundaries.
- `search_concepts` / `get_concept_profile` — Search and inspect canonical doctrinal concepts (`dhamma:concept/<id>`).
- `search_jatakas` / `get_jataka_story` / `trace_jataka_character` — Search the 550-title Sinhala Jātaka catalogue and trace characters.
- `search_historical_places` / `get_historical_place` — Evidence-tiered South & Southeast Asian Buddhist sites (`dhamma:place/<id>`).
- `resolve_urn` / `cite` — Deterministic URN resolution and citation formatting.
- `verify_quote` — Audit viral or attributed quotes against the verified 40-entry misattributions ledger.

## Inputs and results
Initialize the named endpoint and use tools/list for its current input schemas. Supply query to search_concepts, text to verify_quote, or an identifier to the corresponding lookup. Return matched IDs, source links and attribution caveats. Report missing evidence explicitly.

## Provenance & Operational Limitations
- Never present modern interpretations or commentaries as early canonical Pāli evidence.
- An empty search result reflects indexed coverage only and never proves absence from Buddhist literature.
- Public datasets are quote-free and link to authoritative primary editions; do not fabricate Pāli verses.
