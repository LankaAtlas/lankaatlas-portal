// Run explicitly after deployment with node scripts/check-discovery.mjs.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { setTimeout as pause } from "node:timers/promises";

const home = "https://lankaatlas.org";
const mcp = "https://mcp.lankaatlas.org";
const dhamma = "https://dhamma.lankaatlas.org";
const seen = new Set();

async function request(url, init = {}) {
  const target = new URL(url);
  assert.equal(target.protocol, "https:");
  assert.match(target.host, /^(?:[a-z]+\.)?lankaatlas\.org$/);
  const res = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(12000), ...init });
  assert.equal(res.status, 200, url + " returned " + res.status);
  const text = await res.text();
  assert.ok(text.length > 0 && text.length < 2_000_000, url);
  assert.doesNotMatch(text, /waha\x72aka|https?:\/\/[^/\s"]+\.internal\b/i);
  seen.add(url);
  return { text, headers: res.headers };
}

for (const base of [home, dhamma]) {
  for (const accept of ["text/html", "text/markdown", "text/html"]) {
    const { headers } = await request(base + "/", { headers: { accept } });
    assert.ok(headers.get("content-type").startsWith(accept));
    assert.match(headers.get("vary"), /Accept/i);
    assert.match(headers.get("link"), /rel="api-catalog"/);
    assert.equal(headers.get("x-content-type-options"), "nosniff");
  }
}

const catalog = await request(home + "/.well-known/api-catalog");
assert.match(catalog.headers.get("content-type"), /^application\/linkset\+json/);
const { linkset } = JSON.parse(catalog.text);
const manifest = JSON.parse((await request(home + "/.well-known/mcp.json")).text);
assert.deepEqual(linkset.filter(x => x.anchor.endsWith("/mcp")).map(x => x.anchor).sort(), manifest.endpoints.map(x => x.url).sort());
for (const entry of linkset) {
  for (const rel of ["service-desc", "service-doc", "status"]) {
    for (const { href, type } of entry[rel] ?? []) {
      if (seen.has(href)) continue;
      const { headers, text } = await request(href);
      assert.equal(headers.get("content-type").split(";")[0], type, href);
      if (type === "application/json") JSON.parse(text);
    }
  }
}
for (const base of [home, dhamma, mcp, "https://api.lankaatlas.org"]) {
  const { headers } = await request(base + "/");
  assert.match(headers.get("link"), /rel="api-catalog"/);
  if (base !== "https://api.lankaatlas.org") {
    const card = JSON.parse((await request(base + "/.well-known/mcp/server-card.json")).text);
    assert.match(card.name, /^org\.lankaatlas\//);
    assert.equal(card.remotes[0].url, mcp + (base === dhamma ? "/dhamma" : "") + "/mcp");
  }
}
await request(home + "/auth.md");
const index = JSON.parse((await request(home + "/.well-known/agent-skills/index.json")).text);
for (const skill of index.skills) {
  assert.equal(skill.url, home + "/skills/" + skill.name + "/SKILL.md");
  const { text } = await request(skill.url);
  assert.equal("sha256:" + createHash("sha256").update(text).digest("hex"), skill.digest);
}

const search = await request(home + "/.well-known/search?q=inscriptions");
assert.match(search.text, /^# Search results/);
assert.match(search.text, /SKILL.md/);
const ai = JSON.parse((await request(home + "/.well-known/ai-catalog.json")).text);
for (const entry of ai.entries) if (!seen.has(entry.url)) await request(entry.url);
const card = JSON.parse((await request(home + "/.well-known/agent-card.json")).text);
assert.deepEqual(card, JSON.parse((await request(mcp + "/.well-known/agent-card.json")).text));
assert.equal(card.supportedInterfaces[0].url, mcp + "/a2a");
for (const text of card.skills[0].examples) {
  const response = await request(mcp + "/a2a", {
    method: "POST", headers: { "Content-Type": "application/json", "A2A-Version": "1.0" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "SendMessage", params: {
      message: { role: "ROLE_USER", messageId: crypto.randomUUID(), parts: [{ text }] },
    } }),
  });
  const { result } = JSON.parse(response.text);
  assert.equal(result.message.role, "ROLE_AGENT");
  assert.match(result.message.parts[0].text, /SHA-256/);
}

const samples = { core: "get_evidence_taxonomy", lanka: "atlas_overview", dhamma: "corpus_overview",
  inscriptions: "inscription_overview", chronicles: "list_dynasties" };
for (const { id, url } of manifest.endpoints) {
  async function rpc(method, params) {
    await pause(1100);
    const { text } = await request(url, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    });
    return JSON.parse(text);
  }
  const init = await rpc("initialize", { protocolVersion: "2025-03-26", capabilities: {},
    clientInfo: { name: "atlas-discovery-check", version: "1.0" } });
  const { tools } = (await rpc("tools/list", {})).result;
  assert.ok(tools.some(t => t.name === samples[id]));
  const call = await rpc("tools/call", { name: samples[id], arguments: {} });
  assert.ok(call.result?.content?.length && !call.result.isError, id);
  if (id === "core") {
    assert.equal(init.result.serverInfo.version, manifest.version);
    assert.equal((await rpc("unknown", {})).error.code, -32601);
  }
  console.log(id, init.result.serverInfo, tools.length, samples[id]);
}
console.log("Checked", seen.size, "distinct production URLs");
