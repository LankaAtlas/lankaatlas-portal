/**
 * LankaAtlas.org Main Portal Controller
 * Zero-dependency ES module powering bilingual UI (EN / සිංහල),
 * interactive SVG constellation, live search, category filtering,
 * domain matrix, and developer copy tools.
 */

const UI_STRINGS = {
  en: {
    brandSub: "ලංකා ඇට්ලස්",
    navEcosystem: "Ecosystem",
    navAtlas: "Constellation",
    navArchitecture: "Domain Map",
    navPrinciples: "Standards",
    navDevelopers: "AI & MCP",
    heroEyebrow: "Open Knowledge Infrastructure · Sri Lanka",
    heroTitleLine1: "One Domain.",
    heroTitleLine2: "An Entire Knowledge Cosmos.",
    heroLead:
      "LankaAtlas.org unites Pāli & Sinhala canonical archives, Mahāvaṃsa chronicles, ancient Sri Lankan geography, palm-leaf manuscript AI, and zero-hallucination MCP research agents under one open, citation-first scholarly roof.",
    heroCtaPrimary: "Explore 11 Domains",
    heroCtaSecondary: "Connect AI via MCP",
    statDomainsLabel: "Unified Domains",
    statLinksLabel: "Verified Links",
    statJatakaLabel: "Jātaka Catalogue",
    statMcpLabel: "Read-Only MCP Tools",
    constellationKicker: "Interactive Architecture",
    constellationTitle: "Subdomain Constellation",
    ecoKicker: "The LankaAtlas Ecosystem",
    ecoTitle: "Explore Every Platform & Subdomain",
    ecoSubtitle:
      "Each project operates independently with cryptographic provenance and zero-lock-in open repositories, unified under *.lankaatlas.org.",
    archKicker: "One Domain · Cloudflare Edge",
    archTitle: "Subdomain Routing & Deployment Matrix",
    archSubtitle:
      "Zero registrar markup on Cloudflare Registrar with automated GitHub Actions pipelines deploying each subdomain to Cloudflare Workers & free static edge hosting.",
    colDomain: "Domain",
    colProject: "Project",
    colStatus: "Status",
    colHosting: "Edge Target",
    colRepo: "Source Repository",
    prinKicker: "Scholarly Standards",
    prinTitle: "Built for Scholars, Citizens & Grounded AI",
    devKicker: "Machine-Readable Infrastructure",
    devTitle: "Connect AI Agents, MCP Clients & Open Data",
    devSubtitle:
      "Use our stateless Streamable HTTP MCP gateway, machine-readable manifests, and stable URN grammar for zero-hallucination citation workflows.",
    devMcpHeading: "Public Streamable HTTP MCP",
    devMcpDesc:
      "Stateless, read-only, zero API key required. Connect Claude, Cursor, Antigravity, or custom agents directly.",
    plannedMcpLabel: "Canonical subdomain target:",
    devManifestHeading: "Machine-Readable Manifests",
    devManifestDesc:
      "Discover every active LankaAtlas domain, repository, and schema programmatically.",
    copyBtn: "Copy",
    copiedToast: "Copied to clipboard",
    footerTagline:
      "Open educational, cultural, and AI research infrastructure for Sri Lanka. MIT Licensed.",
    searchPlaceholder:
      "Search domains, Tipiṭaka, Mahāvaṃsa, MCP, manuscripts... (press /)",
    openApp: "Open Live App ↗",
    openDomain: "Visit Domain ↗",
    viewSource: "GitHub ↗",
    statusLabels: { live: "Live", active: "Active Dev", planned: "Planned" },
    showingCount: (n, total) => `Showing ${n} of ${total} LankaAtlas domains`,
    noMatches: "No domains matched your search. Try another keyword or switch category."
  },
  si: {
    brandSub: "LankaAtlas.org",
    navEcosystem: "පද්ධතිය",
    navAtlas: "තාරකා මණ්ඩලය",
    navArchitecture: "වසම් සිතියම",
    navPrinciples: "ප්‍රමිතීන්",
    navDevelopers: "AI සහ MCP",
    heroEyebrow: "විවෘත දැනුම් යටිතල පහසුකම · ශ්‍රී ලංකාව",
    heroTitleLine1: "එක් වසමක්.",
    heroTitleLine2: "සමස්ත දැනුම් විශ්වයක්.",
    heroLead:
      "LankaAtlas.org යනු පාලි හා සිංහල ත්‍රිපිටක සංරක්ෂණාගාර, මහාවංශ වංශකථා, ශ්‍රී ලංකාවේ පුරාණ භූගෝල විද්‍යාව, පුස්කොළ අත්පිටපත් AI සහ මුළා නොවන MCP පර්යේෂණ නියෝජිතයින් එක් විවෘත, මූලාශ්‍ර-පාදක වහලක් යටට ගෙන එන ප්‍රධාන වේදිකාවයි.",
    heroCtaPrimary: "වසම් 11 ගවේෂණය කරන්න",
    heroCtaSecondary: "MCP හරහා AI සම්බන්ධ කරන්න",
    statDomainsLabel: "ඒකාබද්ධ වසම්",
    statLinksLabel: "තහවුරු කළ සබැඳි",
    statJatakaLabel: "ජාතක නාමාවලිය",
    statMcpLabel: "MCP මෙවලම්",
    constellationKicker: "අන්තර්ක්‍රියාකාරී සැකැස්ම",
    constellationTitle: "උප-වසම් තාරකා මණ්ඩලය",
    ecoKicker: "ලංකා ඇට්ලස් පද්ධතිය",
    ecoTitle: "සෑම වේදිකාවක්ම සහ උප-වසමක්ම ගවේෂණය කරන්න",
    ecoSubtitle:
      "සෑම ව්‍යාපෘතියක්ම ස්වාධීන විවෘත-මූලාශ්‍ර කේත ගබඩාවක් ලෙස ක්‍රියාත්මක වෙමින් *.lankaatlas.org යටතේ ඒකාබද්ධ වේ.",
    archKicker: "එක් වසමක් · Cloudflare Edge",
    archTitle: "උප-වසම් යොමුකිරීම් සහ යෙදවුම් සැලැස්ම",
    archSubtitle:
      "Cloudflare Registrar සහ ස්වයංක්‍රීය GitHub Actions හරහා සෑම උප-වසමක්ම Cloudflare Workers මත වේගවත්ව ක්‍රියාත්මක වේ.",
    colDomain: "වසම",
    colProject: "ව්‍යාපෘතිය",
    colStatus: "තත්ත්වය",
    colHosting: "යෙදවුම් පද්ධතිය",
    colRepo: "මූලාශ්‍ර ගබඩාව",
    prinKicker: "විද්වත් ප්‍රමිතීන්",
    prinTitle: "විද්වතුන්, පුරවැසියන් සහ විශ්වසනීය AI සඳහා",
    devKicker: "යන්ත්‍ර-කියවිය හැකි යටිතල පහසුකම්",
    devTitle: "AI නියෝජිතයින්, MCP සහ විවෘත දත්ත සම්බන්ධ කරන්න",
    devSubtitle:
      "මුළා නොවන මූලාශ්‍ර සත්‍යාපනය සඳහා අපගේ Streamable HTTP MCP ද්වාරය, JSON ප්‍රකාශන සහ ස්ථාවර URN කේත භාවිතා කරන්න.",
    devMcpHeading: "පොදු Streamable HTTP MCP",
    devMcpDesc:
      "API යතුරක් අවශ්‍ය නොවේ. Claude, Cursor, Antigravity හෝ අභිරුචි AI නියෝජිතයින් සෘජුව සම්බන්ධ කරන්න.",
    plannedMcpLabel: "සම්මත උප-වසම් ඉලක්කය:",
    devManifestHeading: "යන්ත්‍ර-කියවිය හැකි ප්‍රකාශන",
    devManifestDesc:
      "සෑම සක්‍රීය LankaAtlas වසමක්ම සහ දත්ත ව්‍යුහයක්ම ක්‍රමලේඛනගතව හඳුනාගන්න.",
    copyBtn: "පිටපත් කරන්න",
    copiedToast: "පසුරු පුවරුවට පිටපත් විය",
    footerTagline:
      "ශ්‍රී ලංකාව සඳහා විවෘත අධ්‍යාපනික, සංස්කෘතික සහ AI පර්යේෂණ යටිතල පහසුකම. MIT බලපත්‍රය.",
    searchPlaceholder:
      "වසම්, ත්‍රිපිටකය, මහාවංශය, MCP, අත්පිටපත් සොයන්න... (/ ඔබන්න)",
    openApp: "වේදිකාව විවෘත කරන්න ↗",
    openDomain: "වසමට පිවිසෙන්න ↗",
    viewSource: "GitHub ↗",
    statusLabels: { live: "සජීවී", active: "සංවර්ධනයේ", planned: "සැලසුම් කළ" },
    showingCount: (n, total) => `ලංකා ඇට්ලස් වසම් ${total} න් ${n} ක් පෙන්වයි`,
    noMatches: "ඔබගේ සෙවුමට ගැළපෙන වසම් හමු නොවීය. වෙනත් වචනයක් උත්සාහ කරන්න."
  }
};

