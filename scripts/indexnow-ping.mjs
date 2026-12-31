/**
 * Ping IndexNow (Bing, Yandex, Naver, Seznam, Yep) after deploying LankaAtlas updates.
 * Usage: node scripts/indexnow-ping.mjs
 */

const HOST = "lankaatlas.org";
const KEY = "lankaatlas9f4e2a7c8b1d4e6f3a5c0d";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URL_LIST = [
  "https://lankaatlas.org/",
  "https://lankaatlas.org/?lang=si",
  "https://lankaatlas.org/llms.txt",
  "https://lankaatlas.org/llms-full.txt",
  "https://lankaatlas.org/ecosystem.json"
];

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList: URL_LIST
};

const response = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload)
});

console.log(`IndexNow response: HTTP ${response.status} ${response.statusText}`);
if (!response.ok) {
  const body = await response.text().catch(() => "");
  if (body) console.error(body);
  process.exitCode = 1;
}
