import ecosystem from "./ecosystem.json" with { type: "json" };
import index from "./.well-known/agent-skills/index.json" with { type: "json" };

const home = "https://lankaatlas.org";
const fold = text => text.normalize("NFD").replace(/[\u200c\u200d]/g, "").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const directory = [
  ...ecosystem.projects.filter(p => p.status === "live").map(p => ({
    title: p.nameEn + " · " + p.nameSi, url: p.liveUrl || p.url,
    summary: p.shortEn + " " + p.shortSi, keywords: p.domain + " " + p.category + (p.domain === "tipitaka.lankaatlas.org" ? " තිපිටක" : ""),
  })),
  ...index.skills.map(s => ({ title: s.name, url: s.url, summary: s.description })),
  { title: "About LankaAtlas", url: home + "/llms.txt",
    summary: "Research services, source policy, public collections and machine-readable discovery." },
  { title: "Evidence explorer", url: "https://research.lankaatlas.org/workspace",
    summary: "Find catalogue URNs, compare reign dates and inspect evidence citations." },
  { title: "HydroHistory", url: "https://research.lankaatlas.org/hydro",
    summary: "Explore historical waterways, canals and uncertain dates." },
  { title: "Citation audit agent", url: home + "/.well-known/agent-card.json",
    summary: "A2A evidence checks for public catalogue URNs, shared citations and date disagreements." },
  { title: "API catalog", url: home + "/.well-known/api-catalog",
    summary: "REST, OpenAPI, MCP and A2A service descriptions and documentation." },
  { title: "Anonymous access", url: home + "/auth.md",
    summary: "Authentication policy, usage restrictions, rate limits and retries." },
].map(item => ({
  ...item, heading: fold(item.title), body: fold(item.summary + " " + (item.keywords || "")),
}));

// Only published directory entries are searched. Queries never become URLs or Markdown.
export function searchDirectory(request, securityHeaders) {
  const headers = {
    ...securityHeaders, "access-control-allow-origin": "*", "cache-control": "no-store",
    "content-type": "text/markdown; charset=utf-8", allow: "GET, HEAD, OPTIONS",
  };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (!["GET", "HEAD"].includes(request.method)) return new Response("Use GET", { status: 405, headers });
  const params = new URL(request.url).searchParams.getAll("q");
  const query = params[0]?.trim();
  const respond = (text, status) => new Response(request.method === "HEAD" ? null : text, { status, headers });
  if (params.length !== 1 || !query || query.length > 160) return respond("Supply one q parameter of 1–160 characters.", 400);
  const words = fold(query).split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
  if (!words.length || words.length > 12) return respond("Use 1–12 search terms.", 400);
  const terms = [...new Set(words)];
  const results = directory.map(item => ({
    ...item, score: terms.reduce((n, word) =>
      n + (item.heading.includes(word) ? 4 : item.body.includes(word) ? 1 : 0), 0),
  })).filter(item => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 10);
  const content = results.map(item => "## [" + item.title + "](" + item.url + ")\n\n" + item.summary);
  if (!results.length) content.push("No directory matches. This does not establish absence from the source collections.");
  return respond(["# Search results", "Public services and research skills. Modern interpretations are separate from canonical texts.", ...content].join("\n\n"), 200);
}