const state = {
  lang: localStorage.getItem("lankaatlas-lang") || "en",
  theme: localStorage.getItem("lankaatlas-theme") || "dark",
  category: "all",
  query: "",
  activeNodeId: "portal",
  data: null
};

const el = {
  langToggle: document.getElementById("langToggle"),
  themeToggle: document.getElementById("themeToggle"),
  searchInput: document.getElementById("searchInput"),
  filterTabs: document.getElementById("filterTabs"),
  resultsMeta: document.getElementById("resultsMeta"),
  projectsGrid: document.getElementById("projectsGrid"),
  domainMatrixBody: document.getElementById("domainMatrixBody"),
  principlesGrid: document.getElementById("principlesGrid"),
  urnList: document.getElementById("urnList"),
  constellationSvg: document.getElementById("constellationSvg"),
  activeNodeBadge: document.getElementById("activeNodeBadge"),
  previewDomain: document.getElementById("previewDomain"),
  previewDesc: document.getElementById("previewDesc"),
  toast: document.getElementById("toast")
};

function t(key) {
  return UI_STRINGS[state.lang]?.[key] ?? UI_STRINGS.en[key] ?? key;
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("lankaatlas-theme", theme);
  const icon = el.themeToggle?.querySelector(".theme-icon");
  if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang === "si" ? "si" : "en";
  localStorage.setItem("lankaatlas-lang", lang);

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") node.textContent = val;
  });

  if (el.langToggle) {
    el.langToggle.querySelector(".lang-code").textContent = lang === "en" ? "සිං" : "EN";
  }

  if (el.searchInput) {
    el.searchInput.placeholder = t("searchPlaceholder");
  }

  if (state.data) {
    renderFilters();
    renderProjects();
    renderMatrix();
    renderPrinciples();
    updateConstellationPreview(state.activeNodeId);
  }
}

