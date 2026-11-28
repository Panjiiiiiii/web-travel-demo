// SEO smoke test against a running server: node scripts/seo-audit.mjs http://localhost:3000
// Checks every sitemap URL (+ a 404) for title/description length, canonical, OG/Twitter,
// robots meta, single H1, heading order, JSON-LD validity, and <img alt>.
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || base;

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const meta = (html, attr, key) => {
  const re = new RegExp(`<meta[^>]*${attr}="${key}"[^>]*content="([^"]*)"`, "i");
  const m = html.match(re);
  return m ? decode(m[1]) : null;
};

let failures = 0;
const fail = (url, msg) => { failures++; console.log(`  ✗ ${msg}`); };

const sm = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(siteUrl, base));
urls.push(`${base}/halaman-yang-tidak-ada`);
const titles = new Set(), descs = new Set();

for (const url of urls) {
  const res = await fetch(url);
  const html = await res.text();
  const path = url.replace(base, "") || "/";
  console.log(`${res.status} ${path}`);
  const is404 = path === "/halaman-yang-tidak-ada";
  if (is404 ? res.status !== 404 : res.status !== 200) fail(url, `status ${res.status}`);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  const desc = meta(html, "name", "description") ?? "";
  if (!title || title.length >= 60) fail(url, `title length ${title.length}: "${title}"`);
  if (!desc || desc.length >= 160) fail(url, `description length ${desc.length}`);
  if (!is404) {
    if (titles.has(title)) fail(url, "duplicate title"); titles.add(title);
    if (descs.has(desc)) fail(url, "duplicate description"); descs.add(desc);
    const canon = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (!canon || canon.replace(siteUrl, base).replace(/\/$/, "") !== url.replace(/\/$/, "")) fail(url, `canonical ${canon}`);
    for (const k of ["og:title", "og:description", "og:url", "og:image", "og:locale", "og:site_name"]) if (!meta(html, "property", k)) fail(url, `missing ${k}`);
    if (meta(html, "property", "og:locale") !== "id_ID") fail(url, "og:locale not id_ID");
    for (const k of ["twitter:card", "twitter:title", "twitter:description", "twitter:image"]) if (!meta(html, "name", k)) fail(url, `missing ${k}`);
  }
  if (!/<html lang="id"/.test(html)) fail(url, "html lang != id");
  console.log(`    robots: ${meta(html, "name", "robots")} | title(${title.length}): ${title}`);
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const heads = [...body.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  if (heads.filter((h) => h === 1).length !== 1) fail(url, `H1 count ${heads.filter((h) => h === 1).length}`);
  if (heads[0] !== 1) fail(url, `first heading is h${heads[0]}`);
  for (let i = 1; i < heads.length; i++) if (heads[i] > heads[i - 1] + 1) fail(url, `heading skip h${heads[i - 1]} -> h${heads[i]}`);
  const imgs = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const img of imgs) if (!/alt="[^"]+"/.test(img)) fail(url, `img without alt`);
  const types = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { types.push(JSON.parse(m[1])["@type"]); } catch { fail(url, "invalid JSON-LD"); }
  }
  console.log(`    h:${heads.join("")} imgs:${imgs.length} jsonld:${types.join(",") || "-"}`);
  if (!is404 && path !== "/" && !types.includes("BreadcrumbList")) fail(url, "no BreadcrumbList");
  if (path.startsWith("/blog/")) {
    const text = (body.match(/<div class="prose-id[^"]*">([\s\S]*?)<\/div>/)?.[1] ?? "").replace(/<[^>]+>/g, " ");
    const words = text.split(/\s+/).filter(Boolean).length;
    console.log(`    words: ${words}`);
    if (words < 300) fail(url, `only ${words} words`);
  }
}
for (const p of ["/robots.txt", "/opengraph-image", "/logo.png"]) {
  const r = await fetch(base + p);
  console.log(`${r.status} ${p} ${r.headers.get("content-type")}`);
  if (p === "/robots.txt") console.log((await r.text()).trim().split("\n").map((l) => "    " + l).join("\n"));
}
console.log(failures ? `\n${failures} problem(s) found` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
