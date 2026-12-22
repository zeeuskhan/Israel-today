import assert from "node:assert/strict";
const base = process.env.SEO_TEST_URL || "http://localhost:3000";
const origin = "https://todayisrael.vercel.app";
async function get(path) {
  const r = await fetch(base + path, { redirect: "manual" });
  return { status: r.status, body: await r.text(), headers: r.headers };
}
function checkHtml(body, canonical) {
  assert.equal((body.match(/<link[^>]+rel="canonical"/g) || []).length, 1, "one canonical");
  assert.ok(body.includes('href="' + canonical + '"'), "canonical matches " + canonical);
  assert.ok(/<h1[ >]/.test(body), "primary heading in initial HTML");
  assert.ok(/<title>[^<]+<\/title>/.test(body), "title in initial HTML");
  assert.ok(/<meta[^>]+name="description"/.test(body), "description in initial HTML");
  for (const m of body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
}
const home = await get("/");
assert.equal(home.status, 200);
checkHtml(home.body, origin + "/");
const robots = await get("/robots.txt");
assert.equal(robots.status, 200);
assert.ok(robots.body.includes(origin + "/sitemap.xml"));
const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.status, 200);
assert.ok(sitemap.body.includes("<urlset"));
const match = sitemap.body.match(/<loc>(https:\/\/todayisrael\.vercel\.app\/articles\/[^<]+)<\/loc>/);
assert.ok(match, "article in sitemap");
const path = new URL(match[1]).pathname;
const article = await get(path);
assert.equal(article.status, 200);
checkHtml(article.body, origin + path);
assert.ok(article.body.includes("NewsArticle") || article.body.includes('"Article"'), "article schema");
assert.equal((await get("/articles/nonexistent-seo-test-404")).status, 404);
assert.equal((await get("/?page=9999999")).status, 404);
assert.equal((await get("/?page=invalid")).status, 404);
console.log("SEO HTTP regression checks passed");
