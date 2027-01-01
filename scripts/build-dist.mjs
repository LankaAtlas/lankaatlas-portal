import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(rootDir, "dist");

const PUBLIC_FILES = [
  "styles.css",
  "portal.js",
  "webmcp.js",
  "sw.js",
  "ecosystem.json",
  "icon.svg",
  "og-card.png",
  "og-card.svg",
  "manifest.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "llms-full.txt",
  "auth.md",
  "skills",
  "_headers",
  ".well-known",
  "lankaatlas9f4e2a7c8b1d4e6f3a5c0d.txt",
  ".nojekyll"
];

const DIVISION_ORDER = ["dhamma", "heritage", "ai", "platform"];
const DIVISIONS_EN = {
  dhamma: "I. Canonical & Dhamma Archives",
  heritage: "II. Chronicles & Historical Geography",
  ai: "III. Manuscripts & Research Intelligence",
  platform: "IV. Core Portal, Open API & Protocol Layer"
};
const STATUS_LABELS_EN = {
  live: "Live",
  active: "In Development",
  planned: "Planned"
};

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function replaceBlock(html, marker, inner) {
  const pattern = new RegExp(
    `(<!-- PRERENDER:${marker}:START -->)[\\s\\S]*?(<!-- PRERENDER:${marker}:END -->)`
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing prerender marker PRERENDER:${marker} in index.html`);
  }
  return html.replace(pattern, `$1${inner}$2`);
}

function renderTabs(categories) {
  return categories
    .map(
      (cat, idx) =>
        `<button type="button" class="division-tab" aria-pressed="${idx === 0 ? "true" : "false"}">${escapeHtml(cat.labelEn)}</button>`
    )
    .join("");
}

function renderLedger(projects) {
  return DIVISION_ORDER.map((divKey) => {
    const group = projects.filter((p) => p.category === divKey);
    if (!group.length) return "";
    const rows = group
      .map((p) => {
        const targetUrl = p.liveUrl || p.url;
        const scopeLine = (p.metrics || []).join(" · ");
        return `<article class="ledger-row">
          <div><a class="ledger-domain" href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.domain)}</a></div>
          <div>
            <h4 class="ledger-title">${escapeHtml(p.nameEn)} <span lang="si">· ${escapeHtml(p.nameSi)}</span></h4>
            <p class="ledger-desc">${escapeHtml(p.shortEn)}</p>
            ${scopeLine ? `<div class="ledger-scope">${escapeHtml(scopeLine)}</div>` : ""}
          </div>
          <div><span class="status-indicator status-${escapeHtml(p.status)}"><span class="status-dot" aria-hidden="true"></span><span>${escapeHtml(STATUS_LABELS_EN[p.status] || p.status)}</span></span></div>
          <div class="ledger-actions">
            <a class="editorial-link" href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer">Open ↗</a>
            <a class="editorial-link secondary" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">Source</a>
          </div>
        </article>`;
      })
      .join("\n");
    return `<div class="ledger-group">
      <h3 class="ledger-group-title">${escapeHtml(DIVISIONS_EN[divKey] || divKey)}</h3>
      <div class="ledger-list">${rows}</div>
    </div>`;
  })
    .filter(Boolean)
    .join("\n");
}

function renderStandards(principles) {
  return principles
    .map((pr) => `<dt>${escapeHtml(pr.titleEn)}</dt><dd>${escapeHtml(pr.summaryEn)}</dd>`)
    .join("\n");
}

function renderUrns(urns) {
  return (urns || []).map((u) => `<code>${escapeHtml(u)}</code>`).join("");
}

export function prerenderIndexHtml(sourceHtml, eco) {
  let html = sourceHtml;
  html = replaceBlock(html, "TABS", renderTabs(eco.categories));
  html = replaceBlock(html, "COUNT", `${eco.projects.length} of ${eco.projects.length} entries`);
  html = replaceBlock(html, "LEDGER", renderLedger(eco.projects));
  html = replaceBlock(html, "STANDARDS", renderStandards(eco.organization.principles));
  html = replaceBlock(html, "URNS", renderUrns(eco.developer?.urnExamples));
  return html;
}

const syncSource = process.argv.includes("--sync-source");
const eco = JSON.parse(readFileSync(join(rootDir, "ecosystem.json"), "utf8"));
const srcIndexPath = join(rootDir, "index.html");
const renderedHtml = prerenderIndexHtml(readFileSync(srcIndexPath, "utf8"), eco);

if (syncSource) {
  writeFileSync(srcIndexPath, renderedHtml, "utf8");
}

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });
writeFileSync(join(distDir, "index.html"), renderedHtml, "utf8");

for (const file of PUBLIC_FILES) {
  const src = join(rootDir, file);
  if (!existsSync(src)) {
    throw new Error(`Missing required public asset: ${file}`);
  }
  cpSync(src, join(distDir, file), { recursive: true });
}

console.log(`Pre-rendered index.html and staged ${PUBLIC_FILES.length + 1} public assets into dist/`);
