"use client";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const ARTICLES: Record<string, {
  title: string; category: string; author: string; authorImg: string;
  date: string; readTime: string; img: string;
  intro: string; sections: { heading: string; body: string }[];
  tags: string[];
}> = {
  "the-sovereign-cloud-why-on-premise-ai-is-the-future-of-data-privacy": {
    title: "The Sovereign Cloud: Why On-Premise AI is the Future of Data Privacy",
    category: "Transformation", author: "Frank Joel",
    authorImg: "https://framerusercontent.com/images/D3gag0wTRQzvb6CCfJkTShmXTPI.jpg",
    date: "May 2025", readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1400&q=80",
    tags: ["On-Premise","Data Privacy","Federated Learning","Enterprise AI","Compliance"],
    intro: "The conversation around AI and data privacy has fundamentally shifted. For years, enterprise teams weighed the trade-off between cloud AI capabilities and the risk of sensitive data leaving their perimeter. That trade-off is now obsolete.",
    sections: [
      {
        heading: "The Performance Gap Has Closed",
        body: "Federated learning, private model hosting, and on-premise inference infrastructure have matured to the point where enterprises can run frontier-class AI entirely within their own infrastructure. The performance gap between cloud-hosted and on-premise models has closed to near-zero for most enterprise use cases — a reality that makes the sovereignty argument overwhelming.",
      },
      {
        heading: "What This Means for Enterprise Strategy",
        body: "The question is no longer whether you can afford to keep AI on-premise — it's whether you can afford not to. Regulatory pressure, customer trust, and competitive moat all point in the same direction. GDPR, HIPAA, CCPA, and dozens of emerging frameworks create genuine legal exposure for organizations sending sensitive data to third-party cloud inference endpoints.",
      },
      {
        heading: "The Architecture Pattern",
        body: "At Spartan AI, we've deployed on-premise LLM stacks for healthcare, finance, and legal clients where HIPAA, SOC2, and attorney-client privilege constraints made cloud hosting untenable. In every case, the outcome was the same: full capability with full control. The architecture pattern we recommend centers on a privately hosted model server, a local vector database, and an air-gapped fine-tuning pipeline. This stack can be deployed on commodity GPU hardware and maintained by a small team.",
      },
      {
        heading: "The Path Forward",
        body: "The future belongs to organizations that treat their AI infrastructure the way they treat their financial data: as a sovereign asset, owned and controlled entirely by them. The tools to do this exist today — open-weight frontier models, efficient inference runtimes, and enterprise-grade vector databases. The only question is whether your organization has the will to make the transition before your competitors force the issue.",
      },
    ],
  },
  "the-architecture-of-autonomy-scaling-ai-within-legacy-frameworks": {
    title: "The Architecture of Autonomy: Scaling AI Within Legacy Frameworks",
    category: "Architecture", author: "Damilola Manuel",
    authorImg: "https://framerusercontent.com/images/9AvPLCB2PkQCEoFgNdwvDaIaGGI.jpg",
    date: "April 2025", readTime: "12 min read",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&q=80",
    tags: ["Legacy Systems","Middleware","Architecture","Integration","Enterprise"],
    intro: "The most common misconception about enterprise AI adoption is that it requires a clean slate — that you need to rebuild your data infrastructure, replace your legacy systems, and start fresh. In our experience deploying AI across complex enterprises, this is almost never true.",
    sections: [
      {
        heading: "Legacy Systems Contain Institutional Knowledge",
        body: "Legacy systems contain institutional knowledge accumulated over decades. The goal is not to replace them; it's to build an intelligence layer above them that can read, interpret, and act on the data they contain. Attempting to replace core systems creates multi-year disruptions and often destroys the contextual history that makes enterprise data valuable in the first place.",
      },
      {
        heading: "The Middleware Intelligence Layer",
        body: "The architectural pattern we use is what we call the Middleware Intelligence Layer (MIL). Rather than touching the underlying systems — which often requires multi-year ERP migration projects — we build a read layer that ingests data from legacy endpoints including SQL databases, FTP feeds, flat files, and existing APIs, then normalizes everything into a modern vector store that AI systems can efficiently query.",
      },
      {
        heading: "The Agent Layer",
        body: "Above the MIL sits the agent layer: autonomous AI workers that can answer queries, trigger workflows, draft communications, and escalate to humans when confidence thresholds drop. The entire stack communicates with legacy systems through existing interfaces — no refactoring required. This means enterprises can realize AI benefits within weeks rather than waiting years for a system modernization to complete.",
      },
      {
        heading: "The Data Archaeology Problem",
        body: "The key engineering challenge is not the AI — it's the data. Legacy systems were not designed for machine readability. Column names are cryptic, schemas are undocumented, and data quality is inconsistent. A significant portion of every engagement we run is what we call the data archaeology phase: understanding what the data actually means and building normalization pipelines that make it reliably usable by downstream AI systems.",
      },
      {
        heading: "Why This Approach Wins",
        body: "Once that foundation is in place, the AI layer deploys quickly. And because it sits above — not inside — the legacy stack, it can be upgraded, retrained, or replaced without touching the underlying systems the business runs on. This decoupling is the key architectural insight that allows enterprises to move fast without risking their operational core.",
      },
    ],
  },
  "human-centric-automation-designing-ai-that-empowers-your-workforce": {
    title: "Human-Centric Automation: Designing AI That Empowers Your Workforce",
    category: "Privacy", author: "Deborah Reachie",
    authorImg: "https://framerusercontent.com/images/pktP7O1JHzk75RWizEsb0jRSjk.jpg",
    date: "March 2025", readTime: "10 min read",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80",
    tags: ["Human-AI Collaboration","Change Management","Workforce","Design","Adoption"],
    intro: "The most successful AI deployments we have been part of share a common characteristic: they were designed with the end user at the center — not the CISO, not the CFO, but the person who would actually use the tool every day.",
    sections: [
      {
        heading: "Why Most AI Implementations Fail Silently",
        body: "AI implementations typically originate in executive mandates, get scoped by technical teams, and land in the hands of frontline workers with minimal input from those workers at any stage. The result is adoption failure — sophisticated tools that sit unused because they don't fit the actual workflow. This is the primary ROI killer in enterprise AI, and it's almost entirely avoidable.",
      },
      {
        heading: "The Shadow Workflow Audit",
        body: "Human-centric AI design starts with what we call the shadow workflow audit. Before writing a single line of code, we spend time with the people whose jobs the AI will touch. We map what they actually do versus what their job description says they do. We identify the friction points — the tasks they dread, the searches they repeat, the decisions they second-guess — because those are the highest-value intervention points for AI.",
      },
      {
        heading: "Invisible AI is the Best AI",
        body: "The best AI tools are invisible. They surface answers before the question is asked, draft the document before the request comes in, and route the ticket before the human even opens the queue. This requires deep integration into existing workflows rather than the creation of new interfaces users must learn. Every additional click or context switch is adoption friction that compounds over time into non-use.",
      },
      {
        heading: "Change Management as an Engineering Discipline",
        body: "Change management is as important as engineering. We build it into every engagement as a parallel workstream — not an afterthought. Frontline workers need to understand what the AI can and cannot do, how to provide feedback when it makes errors, and how their role evolves as the tool matures. Without this, even well-designed AI systems fail to achieve their intended impact.",
      },
      {
        heading: "The Talent Dividend",
        body: "Organizations that get this right don't just see productivity gains — they see measurable improvements in retention, engagement scores rise, and they become more attractive employers. People want to work with cutting-edge tools. When AI is designed for them rather than imposed on them, it becomes a competitive advantage in talent acquisition as much as in operational efficiency.",
      },
    ],
  },
  "rag-vs-fine-tuning-choosing-the-right-strategy": {
    title: "RAG vs. Fine-Tuning: Choosing the Right Strategy for Your Use Case",
    category: "Architecture", author: "Frank Joel",
    authorImg: "https://framerusercontent.com/images/D3gag0wTRQzvb6CCfJkTShmXTPI.jpg",
    date: "February 2025", readTime: "9 min read",
    img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1400&q=80",
    tags: ["RAG","Fine-Tuning","LLM","Architecture","Decision Framework"],
    intro: "One of the most consequential technical decisions in any enterprise AI project is whether to use retrieval-augmented generation, custom fine-tuning, or a combination of both. Getting this wrong is expensive. Getting it right is a significant competitive advantage.",
    sections: [
      {
        heading: "Understanding the Core Difference",
        body: "RAG retrieves relevant context from an external knowledge base at inference time and injects it into the model's context window. Fine-tuning adjusts the model's weights through additional training, baking knowledge and behavior directly into the model. Both approaches improve model performance for specific use cases, but through fundamentally different mechanisms — and each has distinct strengths and failure modes.",
      },
      {
        heading: "When RAG Wins",
        body: "RAG excels when knowledge is dynamic, needs to be frequently updated, or when the source of the answer must be auditable. For compliance-sensitive applications, RAG's ability to cite specific source documents is often a hard requirement. RAG is also significantly cheaper to implement than fine-tuning, making it the right first choice for most enterprise knowledge-base applications.",
      },
      {
        heading: "When Fine-Tuning Wins",
        body: "Fine-tuning wins when you need the model to adopt a specific tone, follow precise output formats reliably, or internalize domain-specific reasoning patterns that are difficult to express through retrieval alone. If your use case requires the model to reason about your domain the way your best expert would — not just retrieve facts — fine-tuning is often the better path.",
      },
      {
        heading: "The Combined Approach",
        body: "In practice, the highest-performing enterprise AI systems use both. A fine-tuned model that understands your domain deeply, augmented with RAG for current factual retrieval, consistently outperforms either approach alone. This combination is particularly powerful for customer-facing applications where tone, accuracy, and recency are all simultaneously critical.",
      },
    ],
  },
  "the-economics-of-ai-building-a-business-case": {
    title: "The Economics of AI: Building a Business Case Your CFO Will Approve",
    category: "Strategy", author: "Damilola Manuel",
    authorImg: "https://framerusercontent.com/images/9AvPLCB2PkQCEoFgNdwvDaIaGGI.jpg",
    date: "January 2025", readTime: "7 min read",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1400&q=80",
    tags: ["ROI","Strategy","Business Case","Finance","Investment"],
    intro: "The biggest barrier to enterprise AI adoption isn't technology — it's the inability to articulate a financially credible business case. This guide walks through how to build one that will survive scrutiny from finance leadership.",
    sections: [
      {
        heading: "Start With Baseline Metrics",
        body: "You cannot measure ROI without a baseline. Before any AI engagement begins, document the current state: how long does the target process take, how many people does it require, what is the error rate, and what does each error cost the business. These numbers become the denominator in your ROI calculation and provide the evidence base for every claim you make in your business case.",
      },
      {
        heading: "The Three ROI Categories",
        body: "Enterprise AI ROI falls into three categories: efficiency gains (same output with less input), quality improvements (better output at same or lower cost), and new revenue (capabilities that weren't previously possible). The most credible business cases include all three, with efficiency gains as the foundation because they are easiest to model and quickest to realize.",
      },
      {
        heading: "Phased Investment Roadmaps",
        body: "CFOs distrust large upfront AI investments without proof points. The most successful enterprise AI programs start with a small pilot scoped to one high-value process, generate measurable results within 90 days, and use those results to fund the next phase. This staged approach reduces approval risk, creates internal champions, and builds organizational AI capability incrementally.",
      },
      {
        heading: "Quantifying Indirect Benefits",
        body: "Retention improvements, quality score improvements, and reduced regulatory risk are real financial benefits that are often excluded from AI business cases because they are harder to quantify. Work with HR and legal to put ranges on these numbers — even conservative estimates add meaningfully to the total ROI picture and demonstrate analytical thoroughness to finance stakeholders.",
      },
    ],
  },
  "inference-at-scale-building-sub-50ms-ai-systems": {
    title: "Inference at Scale: Building Sub-50ms AI Systems for Global Deployments",
    category: "Infrastructure", author: "Deborah Reachie",
    authorImg: "https://framerusercontent.com/images/pktP7O1JHzk75RWizEsb0jRSjk.jpg",
    date: "December 2024", readTime: "14 min read",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=80",
    tags: ["Inference","Latency","Distributed Systems","Quantization","Infrastructure"],
    intro: "Latency is the silent killer of enterprise AI adoption. A model that takes four seconds to respond feels broken to users who expect sub-second interactions. Building AI systems that respond in under 50ms at global scale requires solving several overlapping engineering problems simultaneously.",
    sections: [
      {
        heading: "The Latency Budget",
        body: "Every millisecond of end-to-end latency has a source that can be measured and optimized. The typical latency budget breaks down into network transit time to the nearest inference node, queuing delay waiting for available compute, tokenization time, prefill computation for the prompt, and generation time for each output token. Optimizing inference latency means attacking each of these components systematically.",
      },
      {
        heading: "Model Quantization",
        body: "Quantization — reducing the numerical precision of model weights from 32-bit or 16-bit floating point to 8-bit integers or lower — is one of the highest-leverage latency optimizations available. Well-executed 8-bit quantization reduces model size by approximately 50%, increases throughput significantly, and typically degrades output quality by less than 1% on standard benchmarks for most enterprise use cases.",
      },
      {
        heading: "Distributed Inference Architecture",
        body: "For global deployments, the single most effective latency optimization is geographic distribution — placing inference nodes close to where users are located. A user in Singapore connecting to a model server in Virginia adds roughly 200ms of round-trip network latency before a single token is generated. Regional inference nodes with intelligent request routing can reduce this to under 20ms.",
      },
      {
        heading: "Caching and Prefix Reuse",
        body: "Many enterprise AI requests share common prefixes — system prompts, user context, or frequently accessed documents. KV-cache reuse allows the inference system to skip recomputing the key-value representations for these repeated tokens, dramatically reducing time-to-first-token for cached prefixes. Properly implemented caching can reduce effective latency by 40–60% for workloads with high prefix overlap.",
      },
      {
        heading: "Monitoring and SLA Management",
        body: "Sub-50ms latency is not a one-time achievement — it requires continuous monitoring and proactive capacity management. Instrumentation at every layer of the inference stack, combined with automatic failover to secondary regions when latency thresholds are breached, is the operational foundation that makes 99.9% latency SLAs achievable in production environments.",
      },
    ],
  },
};

