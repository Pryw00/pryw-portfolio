/**
 * Ping IndexNow (Bing, Yandex, Seznam, Naver…) with every URL in the live sitemap.
 * Run after each deploy:  npm run indexnow
 * The key file must be served at https://pryw.dev/<KEY>.txt (it lives in public/).
 */
const HOST = "pryw.dev";
const KEY = "981806044ed1ae37bf5dbdb1351a9a29";
const SITE = `https://${HOST}`;

async function sitemapUrls(url) {
  const xml = await (await fetch(url)).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  // A sitemap index points to child sitemaps: follow them
  if (xml.includes("<sitemapindex")) {
    return (await Promise.all(locs.map(sitemapUrls))).flat();
  }
  return locs;
}

const urlList = [...new Set([...(await sitemapUrls(`${SITE}/sitemap-index.xml`)), `${SITE}/llms.txt`])];

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});

console.log(`IndexNow: ${res.status} ${res.statusText} — ${urlList.length} URLs`);
if (!res.ok) {
  console.log(await res.text());
  process.exit(1);
}
