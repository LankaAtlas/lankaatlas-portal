# LankaAtlas.org · ලංකා ඇට්ලස්

**Main public platform and ecosystem gateway for [LankaAtlas.org](https://lankaatlas.org/) — open, citation-first digital humanities, historical geography, Buddhist textual research, and AI infrastructure for Sri Lanka.**

- **Main Portal:** https://lankaatlas.org/
- **DhammaAtlas & Quote Verifier:** https://dhamma.lankaatlas.org/ ([`/verify/`](https://dhamma.lankaatlas.org/verify/))
- **Public Read-Only MCP Endpoint (No API Key):** https://mcp.lankaatlas.org/api/mcp ([Health](https://mcp.lankaatlas.org/healthz))

## Unified Ecosystem (`*.lankaatlas.org`)

| Domain | Status | Project | Pillar | Source Repository |
| --- | --- | --- | --- | --- |
| [**lankaatlas.org**](https://lankaatlas.org/) | Live | **LankaAtlas Main Platform** | Core Portal | [LankaAtlas/lankaatlas-portal](https://github.com/LankaAtlas/lankaatlas-portal) |
| [**dhamma.lankaatlas.org**](https://dhamma.lankaatlas.org/) | Live | **DhammaAtlas** | Canon & Dhamma | [DhammaAtlas/dhamma-atlas](https://github.com/DhammaAtlas/dhamma-atlas) |
| [**tipitaka.lankaatlas.org**](https://tipitaka.lankaatlas.org/) | Live | **Tipiṭaka Cosmos** | Canon & Dhamma | [DhammaAtlas/tipitaka-knowledge-graph](https://github.com/DhammaAtlas/tipitaka-knowledge-graph) |
| [**jataka.lankaatlas.org**](https://jataka.lankaatlas.org/) | Live | **Jātaka Cosmos** | Canon & Dhamma | [DhammaAtlas/jataka-knowledge-graph](https://github.com/DhammaAtlas/jataka-knowledge-graph) |
| [**history.lankaatlas.org**](https://history.lankaatlas.org/) | Live | **Buddhist Historical Atlas** | History & Geography | [DhammaAtlas/buddhist-historical-atlas](https://github.com/DhammaAtlas/buddhist-historical-atlas) |
| [**mcp.lankaatlas.org/api/mcp**](https://mcp.lankaatlas.org/api/mcp) | Live | **AI & MCP Integration** | Core, API & MCP | [DhammaAtlas/dhamma-research-mcp](https://github.com/DhammaAtlas/dhamma-research-mcp) |
| [`puredhamma.lankaatlas.org`](https://github.com/DhammaAtlas/puredhamma-cosmos) | In Development | **PureDhamma Cosmos** | Canon & Dhamma | [DhammaAtlas/puredhamma-cosmos](https://github.com/DhammaAtlas/puredhamma-cosmos) |
| [`maps.lankaatlas.org`](https://github.com/LankaAtlas/lankaatlas-core) | In Development | **Ancient Geography & Maps** | History & Geography | [LankaAtlas/lankaatlas-core](https://github.com/LankaAtlas/lankaatlas-core) |
| [`manuscripts.lankaatlas.org`](https://github.com/DhammaAtlas/manuscript-intelligence-platform) | In Development | **Manuscript AI** | Manuscripts & AI | [DhammaAtlas/manuscript-intelligence-platform](https://github.com/DhammaAtlas/manuscript-intelligence-platform) |
| [`research.lankaatlas.org`](https://github.com/DhammaAtlas/dhamma-research-agents) | In Development | **AI Research Agents** | Manuscripts & AI | [DhammaAtlas/dhamma-research-agents](https://github.com/DhammaAtlas/dhamma-research-agents) |
| [`api.lankaatlas.org`](https://github.com/DhammaAtlas/dhamma-ontology) | In Development | **Public Open API & Ontology** | Core, API & MCP | [DhammaAtlas/dhamma-ontology](https://github.com/DhammaAtlas/dhamma-ontology) |

## Machine-Readable & AI Access

- **AI Discovery Files:** [`https://lankaatlas.org/llms.txt`](https://lankaatlas.org/llms.txt) · [`https://lankaatlas.org/llms-full.txt`](https://lankaatlas.org/llms-full.txt) · [`https://lankaatlas.org/ecosystem.json`](https://lankaatlas.org/ecosystem.json)
- **Sitemap:** [`https://lankaatlas.org/sitemap.xml`](https://lankaatlas.org/sitemap.xml)
- **Public Read-Only MCP Endpoint:** `https://mcp.lankaatlas.org/api/mcp` (Streamable HTTP, no API key required; health check at `https://mcp.lankaatlas.org/healthz`)
- **Stable URN Grammar:** `dhamma:concept/<id>` · `dhamma:tipitaka/<sutta_uid>` · `dhamma:jataka/<id>` · `dhamma:place/<id>` · `lanka:inscription/<id>`

## Features

- **Zero-Dependency Static Architecture**: Pure HTML5, CSS3, and ES Modules — instant edge load times, no bundler lock-in.
- **Bilingual (English / සිංහල)**: Full live language toggle persisted in `localStorage`.
- **Heritage Dark & Daylight Parchment Themes**: Harmonized with `DhammaAtlas`, `Tipiṭaka Cosmos`, and `Jātaka Cosmos`.
- **Interactive SVG Subdomain Constellation**: Click or hover any orbital node to inspect its mission and jump to its card.
- **Live Search & Category Filtering**: Filter all public domains instantly (press `/` to focus search).
- **Machine-Readable Endpoints**: `/ecosystem.json`, `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`, `/robots.txt`, and PWA `manifest.webmanifest` + `sw.js`.

## Local Development

Requires Node.js 20+ (no `npm install` needed):

```bash
# Run local preview server at http://127.0.0.1:4173
npm run dev

# Run syntax checks, automated tests, and stage ./dist
npm run verify
```

## Deployment Workflows

### 1. Cloudflare Workers (`lankaatlas.org` & `www.lankaatlas.org`)

Configured via [`wrangler.jsonc`](./wrangler.jsonc) and [`.github/workflows/cloudflare-deploy.yml`](./.github/workflows/cloudflare-deploy.yml).

Add these two repository (or organization) secrets in GitHub **Settings → Secrets and variables → Actions**:

- `CLOUDFLARE_API_TOKEN` — API token with **Workers Scripts: Edit** and **Zone/DNS** permissions for `lankaatlas.org`
- `CLOUDFLARE_ACCOUNT_ID` — Your Cloudflare Account ID

Once added, every push to `main` automatically tests, builds `./dist`, and deploys directly to `lankaatlas.org` and `www.lankaatlas.org` with Cloudflare custom domains.

### 2. GitHub Pages Mirror

[`.github/workflows/pages-deploy.yml`](./.github/workflows/pages-deploy.yml) automatically builds and publishes a mirror to GitHub Pages once **Settings → Pages → Source: GitHub Actions** is enabled.

### 3. Continuous Integration

[`.github/workflows/ci.yml`](./.github/workflows/ci.yml) validates JS syntax, runs the automated test suite (`tests/portal.test.mjs`), and verifies `./dist` staging on every PR and push.

## License

MIT