const RELATED = [
  { slug:"rag-vs-fine-tuning-choosing-the-right-strategy", cat:"Architecture", title:"RAG vs. Fine-Tuning: Choosing the Right Strategy", img:"https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80" },
  { slug:"the-economics-of-ai-building-a-business-case", cat:"Strategy", title:"The Economics of AI: Building a Business Case", img:"https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80" },
  { slug:"inference-at-scale-building-sub-50ms-ai-systems", cat:"Infrastructure", title:"Inference at Scale: Sub-50ms AI Systems", img:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&q=80" },
];

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const a = ARTICLES[params.slug];
  const fallback = {
    title: "Article Coming Soon",
    category: "Insights", author: "Spartan AI Team",
    authorImg: "https://framerusercontent.com/images/D3gag0wTRQzvb6CCfJkTShmXTPI.jpg",
    date: "2025", readTime: "5 min", tags: [],
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1400&q=80",
    intro: "This article is coming soon. Check back shortly for the full piece.",
    sections: [],
  };
  const post = a || fallback;

  return (
    <div style={{ paddingTop: 80 }}>

      {/* ── HEADER ── */}
      <section className="section" style={{ background: "#fafaf8", borderBottom: "1px solid #f0f0ee" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
              <Link href="/articles" style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 11, color: "#a3a3a1", textDecoration: "none" }}
                onMouseOver={e => (e.currentTarget.style.color = "#0a0a0a")}
                onMouseOut={e => (e.currentTarget.style.color = "#a3a3a1")}>
                ← Insights
              </Link>
              <span style={{ color: "#e8e8e6" }}>/</span>
              <span style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 11, color: "#a3a3a1" }}>{post.category}</span>
            </div>
            <p className="text-label" style={{ marginBottom: 16 }}>{post.category}</p>
            <h1 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,52px)", letterSpacing: "-0.025em", lineHeight: 1.1, color: "#0a0a0a", marginBottom: 28 }}>
              {post.title}
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginBottom: 24 }}>
              <img src={post.authorImg} alt={post.author} style={{ width: 44, height: 44, borderRadius: "50%", objectFit: "cover" }} />
              <div>
                <p style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 14, color: "#0a0a0a" }}>{post.author}</p>
                <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "#a3a3a1", marginTop: 2 }}>{post.date} · {post.readTime}</p>
              </div>
              <div style={{ height: 32, width: 1, background: "#f0f0ee", margin: "0 8px" }} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {post.tags.slice(0, 3).map(t => (
                  <span key={t} style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 9, background: "#f0f0ee", color: "#525250", borderRadius: 100, padding: "4px 12px" }}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── HERO IMAGE ── */}
      <Reveal animation="fadeIn">
        <div style={{ aspectRatio: "21/9", overflow: "hidden", maxHeight: 480, background: "#f0f0ee" }}>
          <img src={post.img} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "grayscale(15%)" }} />
        </div>
      </Reveal>

      {/* ── BODY ── */}
      <section className="section" style={{ background: "#fff" }}>
        <div className="container" style={{ maxWidth: 760 }}>
          <Reveal>
            <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 20, color: "#525250", lineHeight: 1.75, marginBottom: 48, fontWeight: 400 }}>
              {post.intro}
            </p>
          </Reveal>
          <div style={{ height: 1, background: "#f0f0ee", marginBottom: 48 }} />
          {post.sections.map((sec, i) => (
            <Reveal key={sec.heading} delay={i * 60}>
              <div style={{ marginBottom: 48 }}>
                <h2 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: "clamp(18px,2vw,24px)", color: "#0a0a0a", marginBottom: 16, letterSpacing: "-0.015em" }}>
                  {sec.heading}
                </h2>
                <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 17, color: "#525250", lineHeight: 1.8 }}>
                  {sec.body}
                </p>
              </div>
            </Reveal>
          ))}

          {/* Share / CTA */}
          <Reveal>
            <div style={{ marginTop: 64, paddingTop: 48, borderTop: "1px solid #f0f0ee" }}>
              <p style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 15, color: "#0a0a0a", marginBottom: 20 }}>
                Ready to apply these insights?
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link href="/contact" className="btn btn-black" style={{ fontSize: 13, padding: "11px 24px" }}>Start a Project →</Link>
                <Link href="/articles" className="btn btn-outline" style={{ fontSize: 13, padding: "11px 24px" }}>More Articles</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── RELATED ── */}
      <section style={{ background: "#fafaf8", borderTop: "1px solid #f0f0ee", padding: "80px 0" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom: 12 }}>Continue Reading</p>
            <h2 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: 28, color: "#0a0a0a", marginBottom: 40, letterSpacing: "-0.02em" }}>Related Insights</h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {RELATED.map((r, i) => (
              <Reveal key={r.slug} delay={i * 70}>
                <Link href={`/articles/${r.slug}`} style={{ textDecoration: "none", display: "block" }}>
                  <div className="card insight-card" style={{ overflow: "hidden" }}>
                    <div style={{ height: 160, overflow: "hidden" }}>
                      <img src={r.img} alt={r.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    </div>
                    <div style={{ padding: "16px 18px 20px" }}>
                      <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 9, color: "#a3a3a1", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.1em" }}>{r.cat}</p>
                      <h3 style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 14, color: "#0a0a0a", lineHeight: 1.45 }} className="line-clamp-2">{r.title}</h3>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>
    </div>
  );
}