function renderFilters() {
  if (!el.filterTabs || !state.data) return;
  el.filterTabs.innerHTML = "";
  for (const cat of state.data.categories) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-tab";
    btn.role = "tab";
    btn.setAttribute("aria-selected", String(state.category === cat.id));
    btn.textContent = state.lang === "si" ? cat.labelSi : cat.labelEn;
    btn.addEventListener("click", () => {
      state.category = cat.id;
      renderFilters();
      renderProjects();
    });
    el.filterTabs.appendChild(btn);
  }
}

function getFilteredProjects() {
  if (!state.data) return [];
  const q = state.query.trim().toLowerCase();
  return state.data.projects.filter((p) => {
    if (state.category !== "all" && p.category !== state.category) return false;
    if (!q) return true;
    const hay = [
      p.domain,
      p.nameEn,
      p.nameSi,
      p.shortEn,
      p.shortSi,
      p.category,
      p.status,
      ...(p.metrics || [])
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

function renderProjects() {
  if (!el.projectsGrid || !state.data) return;
  const items = getFilteredProjects();
  const total = state.data.projects.length;
  el.resultsMeta.textContent = items.length ? t("showingCount")(items.length, total) : t("noMatches");
  el.projectsGrid.innerHTML = "";

  const statusLabels = t("statusLabels");

  for (const p of items) {
    const card = document.createElement("article");
    card.className = `project-card${state.activeNodeId === p.id ? " is-highlighted" : ""}`;
    card.id = `card-${p.id}`;

    const name = state.lang === "si" ? p.nameSi : p.nameEn;
    const desc = state.lang === "si" ? p.shortSi : p.shortEn;
    const statusText = statusLabels[p.status] || p.status;
    const targetUrl = p.liveUrl || p.url;
    const actionLabel = p.status === "live" ? t("openApp") : t("openDomain");

    const metricsHtml = (p.metrics || [])
      .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
      .join("");

    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="card-domain">${escapeHtml(p.domain)}</span>
          <span class="status-pill status-${escapeHtml(p.status)}">${escapeHtml(statusText)}</span>
        </div>
        <h3 class="card-title">${escapeHtml(name)}</h3>
        <p class="card-desc">${escapeHtml(desc)}</p>
        <div class="card-metrics">${metricsHtml}</div>
      </div>
      <div class="card-actions">
        <a class="card-link-primary" href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(actionLabel)}</a>
        <a class="card-link-repo" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("viewSource"))}</a>
      </div>
    `;

    card.addEventListener("mouseenter", () => selectNode(p.id, false));
    el.projectsGrid.appendChild(card);
  }
}

function renderMatrix() {
  if (!el.domainMatrixBody || !state.data) return;
  const statusLabels = t("statusLabels");
  el.domainMatrixBody.innerHTML = "";

  for (const p of state.data.projects) {
    const tr = document.createElement("tr");
    const name = state.lang === "si" ? p.nameSi : p.nameEn;
    const repoShort = p.repo.replace("https://github.com/", "");
    const targetUrl = p.liveUrl || p.url;

    tr.innerHTML = `
      <td><a class="domain-link" href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.domain)}</a></td>
      <td><strong>${escapeHtml(name)}</strong></td>
      <td><span class="status-pill status-${escapeHtml(p.status)}">${escapeHtml(statusLabels[p.status] || p.status)}</span></td>
      <td>${escapeHtml(p.hosting)}</td>
      <td><a class="card-link-repo" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(repoShort)} ↗</a></td>
    `;
    el.domainMatrixBody.appendChild(tr);
  }
}

function renderPrinciples() {
  if (!el.principlesGrid || !state.data) return;
  el.principlesGrid.innerHTML = "";
  state.data.organization.principles.forEach((pr, idx) => {
    const card = document.createElement("article");
    card.className = "principle-card";
    const title = state.lang === "si" ? pr.titleSi : pr.titleEn;
    const summary = state.lang === "si" ? pr.summarySi : pr.summaryEn;
    card.innerHTML = `
      <span class="principle-num">0${idx + 1}</span>
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(summary)}</p>
    `;
    el.principlesGrid.appendChild(card);
  });
}

function renderUrns() {
  if (!el.urnList || !state.data?.developer?.urnExamples) return;
  el.urnList.innerHTML = "";
  for (const urn of state.data.developer.urnExamples) {
    const span = document.createElement("span");
    span.className = "urn-chip";
    span.textContent = urn;
    el.urnList.appendChild(span);
  }
}

function renderConstellation() {
  const svg = el.constellationSvg;
  if (!svg || !state.data) return;

  const cx = 220;
  const cy = 220;
  const orbitR = 148;
  const ns = "http://www.w3.org/2000/svg";
  svg.innerHTML = "";

  // Background guide rings
  [68, 112, orbitR, 188].forEach((r, idx) => {
    const c = document.createElementNS(ns, "circle");
    c.setAttribute("cx", cx);
    c.setAttribute("cy", cy);
    c.setAttribute("r", r);
    c.setAttribute("fill", "none");
    c.setAttribute("stroke", "currentColor");
    c.setAttribute("stroke-opacity", idx === 2 ? "0.28" : "0.11");
    c.setAttribute("stroke-dasharray", idx % 2 === 1 ? "4 5" : "");
    svg.appendChild(c);
  });

  const satellites = state.data.projects.filter((p) => p.id !== "portal");

  // Spokes
  satellites.forEach((p, idx) => {
    const rad = ((idx * 36 - 90) * Math.PI) / 180;
    const x = cx + orbitR * Math.cos(rad);
    const y = cy + orbitR * Math.sin(rad);

    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", cx);
    line.setAttribute("y1", cy);
    line.setAttribute("x2", x);
    line.setAttribute("y2", y);
    line.setAttribute("stroke", "var(--gold)");
    line.setAttribute("stroke-opacity", "0.22");
    line.setAttribute("stroke-width", "1");
    svg.appendChild(line);
  });

  // Satellite nodes
  satellites.forEach((p, idx) => {
    const rad = ((idx * 36 - 90) * Math.PI) / 180;
    const x = cx + orbitR * Math.cos(rad);
    const y = cy + orbitR * Math.sin(rad);
    const lx = cx + (orbitR + 28) * Math.cos(rad);
    const ly = cy + (orbitR + 28) * Math.sin(rad);

    const g = document.createElementNS(ns, "g");
    g.setAttribute("class", "orbit-node");
    g.setAttribute("data-node-id", p.id);
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${p.nameEn} (${p.domain})`);

    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("class", "node-dot");
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", y);
    dot.setAttribute("r", p.status === "live" ? "10" : "8");
    dot.setAttribute("fill", p.status === "live" ? "var(--gold)" : p.status === "active" ? "var(--amber)" : "var(--surface-elevated)");
    dot.setAttribute("stroke", "var(--gold-bright)");
    dot.setAttribute("stroke-width", "1.5");
    g.appendChild(dot);

    const label = document.createElementNS(ns, "text");
    label.setAttribute("class", "orbit-label");
    label.setAttribute("x", lx);
    label.setAttribute("y", ly + 3);
    label.setAttribute("text-anchor", Math.cos(rad) > 0.2 ? "start" : Math.cos(rad) < -0.2 ? "end" : "middle");
    label.textContent = p.domain.replace(".lankaatlas.org", "");
    g.appendChild(label);

    g.addEventListener("mouseenter", () => selectNode(p.id, false));
    g.addEventListener("click", () => selectNode(p.id, true));
    g.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        selectNode(p.id, true);
      }
    });

    svg.appendChild(g);
  });

  // Central hub node (lankaatlas.org)
  const hub = document.createElementNS(ns, "g");
  hub.setAttribute("class", "orbit-node is-active");
  hub.setAttribute("data-node-id", "portal");
  hub.setAttribute("tabindex", "0");
  hub.setAttribute("role", "button");
  hub.setAttribute("aria-label", "LankaAtlas Main Platform (lankaatlas.org)");

  const hubOuter = document.createElementNS(ns, "circle");
  hubOuter.setAttribute("cx", cx);
  hubOuter.setAttribute("cy", cy);
  hubOuter.setAttribute("r", "34");
  hubOuter.setAttribute("fill", "var(--crimson)");
  hubOuter.setAttribute("stroke", "var(--gold-bright)");
  hubOuter.setAttribute("stroke-width", "2.5");
  hub.appendChild(hubOuter);

  const hubText = document.createElementNS(ns, "text");
  hubText.setAttribute("x", cx);
  hubText.setAttribute("y", cy + 4);
  hubText.setAttribute("text-anchor", "middle");
  hubText.setAttribute("fill", "#f7f0e4");
  hubText.setAttribute("font-size", "11");
  hubText.setAttribute("font-weight", "700");
  hubText.textContent = "LANKA";
  hub.appendChild(hubText);

  hub.addEventListener("mouseenter", () => selectNode("portal", false));
  hub.addEventListener("click", () => selectNode("portal", true));
  svg.appendChild(hub);
}

