/**
 * Progressive-enhancement WebMCP pilot for LankaAtlas.org.
 * Feature-detects window.toolManager and earlier modelContext implementations.
 * Safe no-op in unsupported browsers; exposes strictly read-only, input-validated tools.
 */

const VALID_CATEGORIES = new Set(["all", "dhamma", "heritage", "ai", "platform"]);

export function createLankaAtlasWebMcpTools({ fetchImpl = fetch } = {}) {
  const tools = [
    {
      name: "search_lankaatlas_domains",
      description: "Search the 12 public LankaAtlas & DhammaAtlas domains by keyword or division.",
      readOnlyHint: true,
      annotations: { readOnlyHint: true },
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", maxLength: 100, description: "Optional search keyword (English or Sinhala)" },
          category: { type: "string", enum: ["all", "dhamma", "heritage", "ai", "platform"] },
        },
        additionalProperties: false,
      },
      async execute(args = {}) {
        const query = typeof args.query === "string" ? args.query.trim().slice(0, 100).toLowerCase() : "";
        const category = typeof args.category === "string" && VALID_CATEGORIES.has(args.category) ? args.category : "all";
        const res = await fetchImpl("/ecosystem.json");
        if (!res.ok) throw new Error("Unable to load ecosystem registry.");
        const eco = await res.json();
        const matches = (eco.projects || [])
          .filter((p) => category === "all" || p.category === category)
          .filter((p) => {
            if (!query) return true;
            const hay = `${p.domain} ${p.nameEn} ${p.nameSi} ${p.shortEn} ${p.shortSi}`.toLowerCase();
            return hay.includes(query);
          })
          .slice(0, 12)
          .map((p) => ({
            id: p.id,
            domain: p.domain,
            url: p.liveUrl || p.url,
            category: p.category,
            nameEn: p.nameEn,
            nameSi: p.nameSi,
            shortEn: p.shortEn,
          }));
        return { count: matches.length, domains: matches };
      },
    },
    {
      name: "get_lankaatlas_mcp_endpoints",
      description: "Return verified read-only LankaAtlas MCP endpoints, API Catalog, and access policy.",
      readOnlyHint: true,
      annotations: { readOnlyHint: true },
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      async execute() {
        const res = await fetchImpl("/.well-known/mcp.json");
        if (!res.ok) throw new Error("Unable to load MCP server card.");
        const card = await res.json();
        return {
          name: card.name,
          protocolVersion: card.protocolVersion,
          apiCatalog: "https://lankaatlas.org/.well-known/api-catalog",
          authPolicy: "https://lankaatlas.org/auth.md",
          endpoints: card.endpoints,
        };
      },
    },
  ];

  // Browser validation varies. Enforce the schema before reading any local asset.
  return tools.map((tool) => ({
    ...tool,
    async execute(input = {}) {
      const { properties, required = [] } = tool.inputSchema;
      if (!input || typeof input !== "object" || Array.isArray(input) ||
          required.some(key => !Object.hasOwn(input, key))) throw new Error("Invalid input");
      for (const [key, value] of Object.entries(input)) {
        if (!Object.hasOwn(properties, key)) throw new Error("Unknown field");
        const rule = properties[key];
        if (rule.type === "integer" ? !Number.isInteger(value) || value < rule.minimum || value > rule.maximum
          : typeof value !== "string" || value.length > rule.maxLength || (rule.enum && !rule.enum.includes(value))) {
          throw new Error("Invalid " + key);
        }
      }
      return tool.execute(input);
    },
  }));
}

export function registerLankaAtlasWebMcp(targetContext) {
  const mc =
    targetContext ||
    (typeof window !== "undefined" && window.toolManager) ||
    (typeof document !== "undefined" && document.modelContext) ||
    (typeof navigator !== "undefined" && navigator.modelContext);
  if (!mc || typeof mc.registerTool !== "function") return false;
  let registered = false;
  for (const tool of createLankaAtlasWebMcpTools()) {
    try {
      const { description, inputSchema, annotations } = tool;
      mc.registerTool({
        ...tool,
        naturalLanguageProperties: { description, inputSchema, annotations, outputSchema: { type: "object" } },
      });
      registered = true;
    } catch {
      // Ignore duplicate registration or unsupported browser edge cases
    }
  }
  return registered;
}

if (typeof window !== "undefined") {
  registerLankaAtlasWebMcp();
}
