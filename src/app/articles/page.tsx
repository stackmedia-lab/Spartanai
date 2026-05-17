"use client";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { useState } from "react";

const ARTICLES = [
  {
    slug: "the-sovereign-cloud-why-on-premise-ai-is-the-future-of-data-privacy",
    category: "Transformation",
    title: "The Sovereign Cloud: Why On-Premise AI is the Future of Data Privacy",
    excerpt: "Explore how federated learning and private hosting are allowing firms to innovate at scale without compromising security or data residency requirements.",
    author: "Frank Joel",
    authorImg: "https://framerusercontent.com/images/D3gag0wTRQzvb6CCfJkTShmXTPI.jpg",
    date: "May 2025",
    readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    featured: true,
  },
  {
    slug: "the-architecture-of-autonomy-scaling-ai-within-legacy-frameworks",
    category: "Architecture",
    title: "The Architecture of Autonomy: Scaling AI Within Legacy Frameworks",
    excerpt: "A comprehensive guide on integrating custom machine learning models into complex enterprise environments without disrupting existing operations.",
    author: "Damilola Manuel",
    authorImg: "https://framerusercontent.com/images/9AvPLCB2PkQCEoFgNdwvDaIaGGI.jpg",
    date: "April 2025",
    readTime: "12 min read",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    featured: false,
  },
  {
    slug: "human-centric-automation-designing-ai-that-empowers-your-workforce",
    category: "Privacy",
    title: "Human-Centric Automation: Designing AI That Empowers Your Workforce",
    excerpt: "Why the most successful AI implementations focus on augmenting human talent rather than simply replacing it — and how to get the balance right.",
    author: "Deborah Reachie",
    authorImg: "https://framerusercontent.com/images/pktP7O1JHzk75RWizEsb0jRSjk.jpg",
    date: "March 2025",
    readTime: "10 min read",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
    featured: false,
  },
  {
    slug: "rag-vs-fine-tuning-choosing-the-right-strategy",
    category: "Architecture",
    title: "RAG vs. Fine-Tuning: Choosing the Right Strategy for Your Use Case",
    excerpt: "A practical decision framework for enterprise teams evaluating retrieval-augmented generation versus custom model fine-tuning for their specific workload.",
    author: "Frank Joel",
    authorImg: "https://framerusercontent.com/images/D3gag0wTRQzvb6CCfJkTShmXTPI.jpg",
    date: "February 2025",
    readTime: "9 min read",
    img: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80",
    featured: false,
  },
  {
    slug: "the-economics-of-ai-building-a-business-case",
    category: "Strategy",
    title: "The Economics of AI: Building a Business Case Your CFO Will Approve",
    excerpt: "How to quantify AI ROI, structure phased investment roadmaps, and present a compelling case to finance and executive leadership.",
    author: "Damilola Manuel",
    authorImg: "https://framerusercontent.com/images/9AvPLCB2PkQCEoFgNdwvDaIaGGI.jpg",
    date: "January 2025",
    readTime: "7 min read",
    img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80",
    featured: false,
  },
  {
    slug: "inference-at-scale-building-sub-50ms-ai-systems",
    category: "Infrastructure",
    title: "Inference at Scale: Building Sub-50ms AI Systems for Global Deployments",
    excerpt: "A deep technical guide to distributed inference architecture, model quantization, and latency optimization for enterprise AI at global scale.",
    author: "Deborah Reachie",
    authorImg: "https://framerusercontent.com/images/pktP7O1JHzk75RWizEsb0jRSjk.jpg",
    date: "December 2024",
    readTime: "14 min read",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    featured: false,
  },
];

const CATS = ["All", "Architecture", "Transformation", "Privacy", "Strategy", "Infrastructure"];

const CAT_COLORS: Record<string, string> = {
  Transformation: "#f0f9e8",
  Architecture: "#e8f4fd",
  Privacy: "#fdf4e8",
  Strategy: "#f4e8fd",
  Infrastructure: "#e8fdf4",
};

