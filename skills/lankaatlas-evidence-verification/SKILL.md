---
name: lankaatlas-evidence-verification
description: Deterministic URN resolution, 11-class evidence taxonomy lookup, LankaAtlas v1 Epistemic Evidence Envelope validation, and EDEL scholarly contradiction detection via the core federated MCP and Open API.
---

# LankaAtlas Evidence Verification & Provenance Skill

## Purpose
Validate structured scholarly claims, classify evidence accurately across the 11-class LankaAtlas/DhammaAtlas taxonomy, resolve stable `dhamma:*` and `lanka:*` URNs, and detect contradictions without silently overwriting competing claims.

## Endpoints (Read-Only, No API Key)
- Core Federated MCP (5 tools): `https://mcp.lankaatlas.org/mcp`
  - `federated_overview`
  - `resolve_urn`
  - `validate_evidence_envelope`
  - `detect_epistemic_conflicts`
  - `get_evidence_taxonomy`
- Open API & JSON Schema: `https://api.lankaatlas.org/v1/openapi.json` and `https://api.lankaatlas.org/schema/evidence-envelope/v1.json`

## Inputs and results
Initialize the named endpoint and use tools/list for its current input schemas. Supply urn to resolve_urn, envelope to validate_evidence_envelope, or envelopes to detect_epistemic_conflicts. Report the resolved link, validation errors or conflicting claims with evidence references. Report missing evidence explicitly.

## Provenance & Operational Limitations
- MCP tools support evidence-grounded retrieval and citation verification; they do not guarantee zero errors without human scholarly review.
- Where sources disagree, surface the conflict explicitly using `detect_epistemic_conflicts`.
