import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { prefersMarkdown, handleRequest } from "../worker.mjs";
import { createLankaAtlasWebMcpTools, registerLankaAtlasWebMcp } from "../webmcp.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("robots.txt has no conflicting AI-training Allow rules and preserves search + sitemap", () => {
  const robots = readFileSync(join(root, "robots.txt"), "utf8");
  for (const trainingBot of ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "Bytespider", "CCBot"]) {
    assert.ok(!new RegExp(`User-agent:\\s*${trainingBot}\\b`, "i").test(robots), `Conflicting training bot found: ${trainingBot}`);
  }
  assert.match(robots, /User-agent:\s*Googlebot/i);
  assert.match(robots, /User-agent:\s*OAI-SearchBot/i);
  assert.match(robots, /Sitemap:\s*https:\/\/lankaatlas\.org\/sitemap\.xml/);
  assert.ok(!/Content-Signal:/i.test(robots), "Do not duplicate Cloudflare managed Content-Signal inside robots.txt");
});

test("prefersMarkdown correctly evaluates RFC 9110 Accept quality values", () => {
  assert.equal(prefersMarkdown("text/markdown"), true);
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.9"), true);
  assert.equal(prefersMarkdown("text/markdown;q=0.9, text/html;q=0.9"), true);
  assert.equal(prefersMarkdown("text/html, text/markdown;q=0.9"), false);
  assert.equal(prefersMarkdown("text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"), false);
  assert.equal(prefersMarkdown("text/markdown;q=0, text/html;q=0.5"), false);
  assert.equal(prefersMarkdown("*/*"), false);
  assert.equal(prefersMarkdown("text/markdown;q=0.8, */*;q=0.9"), false);
  assert.equal(prefersMarkdown(""), false);
  assert.equal(prefersMarkdown(null), false);
});