export default function ArticlesPage() {
  const [activeCat, setActiveCat] = useState("All");

  const filtered = activeCat === "All" ? ARTICLES : ARTICLES.filter(a => a.category === activeCat);
  const [featured, ...rest] = filtered;

  return (
    <div style={{ paddingTop: 80 }}>

      {/* ── HERO ── */}
      <section className="section" style={{ background: "#fafaf8", borderBottom: "1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom: 16 }}>Insights</p>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "flex-end" }}>
            <Reveal delay={80}>
              <h1 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: "clamp(40px,5.5vw,72px)", letterSpacing: "-0.025em", lineHeight: 1.06, color: "#0a0a0a" }}>
                Thinking from the{" "}
                <span style={{ color: "#a3a3a1", fontStyle: "italic", fontWeight: 400 }}>frontier</span>{" "}
                of AI.
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 17, color: "#737371", lineHeight: 1.7 }}>
                Technical frameworks, model benchmarks, and strategic guides for leaders navigating the integration of custom neural architectures into enterprise operations.
              </p>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:800px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── FILTER TABS ── */}
      <div style={{ borderBottom: "1px solid #f0f0ee", background: "#fff", position: "sticky", top: 70, zIndex: 30 }}>
        <div className="container">
          <div style={{ display: "flex", gap: 4, padding: "12px 0", overflowX: "auto" }}>
            {CATS.map(cat => (
              <button key={cat} onClick={() => setActiveCat(cat)}
                style={{
                  fontFamily: "'Google Sans',sans-serif", fontSize: 13, fontWeight: 500,
                  padding: "7px 18px", borderRadius: 100, border: "none", cursor: "pointer",
                  background: activeCat === cat ? "#0a0a0a" : "transparent",
                  color: activeCat === cat ? "#fff" : "#737371",
                  transition: "all 0.2s ease", whiteSpace: "nowrap",
                }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── FEATURED ── */}
      {featured && (
        <section style={{ background: "#fff", padding: "64px 0 0", borderBottom: "1px solid #f0f0ee" }}>
          <div className="container">
            <Reveal>
              <Link href={`/articles/${featured.slug}`} style={{ textDecoration: "none", display: "block" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", paddingBottom: 64 }} className="featured-grid">
                  {/* Image */}
                  <div style={{ borderRadius: 20, overflow: "hidden", aspectRatio: "4/3", position: "relative" }} className="insight-card">
                    <img src={featured.img} alt={featured.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <div style={{ position: "absolute", top: 16, left: 16 }}>
                      <span style={{ background: CAT_COLORS[featured.category] || "#f0f0ee", borderRadius: 100, padding: "5px 14px", fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "#525250" }}>
                        {featured.category}
                      </span>
                    </div>
                    <div style={{ position: "absolute", top: 16, right: 16 }}>
                      <span style={{ background: "rgba(10,10,10,0.9)", color: "#fff", borderRadius: 100, padding: "5px 14px", fontFamily: "'Roboto Mono',monospace", fontSize: 10 }}>
                        Featured
                      </span>
                    </div>
                  </div>

                  {/* Text */}
                  <div>
                    <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "#a3a3a1", marginBottom: 16, letterSpacing: "0.08em" }}>
                      {featured.date} · {featured.readTime}
                    </p>
                    <h2 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: "clamp(22px,2.8vw,34px)", color: "#0a0a0a", lineHeight: 1.25, marginBottom: 16, letterSpacing: "-0.02em" }}>
                      {featured.title}
                    </h2>
                    <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 15, color: "#737371", lineHeight: 1.75, marginBottom: 28 }}>
                      {featured.excerpt}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
                      <img src={featured.authorImg} alt={featured.author} style={{ width: 36, height: 36, borderRadius: "50%", objectFit: "cover" }} />
                      <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#525250" }}>
                        Written by <strong>{featured.author}</strong>
                      </p>
                    </div>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 14, color: "#0a0a0a" }}>
                      Read Article
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3l3.5 3.5L8 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
          <style>{`@media(max-width:860px){.featured-grid{grid-template-columns:1fr!important;gap:32px!important;}}`}</style>
        </section>
      )}

      {/* ── GRID ── */}
      <section style={{ background: "#fff", padding: "64px 0 100px" }}>
        <div className="container">
          {rest.length > 0 && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {rest.map((a, i) => (
                <Reveal key={a.slug} delay={i * 70}>
                  <Link href={`/articles/${a.slug}`} style={{ textDecoration: "none", display: "block" }}>
                    <div className="card insight-card" style={{ overflow: "hidden", height: "100%", display: "flex", flexDirection: "column" }}>
                      <div style={{ height: 200, overflow: "hidden", flexShrink: 0 }}>
                        <img src={a.img} alt={a.title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                      </div>
                      <div style={{ padding: "20px 22px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                          <span style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 9, background: CAT_COLORS[a.category] || "#f0f0ee", color: "#525250", borderRadius: 100, padding: "4px 12px", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                            {a.category}
                          </span>
                          <span style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "#a3a3a1" }}>{a.readTime}</span>
                        </div>
                        <h3 style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 15, color: "#0a0a0a", lineHeight: 1.45, marginBottom: 10, flex: 1 }} className="line-clamp-2">
                          {a.title}
                        </h3>
                        <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#737371", lineHeight: 1.65, marginBottom: 16 }} className="line-clamp-2">
                          {a.excerpt}
                        </p>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: "auto", paddingTop: 16, borderTop: "1px solid #f0f0ee" }}>
                          <img src={a.authorImg} alt={a.author} style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }} />
                          <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "#a3a3a1" }}>{a.author} · {a.date}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#a3a3a1", fontFamily: "'Google Sans',sans-serif" }}>
              No articles in this category yet.
            </div>
          )}
        </div>
        <style>{`@media(max-width:900px){div[style*="repeat(3,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}@media(max-width:560px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── NEWSLETTER ── */}
      <section style={{ background: "#0a0a0a", padding: "100px 0" }}>
        <div className="container" style={{ maxWidth: 560, textAlign: "center" }}>
          <Reveal>
            <p className="text-label" style={{ color: "rgba(255,255,255,0.3)", marginBottom: 16 }}>Stay Sharp</p>
            <h2 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: "clamp(28px,3.5vw,44px)", color: "#fff", lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: 16 }}>
              Get AI insights in your inbox.
            </h2>
            <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 15, color: "rgba(255,255,255,0.45)", marginBottom: 32, lineHeight: 1.65 }}>
              Join 4,200 enterprise leaders receiving our weekly technical briefings on AI architecture, model releases, and deployment strategy.
            </p>
            <div style={{ display: "flex", gap: 10, maxWidth: 440, margin: "0 auto" }}>
              <input type="email" placeholder="Your email address"
                style={{ flex: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 100, padding: "12px 20px", fontSize: 13, color: "#fff", fontFamily: "'Google Sans',sans-serif", outline: "none" }}
                onFocus={e => (e.target.style.borderColor = "rgba(255,255,255,0.3)")}
                onBlur={e => (e.target.style.borderColor = "rgba(255,255,255,0.12)")} />
              <button className="btn btn-white" style={{ flexShrink: 0, fontSize: 13 }}>Subscribe →</button>
            </div>
            <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.25)", marginTop: 16, letterSpacing: "0.06em" }}>
              No spam. Unsubscribe anytime.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
