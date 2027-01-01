# auth.md

LankaAtlas and DhammaAtlas public research services accept anonymous requests. No agent registration, identity proof, credential exchange or account claim is needed.

Canonical URL: https://lankaatlas.org/auth.md

## Authentication Model: Anonymous Read-Only Public Access

All public LankaAtlas and DhammaAtlas REST APIs (`https://api.lankaatlas.org/`) and Model Context Protocol (MCP) endpoints (`https://mcp.lankaatlas.org/*`) are **public, stateless, and read-only**.

- **API keys**: Not required.
- **OAuth / OIDC tokens**: Not required and not issued.
- **User accounts / registration**: Not required.
- **Write operations**: Disabled (`GET` / `OPTIONS` on REST APIs; `POST` JSON-RPC read-only tools on MCP).

The citation audit agent at https://mcp.lankaatlas.org/a2a accepts anonymous A2A 1.0 SendMessage requests for public catalogue URNs. The directory search accepts GET queries at https://lankaatlas.org/.well-known/search?q=history. Send only public identifiers and search terms.

## Rate Limits & Abuse Protection

To preserve fair access on free-tier infrastructure, Cloudflare edge rate limiting is active on:

- `https://mcp.lankaatlas.org/*`
- `https://api.lankaatlas.org/*`

Treat the two hosts as sharing a request budget. In a production check, 30 consecutive MCP health requests succeeded. The next returned HTTP 429 with Retry-After of 10 seconds. The API also returned 429 during that window. Both recovered after the delay. This observation is not a guaranteed quota.

On HTTP 429, pause requests to both hosts for the Retry-After interval. If the header is absent, use exponential backoff with jitter. Cache discovery documents according to their response headers and avoid parallel retries.

The gateway limits MCP requests to 16 KiB and core JSON responses to 64 KiB.

## Content Usage Rights & AI Crawler Policy

Use these services for targeted research. Avoid bulk harvesting. Follow robots.txt and the licence of each source. Access does not grant training or redistribution rights. Keep modern commentary distinct from canonical texts and cite the original evidence.

## Machine-Readable Discovery

- RFC 9727 API Catalog: https://lankaatlas.org/.well-known/api-catalog
- MCP Server Card: https://lankaatlas.org/.well-known/mcp.json
- OpenAPI 3.1 Specification: https://api.lankaatlas.org/v1/openapi.json
- Agent Skills Index: https://lankaatlas.org/.well-known/agent-skills/index.json
