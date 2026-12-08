import Link from "next/link";
import BlogArticle, { articleMetadata } from "@/components/BlogArticle";

const article = {
  path: "/blog/sitecore-mvc-to-nextjs-migration",
  title: "Sitecore MVC to Next.js Migration: A Component-by-Component Guide",
  description:
    "Plan a Sitecore MVC to Next.js migration. Map controller renderings, Glass.Mapper models, placeholders, editing, forms and publishing to a headless architecture.",
  published: "2026-12-08",
};

export const metadata = articleMetadata(article);

export default function SitecoreMvcToNextJsPage() {
  return (
    <BlogArticle details={article}>
      <p className="lead">
        Moving a Sitecore MVC website to Next.js changes the delivery architecture,
        not just the view syntax. Start with one rendering and its dependencies,
        prove the editing and publishing workflow, and then repeat the pattern.
        Decide separately whether to retain your current Sitecore platform or
        migrate from XP or XM to SitecoreAI (XM Cloud).
      </p>

      <h2 className="h4 mt-4">1. Map MVC renderings to headless components</h2>
      <div className="table-responsive my-3">
        <table className="table table-bordered align-middle mb-0">
          <caption>Example mapping for an existing Sitecore MVC implementation</caption>
          <thead><tr><th scope="col">Existing implementation</th><th scope="col">Target design</th><th scope="col">What to verify</th></tr></thead>
          <tbody>
            <tr><th scope="row">Controller or view rendering</th><td>React component registered in the frontend component map</td><td>Rendering name, data source, parameters and field editing</td></tr>
            <tr><th scope="row">Glass.Mapper model</th><td>Typed data from layout or GraphQL responses</td><td>Missing fields, rich text, linked items and language fallback</td></tr>
            <tr><th scope="row">Dynamic placeholder</th><td>Headless placeholder and nested component structure</td><td>Allowed components, ordering and repeated instances</td></tr>
            <tr><th scope="row">Controller calling an external service</th><td>Server-side integration or protected backend endpoint</td><td>Authentication, timeouts, errors and secret handling</td></tr>
            <tr><th scope="row">MVC form</th><td>Supported form integration or a validated server-side submission flow</td><td>Validation, spam protection, consent and destination receipt</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Do not assume that every Glass.Mapper model needs an equivalent class or
        that every controller belongs in the browser. Identify the fields the
        rendering actually needs, and keep credentials and privileged operations
        on the server. Select a Sitecore SDK compatible with your target platform
        and frontend version before implementing the component map.
      </p>

      <h2 className="h4 mt-4">2. Work through one representative component</h2>
      <p>
        Consider a promotional card with a headline, rich text, image, link and
        optional nested cards. Inventory its template, data source rules,
        rendering parameters and any controller logic. Define the TypeScript
        field contract from an actual layout response, then render it using
        editing-aware field components supported by your chosen Sitecore SDK.
      </p>
      <p>
        Test populated and empty fields, an external link, a missing image,
        multiple cards and a second language. Ask an editor to change the title,
        apply rich-text formatting and replace the image in the relevant editing
        interface. Check both the editing view and the published page.
      </p>

      <h2 className="h4 mt-4">3. Separate authoring, preview and production delivery</h2>
      <p>
        Confirm the site name, route, language and credentials for each
        environment. On a SitecoreAI deployment, compare the published content
        delivered by Experience Edge with the public frontend response. On an
        existing XP or XM headless deployment, use the configured delivery
        endpoint instead. Avoid exposing preview secrets or management API
        credentials in client-side code.
      </p>
      <p>
        When a page works in preview but returns a 404 or stale content in
        production, follow the{" "}
        <Link href="/blog/sitecore-nextjs-published-page-404">Sitecore Next.js publishing troubleshooting guide</Link>{" "}
        before changing the component itself.
      </p>

      <h2 className="h4 mt-4">4. Define acceptance criteria before expanding the migration</h2>
      <ul>
        <li>The component renders correctly with empty, localized and fully populated content.</li>
        <li>An editor can add, reorder, edit and publish it using the intended authoring workflow.</li>
        <li>The public URL returns the expected status, canonical and language metadata.</li>
        <li>Forms reach their test destination; credentials remain server-side.</li>
        <li>Mobile performance and accessibility are compared with the legacy page.</li>
        <li>The team can redeploy or roll back the frontend independently of content changes.</li>
      </ul>
      <p>
        Record engineering and editorial test effort separately. Reuse the
        measured effort for similar renderings and estimate integration-heavy
        components individually. The{" "}
        <Link href="/blog/sitecore-xm-cloud-migration-estimate">migration estimation guide</Link>{" "}
        explains how to turn those measurements into a wider project estimate.
      </p>

      <h2 className="h4 mt-4">5. Choose the migration scope</h2>
      <p>
        A frontend modernization on your existing Sitecore installation may be
        appropriate when replacing MVC is the immediate goal. A move to
        SitecoreAI also requires decisions about content migration, hosting,
        integrations and XP-specific features. Check the vendor-supported
        migration paths and your platform versions before committing to either.
      </p>
      <p>
        Official reference:{" "}
        <a href="https://www.sitecore.com/resources/insights/development/migrating-to-sitecoreai-cms">Sitecore's guidance on migrating to SitecoreAI CMS</a>.
      </p>
      <div className="cta-banner mt-4">
        <h2 className="h4">Get a second opinion on your MVC migration</h2>
        <p>Share your Sitecore version, one representative rendering and the editing or integration requirement that must survive the move.</p>
        <div className="d-flex flex-wrap gap-2">
          <Link href="/sitecore-migration-review" className="btn btn-brand-primary">Request a free migration review</Link>
          <Link href="/sitecore-xm-cloud-development" className="btn btn-brand-outline">Explore migration services</Link>
        </div>
      </div>
    </BlogArticle>
  );
}
