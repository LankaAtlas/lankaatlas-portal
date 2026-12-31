/**
 * LankaAtlas.org Archival Portal Controller
 * Zero-dependency ES module powering:
 * - Bilingual EN / සිංහල switching
 * - Paper (light) / Nocturnal (dark) reading mode
 * - Interactive Sri Lanka Heritage Cartographic Plate
 * - Single authoritative Atlas Directory ledger with live search & division tabs
 */

const HERITAGE_SITES = [
  {
    id: "anuradhapura",
    x: 156,
    y: 148,
    labelX: 146,
    labelY: 151,
    anchor: "end",
    coords: "8.3114° N, 80.4037° E",
    nameEn: "Anurādhapura · අනුරාධපුරය",
    nameSi: "අනුරාධපුරය · Anurādhapura",
    era: "4th c. BCE – 1017 CE",
    noteEn:
      "Ancient royal capital, Mahāvihāra monastic centre, and primary repository of the Pāli Tipiṭaka preserved in Sri Lanka.",
    noteSi:
      "පුරාණ රාජධානිය, මහාවිහාර කේන්ද්‍රස්ථානය සහ ශ්‍රී ලංකාවේ පාලි ත්‍රිපිටක සම්ප්‍රදායේ මූලස්ථානය."
  },
  {
    id: "mihintale",
    x: 174,
    y: 142,
    labelX: 184,
    labelY: 138,
    anchor: "start",
    coords: "8.3508° N, 80.5036° E",
    nameEn: "Mihintale · මිහින්තලය",
    nameSi: "මිහින්තලය · Mihintale",
    era: "3rd c. BCE",
    noteEn:
      "Site of Arahant Mahinda Thero's encounter with King Devānampiya Tissa and some of the island's earliest Brāhmī cave inscriptions.",
    noteSi:
      "මිහිඳු මහරහතන් වහන්සේ සහ දේවානම්පියතිස්ස රජු හමුවූ ස්ථානය හා මුල්ම බ්‍රාහ්මී ලෙන් ලිපි පිහිටි භූමිය."
  },
  {
    id: "polonnaruwa",
    x: 205,
    y: 196,
    labelX: 215,
    labelY: 192,
    anchor: "start",
    coords: "7.9403° N, 81.0188° E",
    nameEn: "Polonnaruwa · පොළොන්නරුව",
    nameSi: "පොළොන්නරුව · Polonnaruwa",
    era: "11th – 13th c. CE",
    noteEn:
      "Medieval hydraulic capital of Parākramabāhu I, home to the Gal Vihāra rock sculptures and great Sangha unification.",
    noteSi:
      "මහා පරාක්‍රමබාහු රජුගේ මධ්‍යකාලීන වාරි රාජධානිය, ගල් විහාරය සහ ශාසන සංශෝධන කේන්ද්‍රය."
  },
  {
    id: "sigiriya",
    x: 178,
    y: 200,
    labelX: 168,
    labelY: 204,
    anchor: "end",
    coords: "7.9570° N, 80.7603° E",
    nameEn: "Sīgiriya · සීගිරිය",
    nameSi: "සීගිරිය · Sīgiriya",
    era: "5th c. CE",
    noteEn:
      "Rock citadel of King Kashyapa I, renowned for its hydraulic gardens and centuries of Sinhala Mirror Wall graffiti verses.",
    noteSi:
      "පළමු කාශ්‍යප රජුගේ ගිරි දුර්ගය, ජල උද්‍යාන සහ සියවස් ගණනාවක් පැරණි කැටපත් පවුරේ කුරුටු ගී."
  },
  {
    id: "kandy",
    x: 168,
    y: 258,
    labelX: 178,
    labelY: 256,
    anchor: "start",
    coords: "7.2906° N, 80.6337° E",
    nameEn: "Kandy · මහනුවර",
    nameSi: "මහනුවර · Kandy",
    era: "15th – 19th c. CE",
    noteEn:
      "Hill capital of the Kandyan Kingdom, custodian of the Sacred Tooth Relic and major palm-leaf (puskola) manuscript libraries.",
    noteSi:
      "කන්ද උඩරට රාජධානිය, ශ්‍රී දළදා මාලිගාව සහ ප්‍රධාන පුස්කොළ පොත් පුස්තකාල සංරක්ෂණ කේන්ද්‍රය."
  },
  {
    id: "kelaniya",
    x: 112,
    y: 286,
    labelX: 122,
    labelY: 284,
    anchor: "start",
    coords: "6.9522° N, 79.9186° E",
    nameEn: "Kälaniya · කැලණිය",
    nameSi: "කැලණිය · Kälaniya",
    era: "Chronicle tradition",
    noteEn:
      "Classical western river-valley centre attested across the Mahāvaṃsa and medieval Sinhala Sandesha literature.",
    noteSi:
      "මහාවංශය සහ මධ්‍යකාලීන සිංහල සන්දේශ කාව්‍යවල සඳහන් බටහිර ශ්‍රී ලංකාවේ ඓතිහාසික මධ්‍යස්ථානය."
  },
  {
    id: "sripada",
    x: 164,
    y: 300,
    labelX: 174,
    labelY: 304,
    anchor: "start",
    coords: "6.8096° N, 80.4994° E",
    nameEn: "Śrī Pāda · ශ්‍රී පාදය",
    nameSi: "ශ්‍රී පාදය · Śrī Pāda",
    era: "Classical pilgrimage",
    noteEn:
      "Sacred highland peak (2,243 m) at the headwaters of Sri Lanka's four great rivers: Mahaweli, Kelani, Kalu, and Walawe.",
    noteSi:
      "මහවැලි, කැලණි, කළු සහ වලවේ යන ප්‍රධාන ගංගා සතරේ ආරම්භක කඳු මුදුන හා පූජනීය ස්ථානය."
  },
  {
    id: "tissamaharama",
    x: 230,
    y: 356,
    labelX: 220,
    labelY: 360,
    anchor: "end",
    coords: "6.2800° N, 81.2877° E",
    nameEn: "Tissamahārāma · තිස්සමහාරාමය",
    nameSi: "තිස්සමහාරාමය · Tissamahārāma",
    era: "3rd c. BCE",
    noteEn:
      "Capital of ancient Ruhuna (Māgama), preserving early monastic architecture, inscriptions, and southern irrigation tanks.",
    noteSi:
      "පුරාණ රුහුණු මාගම රාජධානියේ අගනුවර, මුල්කාලීන විහාරාරාම සහ දක්ෂිණ වාරි ශිෂ්ටාචාරය."
  }
];

