// Run after starting a production build, or against the deployed canonical site.
const base = new URL(process.argv[2] || "https://www.autonodeai.com");
const origin = base.origin;
let failures = 0;
function check(ok, message) {
  console.log((ok ? "PASS " : "FAIL ") + message);
  if (!ok) failures++;
}
async function read(url) {
  const response = await fetch(url, {
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
    headers: { "user-agent": "AutonodeAI-SEO-Check/1.0" },
  });
  return { response, body: await response.text() };
}
function attr(tag, name) {
  const match = tag.match(new RegExp("(?:^|\\s)" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"));
  return match ? (match[1] ?? match[2] ?? match[3]) : "";
}
try {
  const robots = await read(origin + "/robots.txt");
  check(robots.response.ok, "robots.txt returns a successful response");
  check(/^Sitemap:\s*https?:\/\/[^\s]+\/sitemap\.xml\s*$/im.test(robots.body), "robots.txt advertises sitemap.xml");
  check(!/^Disallow:\s*\/\s*$/im.test(robots.body), "robots.txt does not disallow the entire site");
  const sitemap = await read(origin + "/sitemap.xml");
  check(sitemap.response.ok, "sitemap.xml returns a successful response");
  const urls = [...sitemap.body.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/gi)].map(m => m[1].replace(/&amp;/g, "&"));
  check(urls.length > 0, "sitemap lists crawlable URLs");
  check(new Set(urls).size === urls.length, "sitemap has no duplicate URLs");
  const allowedOrigins = new Set([origin, "https://www.autonodeai.com"]);
  const seenTitles = new Set();
  for (const url of urls) {
    const canonicalUrl = new URL(url);
    if (!allowedOrigins.has(canonicalUrl.origin)) {
      check(false, "Unexpected sitemap origin: " + url);
      continue;
    }
    try {
      const { response, body } = await read(origin + canonicalUrl.pathname + canonicalUrl.search);
      check(response.status === 200, canonicalUrl.pathname + " returns HTTP 200");
      const links = body.match(/<link\b[^>]*>/gi) || [];
      const canonical = links.find(tag => attr(tag, "rel").toLowerCase() === "canonical");
      const canonicalHref = canonical ? attr(canonical, "href") : "";
      check(
        URL.canParse(canonicalHref) && new URL(canonicalHref).href === canonicalUrl.href,
        canonicalUrl.pathname + " canonical matches sitemap",
      );
      const meta = body.match(/<meta\b[^>]*>/gi) || [];
      const robotValues = meta.filter(tag => /^(robots|googlebot)$/i.test(attr(tag, "name"))).map(tag => attr(tag, "content"));
      robotValues.push(response.headers.get("x-robots-tag") || "");
      check(!robotValues.some(value => /\b(noindex|none)\b/i.test(value)), canonicalUrl.pathname + " has no noindex directive");
      const title = body.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim();
      check(!!title && !seenTitles.has(title), canonicalUrl.pathname + " has a unique nonempty title");
      if (title) seenTitles.add(title);
      check(meta.some(tag => attr(tag, "name").toLowerCase() === "description" && attr(tag, "content").trim()), canonicalUrl.pathname + " has a meta description");
    } catch (error) {
      check(false, canonicalUrl.pathname + ": " + error.message);
    }
  }
} catch (error) {
  check(false, error.message);
}
console.log(failures ? `${failures} SEO check(s) failed.` : "All SEO checks passed.");
process.exitCode = failures ? 1 : 0;
