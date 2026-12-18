import Link from "next/link";
import BlogArticle, { articleMetadata } from "@/components/BlogArticle";

const article = {
  path: "/blog/nextjs-seo-audit-rendering-indexing",
  title: "Next.js SEO Audit: Diagnose Rendering and Indexing Problems",
  description: "Audit a Next.js website using HTML responses, status codes, canonical tags, internal links and Google Search Console before changing its architecture.",
  published: "2026-12-08",
  updated: "2026-12-19",
};

export const metadata = articleMetadata(article);

export default function GuidePage() {
  return (
    <BlogArticle details={article}>
      <p className="lead">A Next.js website can look correct in a browser while search engines receive incomplete content, conflicting URLs or the wrong HTTP status. An SEO audit should identify the failing layer before recommending a rewrite.</p>
      <h2 className="h4 mt-4">1. Inspect the actual HTTP response</h2>
      <p>Choose a service page, an article, a translated page if present, and a removed URL. Fetch the HTML without running JavaScript. Look for the main heading, meaningful page copy, title, description, canonical and crawlable links. Then compare the browser-rendered result. Google can render JavaScript, but server-rendered or prerendered content is useful for both visitors and crawlers.</p>
      <div className="table-responsive my-3"><table className="table table-bordered"><caption>Sample URL audit matrix</caption><thead><tr><th scope="col">Page</th><th scope="col">Expected response</th><th scope="col">Evidence to record</th></tr></thead><tbody><tr><td>Service page</td><td>200</td><td>Distinct title, visible service copy and self canonical</td></tr><tr><td>Old URL with replacement</td><td>Permanent redirect</td><td>Final destination and absence of chains</td></tr><tr><td>Removed URL without replacement</td><td>404 or 410</td><td>Actual response status rather than a soft error page</td></tr><tr><td>Translated page</td><td>200</td><td>Correct language and reciprocal alternate links where applicable</td></tr></tbody></table></div>
      <h2 className="h4 mt-4">2. Separate discovery from indexing</h2>
      <p>Check that important pages appear in the sitemap and have normal anchor links from relevant pages. A sitemap helps discovery but does not guarantee indexing. In Search Console, inspect the URL, compare the declared and Google-selected canonical, and review the indexing explanation. Use the live test to diagnose current access; it does not prove the page has entered the index.</p>
      <h3 className="h5 mt-4">Use Search Console to choose what to fix</h3>
      <p>Filter the Search Console Performance report to one page and compare equal date ranges. Read the queries that generated impressions alongside their clicks and average position.</p>
      <ul>
        <li>If URL Inspection reports that the page is excluded, investigate the specific indexing reason before rewriting the search snippet.</li>
        <li>If the page is indexed and rarely appears, compare its topic and content with the queries you expect customers to use. Check whether it answers a specific question and is linked from the relevant service or guide.</li>
        <li>If the page gets impressions and few clicks, check its position and the results for those queries. Use a clear, accurate title and description that make the page’s purpose easy to understand.</li>
      </ul>
      <p>For example, 2 clicks from 80 impressions is a 2.5% click-through rate. Check which queries produced those impressions and where the page appeared before using the percentage to make a decision.</p>
      <h2 className="h4 mt-4">3. Investigate content and performance together</h2>
      <p>Compare the search intent of each page with its actual content. A commercial service page should explain scope and next steps, while a technical article should answer a specific problem with examples. Avoid creating several near-identical pages for keyword variants. Measure mobile loading and interaction using field data when available, supplemented by repeatable lab tests.</p>
      <h2 className="h4 mt-4">4. Prioritize fixes and verify again</h2>
      <p>Fix blocked or incorrect URLs first, followed by missing main content, canonical inconsistencies and internal linking gaps. Keep a before-and-after record of response status and HTML. Compare search impressions and qualified enquiries over subsequent weeks rather than assuming an immediate ranking increase.</p>
      <p>For a CMS migration, also use the <Link href="/blog/headless-cms-seo-checklist">headless CMS SEO launch checklist</Link> to plan redirects, language versions and publishing checks.</p>
      <p className="small">Google Search Central covers <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics">JavaScript SEO</a> and <a href="https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops">diagnosing search traffic changes</a>.</p>
      <div className="cta-banner mt-4"><h2 className="h4">Need a second opinion on your website?</h2><p>Share one affected URL, your frontend platform and the indexing or performance issue you want to investigate.</p><Link className="btn btn-brand-primary" href="/contact">Request a website review</Link></div>
    </BlogArticle>
  );
}
