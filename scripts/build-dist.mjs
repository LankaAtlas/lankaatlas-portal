import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(rootDir, "dist");

const PUBLIC_FILES = [
  "index.html",
  "styles.css",
  "portal.js",
  "sw.js",
  "ecosystem.json",
  "icon.svg",
  "og-card.svg",
  "manifest.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  ".nojekyll"
];

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

for (const file of PUBLIC_FILES) {
  const src = join(rootDir, file);
  if (!existsSync(src)) {
    throw new Error(`Missing required public asset: ${file}`);
  }
  cpSync(src, join(distDir, file));
}

console.log(`Staged ${PUBLIC_FILES.length} public assets into dist/`);
