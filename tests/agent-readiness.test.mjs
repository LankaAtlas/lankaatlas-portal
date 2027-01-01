import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { prefersMarkdown, handleRequest } from "../worker.mjs";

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
  assert.equal(mdRes.headers.get("link"), '<https://lankaatlas.org/>; rel="canonical"');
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
