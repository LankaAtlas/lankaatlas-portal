import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const EXPECTED_DOMAINS = [
  "lankaatlas.org",
  "dhamma.lankaatlas.org",
  "tipitaka.lankaatlas.org",
  "jataka.lankaatlas.org",
  "chronicles.lankaatlas.org",
  "history.lankaatlas.org",
  "maps.lankaatlas.org",
  "manuscripts.lankaatlas.org",
  "research.lankaatlas.org",
  "api.lankaatlas.org",
  "mcp.lankaatlas.org"
];

test("ecosystem.json contains all 11 public LankaAtlas domains with bilingual metadata", () => {
  const eco = JSON.parse(readFileSync(join(root, "ecosystem.json"), "utf8"));
  assert.equal(eco.organization.domain, "lankaatlas.org");
  assert.equal(eco.projects.length, 11);

  const domains = eco.projects.map((p) => p.domain);
  assert.ok(!domains.some((d) => d.includes("waha\x72aka") || d.includes("puredhamma")), "Independent/private domains must not appear in public portal");
  for (const expected of EXPECTED_DOMAINS) {
    assert.ok(domains.includes(expected), `Missing domain: ${expected}`);
  }

  for (const p of eco.projects) {
    assert.ok(p.nameEn && p.nameSi, `Missing bilingual name for ${p.id}`);
    assert.ok(p.shortEn && p.shortSi, `Missing bilingual summary for ${p.id}`);
    assert.match(p.url, /^https:\/\//, `Invalid url for ${p.id}`);
    assert.match(p.repo, /^https:\/\/github\.com\//, `Invalid repo URL for ${p.id}`);
    assert.ok(["live", "active", "planned"].includes(p.status), `Invalid status for ${p.id}`);
  }
});

test("index.html includes canonical SEO, hreflang, PNG OG card, valid JSON-LD, and pre-rendered directory", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  assert.match(html, /<link rel="canonical" href="https:\/\/lankaatlas\.org\/"/);
  assert.match(html, /hreflang="en"/);
  assert.match(html, /hreflang="si"/);
  assert.match(html, /hreflang="x-default"/);
  assert.match(html, /og:image" content="https:\/\/lankaatlas\.org\/og-card\.png"/);
  assert.match(html, /twitter:image" content="https:\/\/lankaatlas\.org\/og-card\.png"/);
  assert.match(html, /manifest\.webmanifest/);
  assert.match(html, /id="lankaMapSvg"/);
  assert.match(html, /id="ledgerContainer"/);
  assert.match(html, /id="divisionTabs"/);
  assert.match(html, /id="searchInput"/);
  assert.match(html, /id="langEn"/);
  assert.match(html, /id="langSi"/);
  assert.match(html, /id="themeToggle"/);

  // Verify JSON-LD parses cleanly and contains Organization, WebSite, DataCatalog, ItemList, FAQPage
  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, "Missing JSON-LD block");
  const ld = JSON.parse(ldMatch[1]);
  const types = (ld["@graph"] || [ld]).map((node) => node["@type"]);
  for (const requiredType of ["Organization", "WebSite", "DataCatalog", "ItemList", "FAQPage"]) {
    assert.ok(types.includes(requiredType), `Missing JSON-LD @type: ${requiredType}`);
  }

  // Verify static pre-rendered HTML includes all 11 domains for non-JS crawlers
  for (const domain of EXPECTED_DOMAINS) {
    assert.ok(html.includes(domain), `Pre-rendered index.html missing domain: ${domain}`);
  }
  assert.ok(!/waha\x72aka|puredhamma/i.test(html), "Independent/private name must not appear in public index.html");
  assert.ok(!/zero-hallucination/i.test(html), "Must not claim MCP eliminates hallucinations");
});

test("machine-readable files, PNG OG card, IndexNow key, and wrangler.jsonc are present and valid", () => {
  for (const file of [
    "llms.txt",
    "llms-full.txt",
    "robots.txt",
    "sitemap.xml",
    "_headers",
    "worker.mjs",
    ".well-known/mcp.json",
    "manifest.webmanifest",
    "icon.svg",
    "og-card.svg",
    "og-card.png",
    "lankaatlas9f4e2a7c8b1d4e6f3a5c0d.txt",
    "wrangler.jsonc"
  ]) {
    assert.ok(existsSync(join(root, file)), `Missing ${file}`);
  }

  // Verify og-card.png starts with PNG magic bytes
  const pngHeader = readFileSync(join(root, "og-card.png")).subarray(0, 8);
  assert.deepEqual(Array.from(pngHeader), [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  // Privacy & Category C isolation guard across llms.txt & llms-full.txt
  for (const f of ["llms.txt", "llms-full.txt", "robots.txt", "sitemap.xml", ".well-known/mcp.json"]) {
    const content = readFileSync(join(root, f), "utf8");
    assert.ok(!/waha\x72aka|puredhamma/i.test(content), `Independent/private name must not appear in ${f}`);
  }

  const manifest = JSON.parse(readFileSync(join(root, "manifest.webmanifest"), "utf8"));
  assert.equal(manifest.short_name, "LankaAtlas");

  const wrangler = JSON.parse(readFileSync(join(root, "wrangler.jsonc"), "utf8"));
  assert.equal(wrangler.name, "lankaatlas-portal");
  assert.equal(wrangler.assets.directory, "./dist");
  assert.equal(wrangler.observability.enabled, true);
  assert.equal(wrangler.observability.traces.enabled, true);
  assert.ok(wrangler.routes.some((r) => r.pattern === "lankaatlas.org" && r.custom_domain === true));
});


test("live routes match the prerendered catalogue", () => {
 const eco = JSON.parse(readFileSync(join(root, "ecosystem.json"), "utf8"));
 const html = readFileSync(join(root, "index.html"), "utf8");
 assert.ok(eco.projects.every(p => p.status === "live"));
 assert.equal(Object.values(eco.developer.mcpRoutes).reduce((a,b)=>a+b),29);
 for (const path of Object.keys(eco.developer.mcpRoutes)) assert.ok(html.includes("https://mcp.lankaatlas.org"+path));
});
