import Image from "next/image";
import Link from "next/link";
import { ORGANIZATION_ID, SITE_NAME, SITE_URL, sitePageMetadata } from "@/lib/site";
import { cardImageSizes, halfContainerImageSizes } from "@/lib/image-sizes";

export const metadata = sitePageMetadata(
  "/",
  "Sitecore Migration, Headless CMS and AI Consulting",
  "Independent Sitecore XM Cloud migration, Next.js and AI consulting. Improve publishing, website SEO and customer engagement with a practical engineering plan.",
);

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": ORGANIZATION_ID },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <main>
        {/* HERO */}
        <section className="hero-section engagement-hero">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <span className="eyebrow mb-3">
                  Sitecore & Headless CMS
                </span>

                <h1 className="hero-title">
                  Modernize your website with Sitecore, Next.js and AI
                </h1>

                <p className="hero-text mb-4">
                  Plan a Sitecore migration, improve your current CMS, or build a faster headless website. Start with a focused review of your business goals and technical risks.
                </p>

                <div className="d-flex flex-wrap gap-3">
                  <Link
                    href="/sitecore-migration-review"
                    className="btn btn-brand-primary btn-lg"
                  >
                    Request a free migration review
                  </Link>

                  <Link href="/sitecore-xm-cloud-development" className="btn btn-brand-outline btn-lg">
                    Explore migration services
                  </Link>
                </div>

                <div className="engagement-proof mt-4">
                  <span>Independent consulting</span>
                  <span>Practical publishing pilots</span>
                  <span>SEO-aware delivery</span>
                </div>
                <p className="small text-body-secondary mt-3 mb-0">Not planning a migration? <Link href="/contact" className="text-link">Discuss your website or AI project.</Link></p>
              </div>

              <div className="col-lg-6">
                <div className="hero-visual">
                  <Image
                    src="/images/hero.jpg"
                    alt="Professional digital technology and enterprise web development"
                    width={900}
                    height={700}
                    sizes={halfContainerImageSizes}
                    className="hero-image"
                    priority
                  />
                  <div className="hero-floating-card">
                    <strong className="d-block mb-2">
                      Start with a practical pilot
                    </strong>
                    <span>
                      See how we test published content, language URLs and redirects before a migration cutover.
                    </span>
                    <Link href="/sitecore-migration-pilot" className="text-link d-block mt-2">Explore the pilot demo →</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="engagement-pathways" aria-labelledby="choose-path">
          <div className="container">
            <div className="mb-4">
              <span className="eyebrow mb-2">Choose your next step</span>
              <h2 id="choose-path" className="section-title">What are you trying to improve?</h2>
              <p className="section-copy mb-0">Find a starting point based on your current challenge.</p>
            </div>
            <div className="row g-3">
              {[
                { n: "01", title: "Migrate Sitecore", description: "Assess XP or XM, estimate the scope and plan a publishing pilot.", href: "/sitecore-migration-review", action: "Get a readiness review" },
                { n: "02", title: "Fix a website issue", description: "Investigate slow pages, publishing problems and search visibility.", href: "/contact", action: "Request a website review" },
                { n: "03", title: "Build a headless frontend", description: "Connect Next.js to a CMS with an editor-friendly workflow.", href: "/headless-cms-development", action: "Explore headless services" },
                { n: "04", title: "Engage customers with AI", description: "Plan a grounded assistant with a clear enquiry handoff.", href: "/ai-chatbot-development", action: "Explore AI services" },
              ].map(item => (
                <div className="col-md-6 col-xl-3" key={item.n}>
                  <article className="engagement-path h-100">
                    <span className="path-number" aria-hidden="true">{item.n}</span>
                    <h3 className="h5 mt-3">{item.title}</h3>
                    <p>{item.description}</p>
                    <Link href={item.href} className="stretched-link fw-semibold">{item.action} →</Link>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="services-section">
          <div className="container text-center">
            <span className="eyebrow mb-3">Core Services</span>

            <h2 className="section-title">Sitecore, Headless CMS and AI Services</h2>

            <p
              className="section-copy mx-auto mb-5"
              style={{ maxWidth: "760px" }}
            >
              Plan a migration, improve an existing CMS, or build a frontend
              that editors can publish to and customers can find.
            </p>

            <div className="row g-4">
              <div className="col-lg-4 col-md-6">
                <div className="service-card-light h-100 overflow-hidden">
                  <Image
                    src="/images/coding.jpg"
                    width={600}
                    height={420}
                    alt="Enterprise website development and software engineering"
                    sizes={cardImageSizes}
                    className="card-thumb-light"
                  />
                  <div className="p-4 text-start">
                    <h3 className="service-title">
                      <Link href="/headless-cms-development" className="text-link">Headless CMS and Next.js</Link>
                    </h3>
                    <p className="card-copy-dark mb-0">
                      Build or migrate a headless site with editorial preview, reliable publishing, and technical SEO.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="service-card-light h-100 overflow-hidden">
                  <Image
                    src="/images/workspace.jpg"
                    width={600}
                    height={420}
                    alt="Digital experience platform and CMS implementation"
                    sizes={cardImageSizes}
                    className="card-thumb-light"
                  />
                  <div className="p-4 text-start">
                    <h3 className="service-title"><Link href="/sitecore-development" className="text-link">Sitecore XP and XM Development</Link></h3>
                    <p className="card-copy-dark mb-0">
                      Build components, modernize an existing installation, or diagnose multilingual and publishing issues.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-lg-4 col-md-6">
                <div className="service-card-light h-100 overflow-hidden">
                  <Image
                    src="/images/ai.jpg"
                    width={600}
                    height={420}
                    alt="AI automation and modern digital solutions"
                    sizes={cardImageSizes}
                    className="card-thumb-light"
                  />
                  <div className="p-4 text-start">
                    <h3 className="service-title">
                      <Link href="/ai-chatbot-development" className="text-link">AI Chatbot Development</Link>
                    </h3>
                    <p className="card-copy-dark mb-0">
                      Connect a website assistant to approved content and build a clear handoff for support or sales enquiries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGIES */}
        <section className="tech-section">
          <div className="container text-center">
            <span className="eyebrow mb-3">Technology Stack</span>

            <h2 className="section-title">Technologies We Use</h2>

            <p
              className="section-copy mx-auto mb-5"
              style={{ maxWidth: "760px" }}
            >
              We build modern, scalable, and enterprise-ready digital solutions
              using proven technologies across content management, application
              development, cloud, and AI.
            </p>

            <div className="tech-list">
              <span>Sitecore</span>
              <span>WordPress</span>
              <span>Contentful</span>
              <span>Strapi</span>
              <span>.NET</span>
              <span>React</span>
              <span>Next.js</span>
              <span>Headless CMS</span>
              <span>Azure</span>
              <span>AI Integration</span>
            </div>
          </div>
        </section>

        {/* ABOUT / VALUE SECTION */}
        <section className="section-pad section-soft">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-6">
                <Image
                  src="/images/devices.jpg"
                  width={900}
                  height={650}
                  alt="Modern devices and digital platform engineering"
                  sizes={halfContainerImageSizes}
                  className="content-image"
                />
              </div>

              <div className="col-lg-6">
                <span className="eyebrow mb-3">Why AutonodeAI</span>

                <h2 className="section-title">
                  Know what you are building before committing to a full project
                </h2>

                <p className="section-copy">
                  Start with a representative workflow and agree on the checks your team can repeat. We focus on the editorial experience, published website and integrations that matter to your visitors.
                </p>

                <ul className="feature-list mt-4">
                  <li>
                    Premium modern UI with strong B2B technology positioning
                  </li>
                  <li>Enterprise CMS and DXP implementation capability</li>
                  <li>SEO-ready structure, content hierarchy, and metadata</li>
                  <li>
                    AI-led digital experiences and automation opportunities
                  </li>
                  <li>
                    Scalable architecture for future growth and integrations
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-banner text-center">
              <span className="eyebrow mb-3">Let’s Talk</span>

              <h2 className="section-title mb-3">
                Let&apos;s build your next website, CMS platform, or digital
                experience
              </h2>

              <p
                className="section-copy mx-auto mb-4"
                style={{ maxWidth: "760px" }}
              >
                Share what you want to build, improve, or migrate. We’ll follow
                up by email to discuss next steps.
              </p>

              <Link href="/contact" className="btn btn-brand-primary btn-lg">
                Discuss your project
              </Link>
            </div>
          </div>
        </section>
        <section className="section-pad section-soft" aria-labelledby="home-insights">
          <div className="container">
            <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
              <div>
                <span className="eyebrow mb-3">Latest insights</span>
                <h2 id="home-insights" className="section-title">Solve real engineering challenges</h2>
                <p className="section-copy mb-0">Original guides with practical examples and verification steps.</p>
              </div>
              <Link href="/blog" className="btn btn-brand-outline">Browse all guides →</Link>
            </div>
            <div className="row g-4">
              {[
                { tag: "Sitecore", title: "Experience Edge and Next.js cache revalidation", description: "Trace stale content through publishing, frontend caching and CDN responses.", href: "/blog/sitecore-experience-edge-cache-revalidation" },
                { tag: "Technical SEO", title: "Next.js SEO audit: rendering and indexing", description: "Find why important pages may not appear in search.", href: "/blog/nextjs-seo-audit-rendering-indexing" },
                { tag: "AI engineering", title: "RAG chatbot implementation and evaluation", description: "Design a knowledge-backed assistant with reliable customer handoff.", href: "/blog/rag-chatbot-website-implementation" },
              ].map(item => (
                <div className="col-md-6 col-lg-4" key={item.href}>
                  <article className="insight-card h-100">
                    <span className="insight-tag">{item.tag}</span>
                    <h3 className="h5 mt-3"><Link className="stretched-link" href={item.href}>{item.title}</Link></h3>
                    <p className="section-copy">{item.description}</p>
                    <span className="insight-read">Read guide →</span>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* FAQ */}
        <section className="section-pad">
          <div className="container">
            <div className="text-center mb-5">
              <span className="eyebrow mb-3">FAQs</span>
              <h2 className="section-title">Frequently Asked Questions</h2>
              <p className="section-copy mx-auto" style={{ maxWidth: "760px" }}>
                Answers to common questions about our website development, DXP,
                CMS, and AI services.
              </p>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="faq-card-light h-100">
                  <h3 className="card-title-dark mb-3">
                    Do you work with Sitecore and other CMS platforms?
                  </h3>
                  <p className="card-copy-dark mb-0">
                    Yes. We work with Sitecore, WordPress, Contentful, Strapi,
                    and headless CMS architectures depending on your business
                    and technical requirements.
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="faq-card-light h-100">
                  <h3 className="card-title-dark mb-3">
                    Can you build SEO-friendly business websites?
                  </h3>
                  <p className="card-copy-dark mb-0">
                    Yes. Our websites are structured for clean content
                    hierarchy, metadata, performance, and search visibility from
                    the beginning.
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="faq-card-light h-100">
                  <h3 className="card-title-dark mb-3">
                    Do you offer AI integration in websites?
                  </h3>
                  <p className="card-copy-dark mb-0">
                    Yes. We can integrate AI chatbots, intelligent search,
                    content automation, and other AI-powered features into
                    digital platforms and websites.
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div className="faq-card-light h-100">
                  <h3 className="card-title-dark mb-3">
                    How do I get started with AutonodeAI?
                  </h3>
                  <p className="card-copy-dark mb-0">
                    Send us a short note about your project goals. We’ll follow
                    up to discuss the platform, approach, and next steps.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
