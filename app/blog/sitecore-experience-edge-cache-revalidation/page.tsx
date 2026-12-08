import Link from "next/link";
import BlogArticle, { articleMetadata } from "@/components/BlogArticle";

const article = {
  path: "/blog/sitecore-experience-edge-cache-revalidation",
  title: "Sitecore Experience Edge and Next.js Cache Revalidation",
  description: "Diagnose stale Sitecore content after publishing by comparing Experience Edge, Next.js caching and CDN responses. Use a repeatable publishing test.",
  published: "2026-12-08",
};

export const metadata = articleMetadata(article);

export default function GuidePage() {
  return (
    <BlogArticle details={article}>
      <p className="lead">When a Sitecore editor publishes a change but the public Next.js page remains stale, separate the publishing result from the frontend cache. A full redeploy might hide the problem without fixing the refresh workflow.</p>
      <h2 className="h4 mt-4">1. Trace the content through each delivery layer</h2>
      <p>Record the site name, language, route and a harmless visible revision marker. Confirm the editor published the intended version and check the published delivery API for that exact route and locale. Experience Edge exposes published content through its delivery APIs; preview data alone is not proof of a successful public publish.</p>
      <div className="table-responsive my-3"><table className="table table-bordered align-middle"><caption>Illustrative publishing diagnosis</caption><thead><tr><th scope="col">Observed result</th><th scope="col">Next check</th></tr></thead><tbody><tr><td>Preview shows revision B; Edge still shows A</td><td>Publishing job, target, language and dependencies</td></tr><tr><td>Edge shows B; public page shows A</td><td>Frontend data cache, route generation and revalidation</td></tr><tr><td>Origin shows B; CDN shows A</td><td>Response cache policy and CDN invalidation</td></tr><tr><td>Only one language is stale</td><td>Locale-specific route and cache key</td></tr></tbody></table></div>
      <h2 className="h4 mt-4">2. Choose the refresh strategy for your SDK</h2>
      <p>Identify whether the application uses static generation, incremental regeneration or a newer cache-components architecture. Sitecore Content SDK supports on-demand static revalidation in compatible App Router setups. Older JSS projects may use different rendering and invalidation mechanisms. Do not copy a newer starter template into an older project without checking versions.</p>
      <p>Use a verified publishing notification to invalidate only affected routes or content tags. A shared navigation change can affect multiple pages, while a local data source may affect one. Authenticate revalidation requests, validate the affected paths and keep credentials server-side.</p>
      <h2 className="h4 mt-4">3. Measure publishing freshness rather than guessing</h2>
      <p>For a staging pilot, publish revision B and record when the publishing job completes, when the delivery API first returns B, and when the public page first shows B. Repeat for a translated page and a shared component. Record errors and retry behavior separately. Agree on an acceptable freshness window with editors before choosing cache settings.</p>
      <p>If the route returns 404 rather than old content, use the <Link href="/blog/sitecore-nextjs-published-page-404">published page troubleshooting guide</Link> to check routing before changing cache behavior.</p>
      <h2 className="h4 mt-4">4. Protect production reliability</h2>
      <p>Avoid purging every cache on every small edit. Batch related changes where appropriate, handle duplicate notifications, and monitor failures without logging credentials or sensitive content. Test the behavior during a temporary upstream failure and confirm that the frontend recovers.</p>
      <p className="small">References: <a href="https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge.html">Experience Edge documentation</a> and <a href="https://doc.sitecore.com/sai/en/developers/content-sdk/20/on-demand-static-revalidation-for-app-router-apps.html">on-demand static revalidation</a>.</p>
      <div className="cta-banner mt-4"><h2 className="h4">Diagnose your Sitecore publishing workflow</h2><p>Share your SDK version, affected route and the observed difference between preview and published delivery.</p><Link className="btn btn-brand-primary" href="/contact">Discuss your publishing issue</Link></div>
    </BlogArticle>
  );
}
