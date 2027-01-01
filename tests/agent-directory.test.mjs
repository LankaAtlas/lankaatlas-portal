import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { handleRequest } from "../worker.mjs";

const home = "https://lankaatlas.org";
const search = (query, method = "GET") =>
  handleRequest(new Request(home + "/.well-known/search?" + query, { method }), {});
const read = p => JSON.parse(readFileSync(new URL("../.well-known/" + p, import.meta.url)));

test("Directory search supports Sinhala, accent folding and evidence discovery", async () => {
  for (const [term, expected] of [["jataka", "jataka.lankaatlas.org"], ["තිපිටක", "tipitaka.lankaatlas.org"],
    ["A2A", "/agent-card.json"], ["inscriptions", "/SKILL.md"], ["about", "/llms.txt"]]) {
    const res = await search(new URLSearchParams({ q: term }));
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /^text\/markdown/);
    assert.equal(res.headers.get("x-content-type-options"), "nosniff");
    const body = await res.text();
    assert.match(body, /^# Search results/);
    assert.ok(body.includes(expected), term);
    assert.doesNotMatch(body, /waha\x72aka|\.internal|undefined/i);
    assert.ok(body.split("## [").length <= 11);
  }
});

test("Search never reflects queries, follows URLs or accepts writes", async () => {
  for (const q of ["", "q=", "q=a&q=b", "q=" + "x".repeat(161), "q=" + "a+".repeat(13)]) {
    assert.equal((await search(q)).status, 400);
  }
  assert.equal((await search("q=test", "POST")).status, 405);
  assert.equal(await (await search("q=test", "HEAD")).text(), "");
  const miss = await search("q=" + encodeURIComponent("[x](https://malicious.invalid)"));
  assert.doesNotMatch(await miss.text(), /malicious/);
  assert.match(await (await search("q=zzzzzxyxy")).text(), /No directory matches/);
});

test("AI catalogue entry URLs match both server cards and the complete skill index", () => {
  const { specVersion, entries } = read("ai-catalog.json");
  assert.equal(specVersion, "0.9");
  assert.equal(new Set(entries.map(e => e.identifier)).size, entries.length);
  assert.deepEqual(entries.map(e => e.url).sort(), [
    home + "/.well-known/mcp/server-card.json", home + "/.well-known/agent-card.json",
    ...read("agent-skills/index.json").skills.map(s => s.url),
  ].sort());
  const card = read("agent-card.json");
  const agent = read("api-catalog").linkset.find(e => e.anchor === card.supportedInterfaces[0].url);
  assert.equal(agent["service-desc"][0].href, home + "/.well-known/agent-card.json");
  assert.doesNotMatch(JSON.stringify({ entries, card }), /waha\x72aka|\.internal/i);
});
