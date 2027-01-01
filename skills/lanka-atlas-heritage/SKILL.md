---
name: lanka-atlas-heritage
description: Citation-first Sri Lankan historical geography (100 verified sites, 9 routes, 3 hydraulic cascades), Brāhmī & medieval epigraphy (18 inscriptions), and Mahāvaṃsa royal chronicles via read-only LankaAtlas MCP endpoints.
---

# LankaAtlas Sri Lankan Heritage, Epigraphy & Chronicles Skill

## Purpose
Retrieve evidence-tiered Sri Lankan historical geography, archaeological sites, ancient hydraulic systems, inscriptions, and Mahāvaṃsa royal succession records with explicit provenance receipts.

## Endpoints (Read-Only Streamable HTTP MCP, No API Key)
- Historical Geography & Maps (7 tools): `https://mcp.lankaatlas.org/lanka/mcp`
- Epigraphy & Inscriptions (3 tools): `https://mcp.lankaatlas.org/inscriptions/mcp`
- Mahāvaṃsa & Royal Chronicles (3 tools): `https://mcp.lankaatlas.org/chronicles/mcp`
- Open-Data REST API: `https://api.lankaatlas.org/`

## Inputs and results
Initialize the named endpoint and use tools/list for its current input schemas. Use search_sites, search_inscriptions or search_reigns with filters from tools/list. Pass a returned site_id to get_site_dossier or id to get_inscription. Return the matching records and their source references. Report missing evidence explicitly.

## Provenance & Operational Limitations
- Keep archaeological evidence, inscriptions, and historical chronicles (Mahāvaṃsa) strictly separated.
- Preserve nullable/uncertain chronicle dates rather than inventing precise regnal years.
- Cite stable `lanka:*` URNs and primary edition locators returned by the tools.