const UI_STRINGS = {
  en: {
    utilityLocation: "Śrī Laṅkā · Open Research Archive",
    brandSub: "ලංකා ඇට්ලස්",
    navDirectory: "Atlas Directory",
    navReadingRoom: "Reading Room",
    navStandards: "Standards",
    navMachine: "API & MCP",
    folioLabel: "Folio I · National Digital Humanities & AI Infrastructure",
    heroHeadline:
      "Sri Lanka’s texts, places and history",
    heroLead:
      "Explore Pāli and Sinhala texts, trace the Mahāvaṃsa chronicles, and locate inscriptions on the map.",
    searchLabel: "Search the directory",
    searchPlaceholder:
      "Tipiṭaka, Jātaka, maps…",
    fnDomains: "Unified *.lankaatlas.org domains",
    fnLinks: "Primary-source textual links",
    fnOpen: "Quote-free, SHA-256 verified",
    plateTitle: "Plate I — Śrī Laṅkā Heritage Gazetteer",
    dirHeading: "The Atlas Directory",
    dirDek:
      "All eleven public repositories and web platforms unified under *.lankaatlas.org, organized by scholarly division.",
    roomHeading: "The Reading Room",
    roomDek:
      "Live public editions ready for immediate reading, verification, and classroom use.",
    feat1Title: "DhammaAtlas & Line-by-Line Quote Verifier",
    feat1Body:
      "Search 794 bilingual Pāli and Sinhala entries across canonical concepts, Jātaka stories, and historical sites. Audit widely circulated quotes against pinned Buddha Jayanthi Tipiṭaka (Tipitaka.lk) and SuttaCentral editions—separating canonical scripture from later commentary and misattribution.",
    feat2Title: "Tipiṭaka Cosmos",
    feat2Body:
      "3D constellation and 2D parallel reader spanning 13 Khuddaka Nikāya BJT books, 214 canonical concepts, and 30,000+ verified primary-source links.",
    feat3Title: "Jātaka Cosmos",
    feat3Body:
      "Sinhala-first Puskola library uniting the 550-title Jātaka catalogue, 30 verified illustrated narratives, and the 48-stop Saṃsāra Thread with Scholar Desk OCR proofs.",
    openEdition: "Open Edition ↗",
    openVerifier: "Quote Verifier ↗",
    stdHeading: "Editorial & Provenance Standards",
    macHeading: "Machine-Readable & MCP Access",
    macIntro:
      "Every LankaAtlas dataset publishes open, quote-free manifests and connects to read-only Model Context Protocol (MCP) endpoints so AI research agents cite primary records without hallucination.",
    mcpLabel: "Public Streamable HTTP MCP (No API Key)",
    plannedMcpLabel: "Health check endpoint:",
    manifestsLabel: "Open Discovery Files",
    ecoJsonDesc: "Bilingual 11-domain registry",
    llmsTxtDesc: "LLM & agent orientation guide",
    llmsFullTxtDesc: "Full AI & scholarly reference",
    sitemapDesc: "Canonical crawl index",
    urnLabel: "Stable URN Grammar",
    copyBtn: "Copy",
    copiedToast: "Copied to clipboard",
    footerTagline:
      "Open educational, cultural, and AI research infrastructure for Sri Lanka. Published under the MIT License; hosted on Cloudflare Edge.",
    openLink: "Open ↗",
    sourceLink: "Source",
    skip: "Skip to atlas directory",
    shortcut: "Use / shortcut",
    edit: "Edit search ↑",
    menu: "Menu",
    view: "View results ↓",
    reset: "Clear filters",
    place: "Explore a site",
    themeToDark: "Heritage Dark",
    themeToLight: "Daylight Parchment",
    statusLabels: { live: "Live", active: "In Development", planned: "Planned" },
    showingCount: (n, total) => `${n} of ${total} entries`,
    noMatches: "No domains matched your lookup.",
    divisions: {
      dhamma: "I. Canonical & Dhamma Archives",
      heritage: "II. Chronicles & Historical Geography",
      ai: "III. Manuscripts & Research Intelligence",
      platform: "IV. Core Portal, Open API & Protocol Layer"
    }
  },
  si: {
    utilityLocation: "ශ්‍රී ලංකාව · විවෘත පර්යේෂණ සංරක්ෂණාගාරය",
    brandSub: "LankaAtlas.org",
    navDirectory: "වසම් නාමාවලිය",
    navReadingRoom: "කියවීම් ශාලාව",
    navStandards: "ප්‍රමිතීන්",
    navMachine: "API සහ MCP",
    folioLabel: "පත්‍රිකා I · ජාතික ඩිජිටල් මානවශාස්ත්‍ර සහ AI යටිතල පහසුකම",
    heroHeadline:
      "ශ්‍රී ලංකාවේ ග්‍රන්ථ, ස්ථාන සහ ඉතිහාසය",
    heroLead:
      "පාලි හා සිංහල ග්‍රන්ථ සහ මහාවංශය කියවන්න. සිතියමෙන් ශිලාලේඛන පිහිටි ස්ථාන සොයන්න.",
    searchLabel: "නාමාවලි සෙවුම",
    searchPlaceholder:
      "ත්‍රිපිටකය, ජාතක, සිතියම්…",
    fnDomains: "ඒකාබද්ධ *.lankaatlas.org වසම්",
    fnLinks: "තහවුරු කළ ප්‍රාථමික මූලාශ්‍ර සබැඳි",
    fnOpen: "විවෘත MIT, SHA-256 තහවුරු කළ",
    plateTitle: "සිතියම් I — ශ්‍රී ලංකා උරුම",
    dirHeading: "ඇට්ලස් වසම් නාමාවලිය",
    dirDek:
      "*.lankaatlas.org යටතේ ඒකාබද්ධ වූ සියලුම පොදු ව්‍යාපෘති 11 විද්වත් අංශ හතරක් යටතේ වර්ගීකරණය කර ඇත.",
    roomHeading: "කියවීම් ශාලාව",
    roomDek:
      "දැන්ම කියවීමට, පාඨ සත්‍යාපනයට සහ අධ්‍යයනයට භාවිතා කළ හැකි සජීවී සංස්කරණ.",
    feat1Title: "ධම්ම ඇට්ලස් සහ පාඨ සත්‍යාපන යන්ත්‍රය",
    feat1Body:
      "ත්‍රිපිටක සංකල්ප, ජාතක කතා සහ ඓතිහාසික ස්ථාන ඇතුළත් ද්විභාෂා අයිතම 794ක් සොයන්න. බුද්ධ ජයන්ති ත්‍රිපිටකය (Tipitaka.lk) සහ SuttaCentral මූලාශ්‍ර මත පදනම්ව උපුටා දැක්වීම් සත්‍යාපනය කරන්න.",
    feat2Title: "ත්‍රිපිටක කොස්මොස්",
    feat2Body:
      "ඛුද්දක නිකාය BJT ග්‍රන්ථ 13ක්, ත්‍රිපිටක සංකල්ප 214ක් සහ තහවුරු කළ සබැඳි 30,000+ක් එක් කරන 3D/2D දැනුම් ජාලය.",
    feat3Title: "ජාතක කොස්මොස්",
    feat3Body:
      "පන්සිය පනස් ජාතක නාමාවලිය, තහවුරු කළ චිත්‍ර කතා 30ක් සහ 48-පියවර සංසාර හුය එක් කරන සිංහල පුස්කොළ පුස්තකාලය.",
    openEdition: "සංස්කරණය විවෘත කරන්න ↗",
    openVerifier: "පාඨ සත්‍යාපකය ↗",
    stdHeading: "සංස්කරණ සහ ප්‍රභව ප්‍රමිතීන්",
    macHeading: "යන්ත්‍ර-කියවිය හැකි සහ MCP පිවිසුම",
    macIntro:
      "සෑම LankaAtlas දත්ත කට්ටලයක්ම විවෘත JSON ප්‍රකාශන සහ කියවීමට පමණක් වන MCP අතුරුමුහුණත් සපයයි.",
    mcpLabel: "පොදු Streamable HTTP MCP (API යතුරක් නැත)",
    plannedMcpLabel: "තත්ත්ව පරීක්ෂාව (Health check):",
    manifestsLabel: "විවෘත දත්ත ගොනු",
    ecoJsonDesc: "ද්විභාෂා වසම් 11 නාමාවලිය",
    llmsTxtDesc: "AI නියෝජිත මාර්ගෝපදේශය",
    llmsFullTxtDesc: "සම්පූර්ණ AI සහ විද්වත් යොමු ගොනුව",
    sitemapDesc: "වෙබ් අඩවි සිතියම",
    urnLabel: "ස්ථාවර URN ව්‍යාකරණය",
    copyBtn: "පිටපත්",
    copiedToast: "පසුරු පුවරුවට පිටපත් විය",
    footerTagline:
      "ශ්‍රී ලංකාව සඳහා විවෘත අධ්‍යාපනික, සංස්කෘතික සහ AI පර්යේෂණ යටිතල පහසුකම. MIT බලපත්‍රය.",
    openLink: "විවෘත ↗",
    sourceLink: "කේතය",
    skip: "නාමාවලියට යන්න",
    shortcut: "/ කෙටිමඟ",
    edit: "සෙවුම වෙනස් කරන්න ↑",
    menu: "මෙනුව",
    view: "ප්‍රතිඵල ↓",
    reset: "පෙරහන් ඉවත් කරන්න",
    place: "ස්ථානය තෝරන්න",
    themeToDark: "රාත්‍රී තේමාව",
    themeToLight: "පත්‍රිකා තේමාව",
    statusLabels: { live: "සජීවී", active: "සංවර්ධනයේ", planned: "සැලසුම් කළ" },
    showingCount: (n, total) => `වසම් ${total} න් ${n} ක්`,
    noMatches: "ඔබගේ සෙවුමට ගැළපෙන වසම් හමු නොවීය.",
    divisions: {
      dhamma: "I. ත්‍රිපිටක සහ ධර්ම සංරක්ෂණාගාර",
      heritage: "II. වංශකථා සහ ඓතිහාසික භූගෝල විද්‍යාව",
      ai: "III. පුස්කොළ අත්පිටපත් සහ AI පර්යේෂණ",
      platform: "IV. ප්‍රධාන වේදිකාව, විවෘත API සහ MCP"
    }
  }
};

