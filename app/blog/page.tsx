import { sitePageMetadata } from "@/lib/site";
import Link from "next/link";

export const metadata = sitePageMetadata(
  "/blog",
  "Sitecore and Headless CMS Guides",
  "Compare Sitecore XP upgrades and SitecoreAI migrations, troubleshoot Next.js 404s, and test headless CMS websites before launch.",
);

const articles = [
  { href: "/blog/sitecore-experience-edge-cache-revalidation", title: "Sitecore Experience Edge and Next.js Cache Revalidation", description: "Trace stale published content through Experience Edge, frontend caches and CDN responses.", category: "Sitecore" },
  { href: "/blog/nextjs-seo-audit-rendering-indexing", title: "Next.js SEO Audit: Diagnose Rendering and Indexing Problems", description: "Check rendered HTML and use Search Console to diagnose indexing, low impressions and low click-through rates.", category: "SEO & performance" },
  { href: "/blog/rag-chatbot-website-implementation", title: "RAG Chatbot for Business Websites: Implementation and Evaluation", description: "Build an approved knowledge base, verify answers and create a reliable customer handoff.", category: "AI & chatbots" },
  {
    href: "/blog/sitecore-mvc-to-nextjs-migration",
    category: "Sitecore",
    title: "Sitecore MVC to Next.js Migration: A Component-by-Component Guide",
    description: "Map controller renderings, Glass.Mapper models, editing and integrations to a headless frontend.",
  },
  {
    href: "/blog/sitecore-xp-upgrade-vs-sitecoreai-migration",
    category: "Sitecore",
    title: "Sitecore XP Upgrade vs. SitecoreAI Migration",
    description: "Compare an XP upgrade, a SitecoreAI pilot, and a phased move. Use a representative page to test the choice.",
  },
  {
    href: "/blog/sitecore-xm-cloud-migration-estimate",
    category: "Sitecore",
    title: "How to Estimate a Sitecore XP to XM Cloud Migration",
    description: "Use a pilot, reusable components, and integration checks to build a migration estimate.",
  },
  {
    href: "/blog/sitecore-nextjs-published-page-404",
    category: "Sitecore",
    title: "Diagnose a Sitecore Next.js 404 After Publishing",
    description: "Use a worked Layout Service request to trace the published route, language and Next.js response.",
  },
  {
    href: "/blog/sitecore-xm-cloud-migration-checklist",
    category: "Sitecore",
    title: "Sitecore XP to XM Cloud Migration Checklist",
    description: "Scope the move, test a publishing pilot, and protect redirects and enquiries.",
  },
  {
    href: "/blog/headless-cms-seo-checklist",
    category: "SEO & performance",
    title: "Headless CMS SEO Checklist for Next.js",
    description: "Use a worked URL map to check redirects, canonicals, multilingual pages, and publishing before launch.",
  },
  {
    href: "/blog/sitecore-cms-guide",
    category: "Sitecore",
    title: "What Is Sitecore CMS? XP, XM, and XM Cloud Explained",
    description: "Compare the products and see how editorial and delivery workflows differ.",
  },
  {
    href: "/ai-chatbot-websites",
    category: "AI & chatbots",
    title: "How to Use a Website Chatbot to Capture Qualified Leads",
    description: "Choose the questions, define the handoff, and measure the leads your team can use.",
  },
  {
    href: "/ai-modern-web-development",
    category: "AI & chatbots",
    title: "Where AI Fits in Next.js and Headless CMS Websites",
    description: "Choose a first AI feature and test the answers and enquiries it produces.",
  },
];

export default function BlogPage() {
  const categories = ["Sitecore", "SEO & performance", "AI & chatbots"];
  return (
    <main>
      <header className="insights-hero">
        <div className="container">
          <span className="eyebrow mb-3">AutonodeAI knowledge hub</span>
          <h1 className="section-title">Practical guides for digital engineering</h1>
          <p className="section-copy mb-4">Explore migration decisions, troubleshoot publishing, improve search visibility and plan customer-facing AI.</p>
          <nav aria-label="Article categories" className="d-flex flex-wrap gap-2">
            {categories.map((category, index) => <a key={category} className="btn btn-brand-outline" href={"#topic-" + index}>{category}</a>)}
          </nav>
        </div>
      </header>
      <div className="container py-5">
        {categories.map((category, index) => (
          <section key={category} id={"topic-" + index} className="insights-topic mb-5">
            <h2 className="h3 mb-4">{category}</h2>
            <ul className="list-unstyled row g-4">
              {articles.filter(article => article.category === category).map(article => (
                <li className="col-md-6 col-lg-4" key={article.href}>
                  <article className="insight-card h-100">
                    <span className="insight-tag">{category}</span>
                    <h3 className="h5 mt-3"><Link href={article.href} className="stretched-link">{article.title}</Link></h3>
                    <p className="section-copy mb-3">{article.description}</p>
                    <span className="insight-read">Read guide →</span>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="cta-banner"><h2 className="h3">Turn the guidance into a project plan</h2><p className="section-copy">Tell us which challenge you are working on.</p><Link href="/contact" className="btn btn-brand-primary">Discuss your project</Link></div>
      </div>
    </main>
  );
}
