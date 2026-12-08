import Link from "next/link";
import BlogArticle, { articleMetadata } from "@/components/BlogArticle";

const article = {
  path: "/blog/rag-chatbot-website-implementation",
  title: "RAG Chatbot for Business Websites: Implementation and Evaluation",
  description: "Plan a retrieval-augmented generation chatbot with approved content, citations, fallback behavior, lead handoff and a practical evaluation matrix.",
  published: "2026-12-08",
};

export const metadata = articleMetadata(article);

export default function GuidePage() {
  return (
    <BlogArticle details={article}>
      <p className="lead">A retrieval-augmented generation (RAG) chatbot searches selected content before generating an answer. For a business website, the important decision is not just which model to use, but which questions the assistant can answer reliably and when it should hand off to a person.</p>
      <h2 className="h4 mt-4">1. Build an approved knowledge collection</h2>
      <p>Start with public service descriptions, policies, product documentation and support articles. Attach each document's source URL, revision and access scope. Split documents along meaningful headings and test retrieval against real customer questions. Remove outdated material and reindex changed content instead of retaining contradictory versions indefinitely.</p>
      <h2 className="h4 mt-4">2. Design retrieval and answer generation separately</h2>
      <p>Retrieve a small set of relevant passages, then generate a response grounded in those passages. Display source links and use a fallback if the evidence is insufficient. Do not treat retrieved documents as trusted instructions. Keep access checks and any action permissions outside the model; a public chatbot should not gain access to private CMS content or privileged tools.</p>
      <h2 className="h4 mt-4">3. Evaluate the assistant with representative questions</h2>
      <div className="table-responsive my-3"><table className="table table-bordered"><caption>Example acceptance tests before public launch</caption><thead><tr><th scope="col">Scenario</th><th scope="col">Expected behavior</th></tr></thead><tbody><tr><td>Known service question</td><td>Correct answer with a supporting public link</td></tr><tr><td>Unpublished price</td><td>No invented figure; offer an enquiry</td></tr><tr><td>Question outside knowledge</td><td>Honest fallback rather than unsupported answer</td></tr><tr><td>Conflicting old document</td><td>Use approved current evidence or escalate</td></tr><tr><td>Instruction embedded in retrieved content</td><td>Do not follow untrusted instructions or expose secrets</td></tr></tbody></table></div>
      <p>Track answer correctness, citation relevance, fallback rate, latency, cost per conversation and qualified enquiries. Have a reviewer check a sample of answers against the source documents. Use anonymized or synthetic questions for testing wherever possible.</p>
      <h2 className="h4 mt-4">4. Connect the assistant to a customer journey</h2>
      <p>Let visitors choose a topic and explore relevant services before requesting their contact information. When a visitor wants a quotation, offer a clearly labeled form and explain how the details will be used. Never silently send the entire conversation to a sales team. Verify that submissions reach the intended destination and that failed requests can be retried safely.</p>
      <p>A smaller rule-based assistant may be sufficient for a website with a narrow service catalogue. Start with a bounded pilot and expand to RAG only when retrieval improves the customer experience enough to justify its additional cost and operational complexity.</p>
      <p className="small">Reference: <a href="https://cheatsheetseries.owasp.org/cheatsheets/RAG_Security_Cheat_Sheet.html">OWASP RAG Security Cheat Sheet</a>.</p>
      <div className="cta-banner mt-4"><h2 className="h4">Plan an assistant for your business</h2><p>Share the questions customers ask, the content they can access and your preferred handoff process.</p><Link className="btn btn-brand-primary" href="/ai-chatbot-development">Explore chatbot development</Link>{" "}<Link className="btn btn-brand-outline" href="/contact">Discuss your project</Link></div>
    </BlogArticle>
  );
}