const DIVISION_ORDER = ["dhamma", "heritage", "ai", "platform"];

const urlParams = new URLSearchParams(window.location.search);
const urlLang = urlParams.get("lang");
const initialLang =
  urlLang === "si" || urlLang === "en"
    ? urlLang
    : localStorage.getItem("lankaatlas-lang") || "en";

const state = {
  lang: initialLang,
  theme: localStorage.getItem("lankaatlas-theme") || "light",
  category: "all",
  query: urlParams.get("q") || "",
  activeSiteId: "anuradhapura",
  data: null
};

const el = {
  langEn: document.getElementById("langEn"),
  langSi: document.getElementById("langSi"),
  themeToggle: document.getElementById("themeToggle"),
  themeLabel: document.getElementById("themeLabel"),
  slash: document.getElementById("slashShortcut"),
  edit: document.querySelector(".edit-search"),
  menu: document.querySelector(".menu-toggle"),
  nav: document.getElementById("primaryNav"),
  picker: document.getElementById("sitePicker"),
  searchCount: document.getElementById("searchCount"),
  reset: document.querySelector(".hero-search [type=reset]"),
  searchInput: document.getElementById("searchInput"),
  divisionTabs: document.getElementById("divisionTabs"),
  resultsMeta: document.getElementById("resultsMeta"),
  ledgerContainer: document.getElementById("ledgerContainer"),
  standardsList: document.getElementById("standardsList"),
  urnList: document.getElementById("urnList"),
  mapSitesLayer: document.getElementById("mapSitesLayer"),
  siteCoords: document.getElementById("siteCoords"),
  siteName: document.getElementById("siteName"),
  siteEra: document.getElementById("siteEra"),
  siteNote: document.getElementById("siteNote"),
  toast: document.getElementById("toast")
};

