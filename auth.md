# LankaAtlas & DhammaAtlas — Public Access & Authentication Policy

Canonical URL: https://lankaatlas.org/auth.md

## Authentication Model: Anonymous Read-Only Public Access

All public LankaAtlas and DhammaAtlas REST APIs (`https://api.lankaatlas.org/`) and Model Context Protocol (MCP) endpoints (`https://mcp.lankaatlas.org/*`) are **public, stateless, and read-only**.

- **API keys**: Not required.
- **OAuth / OIDC tokens**: Not required and not issued.
- **User accounts / registration**: Not required.
- **Write operations**: Disabled (`GET` / `OPTIONS` on REST APIs; `POST` JSON-RPC read-only tools on MCP).

## Rate Limits & Abuse Protection

To preserve fair access on free-tier infrastructure, Cloudflare edge rate limiting is active on:

- `https://mcp.lankaatlas.org/*`
- `https://api.lankaatlas.org/*`

Clients exceeding burst thresholds receive `HTTP 429 Too Many Requests` and should apply exponential backoff. The gateway limits MCP requests to 16 KiB and core JSON responses to 64 KiB. No fixed request quota is promised. Respect Retry-After when supplied.

## Content Usage Rights & AI Crawler Policy

Use these services for targeted research. Avoid bulk harvesting. Follow robots.txt and the licence of each source. Access does not grant training or redistribution rights. Keep modern commentary distinct from canonical texts and cite the original evidence.

## Machine-Readable Discovery

- RFC 9727 API Catalog: https://lankaatlas.org/.well-known/api-catalog
- MCP Server Card: https://lankaatlas.org/.well-known/mcp.json
- OpenAPI 3.1 Specification: https://api.lankaatlas.org/v1/openapi.json
- Agent Skills Index: https://lankaatlas.org/.well-known/agent-skills/index.json
