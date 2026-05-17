"use client";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const PROJECTS = [
  {
    slug: "cigna-smart-health-systems",
    category: "Healthcare AI",
    title: "Cigna Smart Health Systems",
    year: "2024",
    description: "Deployed a custom LLM pipeline that reduced support tickets by 80% while increasing user satisfaction scores across the enterprise health platform.",
    img: "https://framerusercontent.com/images/PXNhr4LbXoJRWLAHfzNTYjvdR5Y.png",
    stats: [{ v:"$45M+",l:"Funds raised" },{ v:"700%",l:"Social growth" },{ v:"41x",l:"ATH ROI" },{ v:"84",l:"Partnerships" }],
    tags: ["LLM Fine-Tuning","RAG Systems","HIPAA Compliance","Multi-Agent"],
  },
  {
    slug: "aetna-health-data-ecosystem",
    category: "Healthcare",
    title: "Aetna Health Data Ecosystem",
    year: "2024",
    description: "Built a comprehensive RAG system unifying 40+ siloed databases into a single queryable knowledge base for real-time clinical decision support.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
    stats: [{ v:"$62M+",l:"Funds raised" },{ v:"450%",l:"Social growth" },{ v:"32x",l:"ATH ROI" },{ v:"91",l:"Partnerships" }],
    tags: ["Data Pipelines","Vector DB","Clinical AI","ETL"],
  },
  {
    slug: "anthem-neural-care-network",
    category: "Healthcare",
    title: "Anthem Neural Care Network",
    year: "2023",
    description: "Architected a distributed neural inference network enabling real-time patient risk stratification at sub-100ms latency across 6,000+ care coordinator endpoints.",
    img: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=1000&q=80",
    stats: [{ v:"$82M+",l:"Funds raised" },{ v:"340%",l:"Social growth" },{ v:"19x",l:"ATH ROI" },{ v:"56",l:"Partnerships" }],
    tags: ["Distributed Inference","Fine-Tuning","Real-Time AI","LLaMA"],
  },
  {
    slug: "cvs-smart-supply-chain-hub",
    category: "Retail & Logistics",
    title: "CVS Smart Supply Chain Hub",
    year: "2023",
    description: "Engineered an autonomous agent network that dynamically rebalances inventory across 9,900+ pharmacy locations using predictive demand signals.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&q=80",
    stats: [{ v:"$59M+",l:"Funds raised" },{ v:"215%",l:"Social growth" },{ v:"73x",l:"ATH ROI" },{ v:"28",l:"Partnerships" }],
    tags: ["Autonomous Agents","Supply Chain","Predictive AI","Retail"],
  },
  {
    slug: "united-ai-security-protocol",
    category: "Cybersecurity",
    title: "United AI Security Protocol",
    year: "2023",
    description: "Deployed a zero-trust AI security layer monitoring and responding to anomalous access patterns across a 200,000-employee enterprise in real time.",
    img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1000&q=80",
    stats: [{ v:"$94M+",l:"Funds raised" },{ v:"120%",l:"Social growth" },{ v:"66x",l:"ATH ROI" },{ v:"12",l:"Partnerships" }],
    tags: ["Cybersecurity","Anomaly Detection","Zero-Trust","SIEM"],
  },
];