test("worker serves Markdown with Vary: Accept, canonical Link, Content-Signal, and excludes private content", async () => {
  const llms = readFileSync(join(root, "llms.txt"), "utf8");
  const mockEnv = {
    ASSETS: {
      async fetch(req) {
        const p = new URL(req.url).pathname;
        if (p === "/llms.txt") {
          return new Response(llms, { status: 200, headers: { "content-type": "text/plain; charset=utf-8" } });
        }
        return new Response("<!doctype html><html><body>LankaAtlas</body></html>", {
          status: 200,
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      },
    },
  };

  // Markdown negotiation
  const mdRes = await handleRequest(new Request("https://lankaatlas.org/", { headers: { Accept: "text/markdown, text/html;q=0.8" } }), mockEnv);
  assert.equal(mdRes.status, 200);
  assert.equal(mdRes.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.match(mdRes.headers.get("vary") || "", /\bAccept\b/i);
  assert.match(mdRes.headers.get("link") || "", /rel="canonical"/);
  assert.match(mdRes.headers.get("link") || "", /rel="api-catalog"/);
  assert.match(mdRes.headers.get("link") || "", /rel="service-desc"/);
  assert.equal(mdRes.headers.get("content-signal"), "search=yes, ai-input=yes, ai-train=no");
  assert.ok(Number(mdRes.headers.get("x-markdown-tokens")) > 0);
  const mdBody = await mdRes.text();
  assert.match(mdBody, /LankaAtlas\.org/);
  assert.ok(!/waha\x72aka/i.test(mdBody), "Private name must not appear in negotiated Markdown");

  // Browser HTML response preserves HTML + Vary: Accept cache isolation
  const htmlRes = await handleRequest(
    new Request("https://lankaatlas.org/", { headers: { Accept: "text/html,application/xhtml+xml,*/*;q=0.8" } }),
    mockEnv
  );
  assert.equal(htmlRes.status, 200);
  assert.match(htmlRes.headers.get("content-type") || "", /text\/html/);
  assert.match(htmlRes.headers.get("vary") || "", /\bAccept\b/i);

  // HEAD request with Accept: text/markdown
  const headRes = await handleRequest(
    new Request("https://lankaatlas.org/", { method: "HEAD", headers: { Accept: "text/markdown" } }),
    mockEnv
  );
  assert.equal(headRes.status, 200);
  assert.equal(headRes.headers.get("content-type"), "text/markdown; charset=utf-8");
  assert.equal(await headRes.text(), "");

  // www -> apex 301 redirect preserved
  const wwwRes = await handleRequest(new Request("https://www.lankaatlas.org/"), mockEnv);
  assert.equal(wwwRes.status, 301);
  assert.equal(wwwRes.headers.get("location"), "https://lankaatlas.org/");
});

test("RFC 9727 api-catalog, MCP Server Card, Agent Skills Index, and auth.md are valid and exclude private content", () => {
  const apiCatalogRaw = readFileSync(join(root, ".well-known", "api-catalog"), "utf8");
  const apiCatalog = JSON.parse(apiCatalogRaw);
  assert.ok(Array.isArray(apiCatalog.linkset) && apiCatalog.linkset.length >= 5);
  assert.ok(!/waha\x72aka/i.test(apiCatalogRaw));
  for (const entry of apiCatalog.linkset) {
    assert.match(entry.anchor, /^https:\/\//);
    assert.ok(Array.isArray(entry["service-desc"]) && entry["service-desc"].length > 0);
    assert.ok(Array.isArray(entry["service-doc"]) && entry["service-doc"].length > 0);
  }

  const mcpCard = JSON.parse(readFileSync(join(root, ".well-known", "mcp.json"), "utf8"));
  const serverCard = JSON.parse(readFileSync(join(root, ".well-known", "mcp", "server-card.json"), "utf8"));
  assert.equal(mcpCard.name, "org.lankaatlas/lankaatlas-federated-mcp");
  assert.equal(mcpCard.serverInfo.name, "lankaatlas-federated-mcp");
  assert.equal(mcpCard.transport, "streamable-http");
  assert.equal(mcpCard.authentication.required, false);
  assert.equal(serverCard.name, mcpCard.name);
  assert.equal(serverCard.version, mcpCard.serverInfo.version);
  assert.equal(serverCard.remotes[0].url, mcpCard.endpoints[0].url);
  assert.ok(serverCard.description.length <= 100);
  assert.ok(!/waha\x72aka|\.internal/i.test(JSON.stringify(mcpCard)));

  const skillsIndex = JSON.parse(readFileSync(join(root, ".well-known", "agent-skills", "index.json"), "utf8"));
  assert.equal(skillsIndex.$schema, "https://schemas.agentskills.io/discovery/0.2.0/schema.json");
  assert.equal(skillsIndex.skills.length, 3);
  for (const s of skillsIndex.skills) {
    const skillText = readFileSync(join(root, "skills", s.name, "SKILL.md"));
    assert.equal(s.type, "skill-md");
    assert.equal(s.url, "https://lankaatlas.org/skills/" + s.name + "/SKILL.md");
    assert.equal(skillText.toString().split("\n")[2], "description: " + s.description);
    const expected = "sha256:" + createHash("sha256").update(skillText).digest("hex");
    assert.equal(s.digest, expected, `Digest mismatch for skill ${s.name}`);
    assert.ok(!/waha\x72aka/i.test(skillText.toString("utf8")));
  }

  const authMd = readFileSync(join(root, "auth.md"), "utf8");
  assert.match(authMd, /^# auth\.md\r?\n/i);
  assert.match(authMd, /Retry-After/);
  assert.match(authMd, /Anonymous Read-Only/i);
  assert.ok(!/waha\x72aka/i.test(authMd));
});

test("WebMCP pilot feature-detects safely, validates inputs, and executes read-only tools", async () => {
  assert.equal(registerLankaAtlasWebMcp(null), false);
  const registered = [];
  const ok = registerLankaAtlasWebMcp({ registerTool: (t) => registered.push(t) });
  assert.equal(ok, true);
  assert.equal(registered.length, 2);
  assert.ok(registered.every(t => t.naturalLanguageProperties.inputSchema === t.inputSchema));
  assert.ok(registered.every((t) => t.readOnlyHint === true));

  const eco = JSON.parse(readFileSync(join(root, "ecosystem.json"), "utf8"));
  const tools = createLankaAtlasWebMcpTools({
    fetchImpl: async () => new Response(JSON.stringify(eco), { status: 200 }),
  });
  const searchRes = await tools[0].execute({ query: "tipitaka", category: "dhamma" });
  assert.equal(searchRes.count, 1);
  assert.equal(searchRes.domains[0].domain, "tipitaka.lankaatlas.org");
  await assert.rejects(() => tools[0].execute({ query: "x".repeat(101) }));
  await assert.rejects(() => tools[0].execute({ query: "a", url: "https://example.com" }));
});

test("invalid weights fall back to HTML and existing headers survive negotiation", async () => {
  assert.equal(prefersMarkdown("text/markdown;q=no"), false);
  const response = await handleRequest(new Request("https://lankaatlas.org/"), {
    ASSETS: { fetch: () => new Response("", { headers: { Link: "</style.css>; rel=preload", Vary: "Origin", "Cache-Control": "no-cache" } }) },
  });
  assert.match(response.headers.get("link"), /preload/);
  assert.equal(response.headers.get("vary"), "Origin, Accept");
  assert.equal(response.headers.get("cache-control"), "no-cache");
});
