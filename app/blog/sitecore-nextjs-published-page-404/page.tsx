import Link from "next/link";
import BlogArticle, { articleMetadata } from "@/components/BlogArticle";

const article = {
  path: "/blog/sitecore-nextjs-published-page-404",
  title: "Diagnose a Sitecore Next.js 404 After Publishing",
  description:
    "Diagnose a Sitecore Next.js 404 after publishing. Compare Layout Service or Experience Edge route data with the public page for the same site, path and language.",
  published: "2026-11-15",
  updated: "2026-12-19",
};

export const metadata = articleMetadata(article);

export default function SitecoreNextjs404Guide() {
  return (
    <BlogArticle details={article}>
      <p>
        When a page opens in the Sitecore editor and returns 404 in Next.js,
        take one failing URL and compare the route at each step. For example,
        with a request for <code>/en/products</code>, record the hostname,
        resolved Sitecore site name, requested language, and item path. Keep
        those inputs consistent when you compare preview and published delivery.
      </p>

      <h2 className="h4 mt-4">1. Confirm the site and language Next.js requests</h2>
      <p>
        Check the site name your frontend resolved for the hostname. On a JSS
        multisite setup, the production hostname, a Vercel preview hostname, and
        localhost can resolve different sites. Verify the site definition and
        the path that represents the home item. In particular, test the public
        homepage path <code>/</code> as well as a child page. Treat a route
        returned for <code>/home</code> as a separate result.
      </p>

      <h2 className="h4 mt-4">2. Check the route from the public delivery source</h2>
      <p>
        For a Sitecore XP or XM JSS site using REST Layout Service, compare the
        response from the authoring context with the response from the
        configured publishing target. For SitecoreAI or a headless site
        configured for Experience Edge, query the published route directly from
        the correct Edge tenant with the same site, path, and language.
        Check the route field inside the response even when the endpoint
        returns HTTP 200.
      </p>
      <h3 className="h5 mt-4">Worked example with the REST Layout Service</h3>
      <p>
        Suppose <code>/en/products</code> returns 404. For this example, the
        frontend resolves <code>sample-site</code> and passes <code>/products</code>
        {" "}as the item path and <code>en</code> as the language. Run this
        request from a trusted terminal using your delivery host and a test API
        key. Replace the sample values with the values your frontend sends.
      </p>
      <pre className="p-3 border rounded overflow-auto bg-body-tertiary">
        <code>{String.raw`curl --silent --show-error --include --get \
  "$SITECORE_DELIVERY_URL/sitecore/api/layout/render/jss" \
  --data-urlencode "item=/products" \
  --data-urlencode "sc_site=sample-site" \
  --data-urlencode "sc_lang=en" \
  --data-urlencode "sc_apikey=$SITECORE_API_KEY" \
  --data-urlencode "tracking=false"`}</code>
      </pre>
      <p>
        Record the HTTP status and the value of <code>sitecore.route</code> in
        the JSON. If the authoring request returns a route and the published
        request returns <code>null</code>, inspect the published English
        version and the Sitecore site definition that resolves the item path.
        If both return a route, compare the public Next.js environment, locale
        rewrite and route generation with the direct request. Redact the API
        key before sharing request URLs or logs.
      </p>
      <div className="table-responsive my-4">
        <table className="table table-bordered align-middle mb-0">
          <caption className="visually-hidden">Where to look when Sitecore returns different route results</caption>
          <thead>
            <tr><th scope="col">What you see</th><th scope="col">What to check next</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Published route is null</th><td>Check publish restrictions, the target, the language version, and whether the site definition and its home item resolve on the delivery side.</td></tr>
            <tr><th scope="row">Only one language is missing</th><td>Verify the published version in that language and the configured fallback. Compare the full public URL and the language requested by the frontend.</td></tr>
            <tr><th scope="row">Published data is correct, frontend returns 404</th><td>Compare the data fetched in the deployed app with the direct query. Check environment configuration, locale rewrites, route handling, and revalidation.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className="h4 mt-4">3. Verify the fix outside the editor</h2>
      <p>
        Open the public URL in a clean browser session, follow any redirects, and
        verify the final status, title, and canonical. Check a second URL using
        the same template and one in another language if available. If a fresh
        publish is part of the fix, verify that the published change appears on
        the site after its configured revalidation interval.
      </p>
      <p>
        If the page returns HTTP 200 and shows outdated content, follow the{" "}
        <Link href="/blog/sitecore-experience-edge-cache-revalidation">Experience Edge and Next.js cache revalidation guide</Link>
        {" "}to find where the outdated response is being served.
      </p>

      <div className="cta-banner mt-4">
        <h2 className="h4">Need help with a Sitecore publishing issue?</h2>
        <p>Share the Sitecore version, the affected URL, and what changes between preview and production.</p>
        <Link href="/sitecore-development" className="btn btn-brand-primary">Explore Sitecore development support</Link>
      </div>
      <p className="small mt-4 mb-0">
        Sitecore documentation covers the{" "}
        <a href="https://doc.sitecore.com/xp/en/developers/hd/20/sitecore-headless-development/layout-service.html">REST Layout Service</a>
        {", "}
        <a href="https://doc.sitecore.com/xp/en/developers/hd/22/sitecore-headless-development/troubleshooting-the-next-js-multisite-add-on.html">JSS multisite troubleshooting</a>
        {" "}and{" "}
        <a href="https://doc.sitecore.com/sai/en/developers/sitecoreai/experience-edge.html">Experience Edge publishing and delivery</a>.
      </p>
    </BlogArticle>
  );
}
