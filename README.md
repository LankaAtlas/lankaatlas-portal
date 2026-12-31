# LankaAtlas.org · ලංකා ඇට්ලස්

**Main public platform and ecosystem gateway for [LankaAtlas.org](https://lankaatlas.org/) — open, citation-first digital humanities, historical geography, Buddhist textual research, and AI infrastructure for Sri Lanka.**

## Unified Ecosystem (`*.lankaatlas.org`)

| Domain | Project | Pillar | Source Repository |
| --- | --- | --- | --- |
| `lankaatlas.org` | **LankaAtlas Main Platform** | Core Portal | [LankaAtlas/lankaatlas-portal](https://github.com/LankaAtlas/lankaatlas-portal) |
| `dhamma.lankaatlas.org` | **DhammaAtlas** | Canon & Dhamma | [DhammaAtlas/dhamma-atlas](https://github.com/DhammaAtlas/dhamma-atlas) |
| `tipitaka.lankaatlas.org` | **Tipiṭaka Cosmos** | Canon & Dhamma | [DhammaAtlas/tipitaka-knowledge-graph](https://github.com/DhammaAtlas/tipitaka-knowledge-graph) |
| `jataka.lankaatlas.org` | **Jātaka Cosmos** | Canon & Dhamma | [DhammaAtlas/jataka-knowledge-graph](https://github.com/DhammaAtlas/jataka-knowledge-graph) |
| `waharaka.lankaatlas.org` | **Waharaka Deshana** | Canon & Dhamma | [DhammaAtlas/waharaka-deshana-cosmos](https://github.com/DhammaAtlas/waharaka-deshana-cosmos) |
| `history.lankaatlas.org` | **Mahāvaṃsa & Chronicles** | History & Geography | [DhammaAtlas/buddhist-historical-atlas](https://github.com/DhammaAtlas/buddhist-historical-atlas) |
| `maps.lankaatlas.org` | **Ancient Geography & Maps** | History & Geography | [LankaAtlas/lankaatlas-core](https://github.com/LankaAtlas/lankaatlas-core) |
| `manuscripts.lankaatlas.org` | **Manuscript AI** | Manuscripts & AI | [DhammaAtlas/manuscript-intelligence-platform](https://github.com/DhammaAtlas/manuscript-intelligence-platform) |
| `research.lankaatlas.org` | **AI Research Agents** | Manuscripts & AI | [DhammaAtlas/dhamma-research-agents](https://github.com/DhammaAtlas/dhamma-research-agents) |
| `api.lankaatlas.org` | **Public Open API & Ontology** | Core, API & MCP | [DhammaAtlas/dhamma-ontology](https://github.com/DhammaAtlas/dhamma-ontology) |
| `mcp.lankaatlas.org` | **AI & MCP Integration** | Core, API & MCP | [DhammaAtlas/dhamma-research-mcp](https://github.com/DhammaAtlas/dhamma-research-mcp) |

## Features

- **Zero-Dependency Static Architecture**: Pure HTML5, CSS3, and ES Modules — instant edge load times, no bundler lock-in.
- **Bilingual (English / සිංහල)**: Full live language toggle persisted in `localStorage`.
- **Heritage Dark & Daylight Parchment Themes**: Harmonized with `DhammaAtlas`, `Tipiṭaka Cosmos`, and `Jātaka Cosmos`.
- **Interactive SVG Subdomain Constellation**: Click or hover any orbital node to inspect its mission and jump to its card.
- **Live Search & Category Filtering**: Filter all 11 domains instantly (press `/` to focus search).
- **Machine-Readable Endpoints**: `/ecosystem.json`, `/llms.txt`, `/sitemap.xml`, `/robots.txt`, and PWA `manifest.webmanifest` + `sw.js`.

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