function t(key) {
  return UI_STRINGS[state.lang]?.[key] ?? UI_STRINGS.en[key] ?? key;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("lankaatlas-theme", theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#120f0d" : "#f6f1e7");
  if (el.themeLabel) {
    el.themeLabel.textContent = theme === "dark" ? t("themeToLight") : t("themeToDark");
  }
}

function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang === "si" ? "si" : "en";
  localStorage.setItem("lankaatlas-lang", lang);

  el.langEn?.setAttribute("aria-pressed", String(lang === "en"));
  el.langSi?.setAttribute("aria-pressed", String(lang === "si"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") node.textContent = val;
  });

  if (el.searchInput) el.searchInput.placeholder = t("searchPlaceholder");
  if (el.themeLabel) {
    el.themeLabel.textContent = state.theme === "dark" ? t("themeToLight") : t("themeToDark");
  }

  renderMapSites();
  updateSiteCaption(state.activeSiteId);

  if (state.data) {
    renderDivisionTabs();
    renderLedger();
    renderStandards();
  }
}

function renderMapSites() {
  if (!el.mapSitesLayer) return;
  const ns = "http://www.w3.org/2000/svg";
  el.mapSitesLayer.innerHTML = "";

  // One native list covers closely spaced markers at every zoom level.
  el.picker.replaceChildren();
  el.picker.parentElement.hidden = false;
  for (const site of HERITAGE_SITES) {
    const name = (state.lang === "si" ? site.nameSi : site.nameEn).split(" · ")[0];
    el.picker.add(new Option(name, site.id, false, site.id === state.activeSiteId));
    const g = document.createElementNS(ns, "g");
    g.setAttribute("class", `map-site${site.id === state.activeSiteId ? " is-active" : ""}`);
    g.setAttribute("data-site-id", site.id);

    const hit = document.createElementNS(ns, "circle");
    hit.setAttribute("cx", site.x);
    hit.setAttribute("cy", site.y);
    hit.setAttribute("r", "14");
    hit.setAttribute("fill", "transparent");
    g.appendChild(hit);

    const ring = document.createElementNS(ns, "circle");
    ring.setAttribute("class", "site-ring");
    ring.setAttribute("cx", site.x);
    ring.setAttribute("cy", site.y);
    ring.setAttribute("r", "8");
    g.appendChild(ring);

    const dot = document.createElementNS(ns, "circle");
    dot.setAttribute("class", "site-dot");
    dot.setAttribute("cx", site.x);
    dot.setAttribute("cy", site.y);
    dot.setAttribute("r", "3.8");
    g.appendChild(dot);

    const label = document.createElementNS(ns, "text");
    label.setAttribute("class", "map-site-label");
    label.setAttribute("x", site.labelX);
    label.setAttribute("y", site.labelY);
    label.setAttribute("text-anchor", site.anchor);
    label.textContent = name;
    g.appendChild(label);

    g.addEventListener("click", () => selectSite(site.id));

    el.mapSitesLayer.appendChild(g);
  }
}