function selectNode(nodeId, scrollToCard) {
  state.activeNodeId = nodeId;
  document.querySelectorAll(".orbit-node").forEach((n) => {
    n.classList.toggle("is-active", n.getAttribute("data-node-id") === nodeId);
  });
  document.querySelectorAll(".project-card").forEach((c) => {
    c.classList.toggle("is-highlighted", c.id === `card-${nodeId}`);
  });
  updateConstellationPreview(nodeId);

  if (scrollToCard) {
    const card = document.getElementById(`card-${nodeId}`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }
}

function updateConstellationPreview(nodeId) {
  if (!state.data) return;
  const project = state.data.projects.find((p) => p.id === nodeId) || state.data.projects[0];
  if (!project) return;
  if (el.activeNodeBadge) el.activeNodeBadge.textContent = project.domain;
  if (el.previewDomain) el.previewDomain.textContent = `${project.domain} — ${state.lang === "si" ? project.nameSi : project.nameEn}`;
  if (el.previewDesc) el.previewDesc.textContent = state.lang === "si" ? project.shortSi : project.shortEn;
}

function showToast(message) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2200);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function wireEvents() {
  el.themeToggle?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  el.langToggle?.addEventListener("click", () => {
    applyLanguage(state.lang === "en" ? "si" : "en");
  });

  el.searchInput?.addEventListener("input", (ev) => {
    state.query = ev.target.value;
    renderProjects();
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "/" && document.activeElement !== el.searchInput && !ev.metaKey && !ev.ctrlKey) {
      ev.preventDefault();
      el.searchInput?.focus();
    }
  });

  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.getAttribute("data-copy-target"));
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        showToast(t("copiedToast"));
      } catch {
        showToast(target.textContent.trim());
      }
    });
  });
}

async function init() {
  applyTheme(state.theme);
  wireEvents();

  try {
    const res = await fetch("/ecosystem.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
    renderConstellation();
    renderUrns();
    applyLanguage(state.lang);
  } catch (err) {
    console.error("Failed to load ecosystem.json:", err);
    if (el.resultsMeta) {
      el.resultsMeta.textContent = "Unable to load ecosystem registry.";
    }
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
}

init();