export default function ProjectsPage() {
  return (
    <div style={{ paddingTop:80 }}>

      {/* ── HERO ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:16 }}>Our Works</p>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"flex-end" }}>
            <Reveal delay={80}>
              <h1 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(40px,5.5vw,72px)", letterSpacing:"-0.025em", lineHeight:1.06, color:"#0a0a0a" }}>
                Projects that{" "}
                <span style={{ color:"#a3a3a1", fontStyle:"italic", fontWeight:400 }}>define</span>{" "}
                the standard.
              </h1>
            </Reveal>
            <Reveal delay={150}>
              <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:17, color:"#737371", lineHeight:1.7, marginBottom:24 }}>
                Each engagement is a bespoke architecture built to solve a specific enterprise challenge with measurable, lasting impact.
              </p>
              <Link href="/contact" className="btn btn-black" style={{ fontSize:14, padding:"12px 28px" }}>
                Start a Project →
              </Link>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:800px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── PROJECTS LIST ── */}
      <section className="section" style={{ background:"#fff" }}>
        <div className="container">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.slug} delay={60}>
              <Link href={`/project/${p.slug}`} style={{ textDecoration:"none", display:"block" }}>
                <div style={{
                  display:"grid",
                  gridTemplateColumns: i % 2 === 0 ? "1fr 1fr" : "1fr 1fr",
                  gap:64,
                  alignItems:"center",
                  paddingBottom:80,
                  marginBottom:80,
                  borderBottom: i < PROJECTS.length-1 ? "1px solid #f0f0ee" : "none",
                  direction: i % 2 === 1 ? "rtl" : "ltr",
                }} className="project-list-item">
                  {/* Image */}
                  <div style={{ direction:"ltr", position:"relative", borderRadius:20, overflow:"hidden", aspectRatio:"4/3" }}>
                    <img src={p.img} alt={p.title}
                      style={{ width:"100%", height:"100%", objectFit:"cover", filter:"grayscale(40%)", transition:"all 0.6s cubic-bezier(0.4,0,0.2,1)" }}
                      onMouseOver={e=>{e.currentTarget.style.filter="grayscale(0%)";e.currentTarget.style.transform="scale(1.03)";}}
                      onMouseOut={e=>{e.currentTarget.style.filter="grayscale(40%)";e.currentTarget.style.transform="scale(1)";}}
                    />
                    <div style={{ position:"absolute", top:16, left:16, display:"flex", gap:8, alignItems:"center" }}>
                      <span style={{ background:"rgba(255,255,255,0.92)", backdropFilter:"blur(8px)", borderRadius:100, padding:"5px 14px", fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#525250" }}>
                        {p.category}
                      </span>
                      <span style={{ background:"rgba(255,255,255,0.92)", backdropFilter:"blur(8px)", borderRadius:100, padding:"5px 14px", fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#a3a3a1" }}>
                        {p.year}
                      </span>
                    </div>
                  </div>

                  {/* Text */}
                  <div style={{ direction:"ltr" }}>
                    <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(22px,2.8vw,34px)", color:"#0a0a0a", lineHeight:1.2, marginBottom:16, letterSpacing:"-0.02em" }}>
                      {p.title}
                    </h2>
                    <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:15, color:"#737371", lineHeight:1.75, marginBottom:28 }}>
                      {p.description}
                    </p>

                    {/* Stats grid */}
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:28 }}>
                      {p.stats.map(s => (
                        <div key={s.l} style={{ background:"#fafaf8", border:"1px solid #f0f0ee", borderRadius:12, padding:"16px 14px" }}>
                          <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:20, color:"#0a0a0a" }}>{s.v}</p>
                          <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:10, color:"#a3a3a1", marginTop:2 }}>{s.l}</p>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:28 }}>
                      {p.tags.map(t => (
                        <span key={t} style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, background:"#f0f0ee", color:"#525250", borderRadius:100, padding:"5px 12px" }}>{t}</span>
                      ))}
                    </div>

                    <div style={{ display:"inline-flex", alignItems:"center", gap:10, fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:14, color:"#0a0a0a" }}
                      className="view-link">
                      View Case Study
                      <div style={{ width:32, height:32, borderRadius:"50%", background:"#0a0a0a", display:"flex", alignItems:"center", justifyContent:"center" }}>
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5h9M8 3l3.5 3.5L8 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <style>{`
          @media(max-width:900px){.project-list-item{grid-template-columns:1fr!important;direction:ltr!important;gap:32px!important;}}
          @media(max-width:700px){div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}
        `}</style>
      </section>

      {/* ── CTA ── */}
      <section style={{ background:"#fafaf8", borderTop:"1px solid #f0f0ee", padding:"100px 0" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <Reveal>
            <p className="text-label" style={{ marginBottom:16 }}>Next Steps</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(30px,4vw,50px)", letterSpacing:"-0.02em", color:"#0a0a0a", marginBottom:16 }}>
              Ready to become our next case study?
            </h2>
            <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:16, color:"#737371", marginBottom:36, maxWidth:400, margin:"0 auto 36px" }}>
              Every great outcome starts with a conversation. Let's explore what AI can unlock for your business.
            </p>
            <Link href="/contact" className="btn btn-black" style={{ fontSize:14, padding:"13px 36px" }}>
              Start a Project →
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