function selectSite(siteId) {
  state.activeSiteId = siteId;
  el.picker.value = siteId;
  document.querySelectorAll(".map-site").forEach((node) => {
    node.classList.toggle("is-active", node.getAttribute("data-site-id") === siteId);
  });
  updateSiteCaption(siteId);
}

function updateSiteCaption(siteId) {
  const site = HERITAGE_SITES.find((s) => s.id === siteId) || HERITAGE_SITES[0];
  if (!site) return;
  if (el.siteCoords) el.siteCoords.textContent = site.coords;
  if (el.siteName) el.siteName.textContent = state.lang === "si" ? site.nameSi : site.nameEn;
  if (el.siteEra) el.siteEra.textContent = site.era;
  if (el.siteNote) el.siteNote.textContent = state.lang === "si" ? site.noteSi : site.noteEn;
}

function renderDivisionTabs() {
  if (!el.divisionTabs || !state.data) return;
  el.divisionTabs.innerHTML = "";
  for (const cat of state.data.categories) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "division-tab";
    btn.setAttribute("aria-pressed", String(state.category === cat.id));
    btn.textContent = state.lang === "si" ? cat.labelSi : cat.labelEn;
    btn.addEventListener("click", () => {
      state.category = cat.id;
      for (const filter of el.divisionTabs.children) {
        filter.setAttribute("aria-pressed", String(filter === btn));
      }
      renderLedger();
    });
    el.divisionTabs.appendChild(btn);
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

function renderLedger() {
  if (!el.ledgerContainer || !state.data) return;
  const items = getFilteredProjects();
  const total = state.data.projects.length;
  el.resultsMeta.textContent = items.length ? t("showingCount")(items.length, total) : t("noMatches");
  const active = state.data.categories.find((cat) => cat.id === state.category);
  const category = state.lang === "si" ? active?.labelSi : active?.labelEn;
  el.searchCount.textContent = state.category === "all"
    ? el.resultsMeta.textContent
    : category + " · " + el.resultsMeta.textContent;
  el.reset.hidden = !state.query && state.category === "all";
  el.edit.hidden = el.reset.hidden;
  el.ledgerContainer.innerHTML = "";

  if (!items.length) return;

  const statusLabels = t("statusLabels");
  const divisions = t("divisions");

  for (const divKey of DIVISION_ORDER) {
    const groupItems = items.filter((p) => p.category === divKey);
    if (!groupItems.length) continue;

    const section = document.createElement("div");
    section.className = "ledger-group";

    const heading = document.createElement("h3");
    heading.className = "ledger-group-title";
    heading.textContent = divisions[divKey] || divKey;
    section.appendChild(heading);

    const list = document.createElement("div");
    list.className = "ledger-list";

    for (const p of groupItems) {
      const row = document.createElement("article");
      row.className = "ledger-row";
      const name = state.lang === "si" ? p.nameSi : p.nameEn;
      const desc = state.lang === "si" ? p.shortSi : p.shortEn;
      const targetUrl = p.liveUrl || p.url;
      const scopeLine = (p.metrics || []).join(" · ");

      row.innerHTML = `
        <div>
          <a class="ledger-domain" href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.domain)}</a>
        </div>
        <div>
          <h4 class="ledger-title">${escapeHtml(name)}</h4>
          <p class="ledger-desc">${escapeHtml(desc)}</p>
          ${scopeLine ? `<div class="ledger-scope">${escapeHtml(scopeLine)}</div>` : ""}
        </div>
        <div>
          <span class="status-indicator status-${escapeHtml(p.status)}">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${escapeHtml(statusLabels[p.status] || p.status)}</span>
          </span>
        </div>
        <div class="ledger-actions">
          <a class="editorial-link" href="${escapeHtml(targetUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openLink"))}</a>
          <a class="editorial-link secondary" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("sourceLink"))}</a>
        </div>
      `;
      list.appendChild(row);
    }

    section.appendChild(list);
    el.ledgerContainer.appendChild(section);
  }
}

function renderStandards() {
  if (!el.standardsList || !state.data) return;
  el.standardsList.innerHTML = "";
  for (const pr of state.data.organization.principles) {
    const dt = document.createElement("dt");
    dt.textContent = state.lang === "si" ? pr.titleSi : pr.titleEn;
    const dd = document.createElement("dd");
    dd.textContent = state.lang === "si" ? pr.summarySi : pr.summaryEn;
    el.standardsList.append(dt, dd);
  }
}

function renderUrns() {
  if (!el.urnList || !state.data?.developer?.urnExamples) return;
  el.urnList.innerHTML = "";
  for (const urn of state.data.developer.urnExamples) {
    const code = document.createElement("code");
    code.textContent = urn;
    el.urnList.appendChild(code);
  }
}

function showToast(message) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.toast.hidden = true;
  }, 2000);
}

