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
  "puredhamma.lankaatlas.org",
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
  assert.ok(!domains.some((d) => d.includes("waharaka")), "Private Waharaka domain must not appear in public portal");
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

test("index.html includes canonical SEO, PWA manifest, cartographic plate, and ledger nodes", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  assert.match(html, /<link rel="canonical" href="https:\/\/lankaatlas\.org\/"/);
  assert.match(html, /manifest\.webmanifest/);
  assert.match(html, /id="lankaMapSvg"/);
  assert.match(html, /id="ledgerContainer"/);
  assert.match(html, /id="divisionTabs"/);
  assert.match(html, /id="searchInput"/);
  assert.match(html, /id="langEn"/);
  assert.match(html, /id="langSi"/);
  assert.match(html, /id="themeToggle"/);
});

test("machine-readable files and wrangler.jsonc are present and valid", () => {
  for (const file of [
    "llms.txt",
    "robots.txt",
    "sitemap.xml",
    "manifest.webmanifest",
    "icon.svg",
    "og-card.svg",
    "wrangler.jsonc"
  ]) {
    assert.ok(existsSync(join(root, file)), `Missing ${file}`);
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