function wireEvents() {
  const syncShortcuts = () => {
    el.searchInput.setAttribute("aria-keyshortcuts", el.slash.checked ? "/ Control+k Meta+k" : "Control+k Meta+k");
  };
  el.slash.checked = localStorage.getItem("lankaatlas-slash") !== "off";
  syncShortcuts();
  el.slash.addEventListener("change", () => {
    localStorage.setItem("lankaatlas-slash", el.slash.checked ? "on" : "off");
    syncShortcuts();
  });
  el.edit.addEventListener("click", () => el.searchInput.focus());

  const closeMenu = () => el.menu.setAttribute("aria-expanded", "false");
  el.menu.addEventListener("click", () => {
    el.menu.setAttribute("aria-expanded", String(el.menu.getAttribute("aria-expanded") !== "true"));
  });
  el.nav.addEventListener("click", closeMenu);
  el.nav.parentElement.addEventListener("focusout", (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
  });

  el.picker.addEventListener("change", () => selectSite(el.picker.value));
  el.searchInput.form.addEventListener("submit", (event) => {
    event.preventDefault();
    el.resultsMeta.focus();
    el.resultsMeta.scrollIntoView({ block: "center" });
  });
  el.searchInput.form.addEventListener("reset", (event) => {
    event.preventDefault();
    state.query = "";
    el.searchInput.value = "";
    state.category = "all";
    renderDivisionTabs();
    renderLedger();
    el.searchInput.focus();
  });

  el.langEn?.addEventListener("click", () => applyLanguage("en"));
  el.langSi?.addEventListener("click", () => applyLanguage("si"));
  el.themeToggle?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  el.searchInput?.addEventListener("input", (ev) => {
    state.query = ev.target.value;
    renderLedger();
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && el.menu.getAttribute("aria-expanded") === "true") {
      closeMenu();
      el.menu.focus();
      return;
    }
    if (ev.isComposing || ev.defaultPrevented || ev.altKey || ev.shiftKey) return;
    const command = ev.metaKey || ev.ctrlKey;
    const editing = ev.target instanceof Element &&
      (ev.target.isContentEditable || ev.target.matches("input, textarea, select"));
    if ((ev.key === "/" && el.slash.checked && !command && !editing) || (command && ev.key.toLowerCase() === "k")) {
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
  if (el.searchInput && state.query) {
    el.searchInput.value = state.query;
  }
  renderMapSites();
  wireEvents();

  try {
    const res = await fetch("/ecosystem.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
    renderUrns();
    applyLanguage(state.lang);
  } catch (err) {
    console.error("Failed to load ecosystem.json:", err);
    if (el.resultsMeta) el.resultsMeta.textContent = "Unable to load ecosystem registry.";
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
}

init();
