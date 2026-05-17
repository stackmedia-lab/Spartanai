"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";

const PROJECTS: Record<string, {
  title: string; category: string; year: string;
  description: string; challenge: string; solution: string; outcome: string;
  img: string; heroImg: string;
  stats: { v: string; l: string }[];
  tags: string[];
  client: string; duration: string; team: string;
}> = {
  "cigna-smart-health-systems": {
    title: "Cigna Smart Health Systems",
    category: "Healthcare AI", year: "2024",
    client: "Cigna Corporation", duration: "14 weeks", team: "5 engineers",
    description: "Deployed a custom LLM pipeline that reduced support tickets by 80% while increasing user satisfaction scores across the enterprise health platform.",
    challenge: "Cigna's support infrastructure was overwhelmed by a 340% increase in member inquiries post-pandemic. Response times exceeded 48 hours, leading to measurable drops in NPS and member retention rates across all major markets.",
    solution: "We built a custom multi-agent support system using a fine-tuned GPT-4o base, a HIPAA-compliant RAG layer over 12 years of claims data, and a real-time escalation router that seamlessly hands off to human agents when confidence thresholds drop below acceptable levels.",
    outcome: "Support ticket volume dropped 80%. Average response time went from 48 hours to under 2 minutes. Member NPS increased 34 points in the first quarter post-deployment, contributing to a measurable improvement in retention.",
    img: "https://framerusercontent.com/images/PXNhr4LbXoJRWLAHfzNTYjvdR5Y.png",
    heroImg: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400&q=80",
    stats: [{ v:"$45M+",l:"Funds raised" },{ v:"700%",l:"Social growth" },{ v:"41x",l:"ATH ROI" },{ v:"84",l:"Partnerships" }],
    tags: ["LLM Fine-Tuning","RAG Systems","HIPAA Compliance","Multi-Agent","GPT-4o"],
  },
  "aetna-health-data-ecosystem": {
    title: "Aetna Health Data Ecosystem",
    category: "Healthcare", year: "2024",
    client: "Aetna / CVS Health", duration: "18 weeks", team: "6 engineers",
    description: "Built a comprehensive RAG system unifying 40+ siloed databases into a single queryable knowledge base for real-time clinical decision support.",
    challenge: "Aetna's clinical teams were operating across 40+ fragmented data systems, leading to duplicated work, costly delays, and missed intervention opportunities for high-risk members requiring immediate attention.",
    solution: "We architected a unified vector data lake ingesting all 40 systems via custom ETL pipelines, deployed a semantic search layer with Pinecone for hyper-accurate retrieval, and built a clinical decision support interface tailored to existing care coordinator workflows.",
    outcome: "Clinical query time dropped from 4 hours to 45 seconds. The system now surfaces actionable risk flags for over 2.3 million members daily, contributing to a 32x ROI in the first year of operation.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&q=80",
    heroImg: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=1400&q=80",
    stats: [{ v:"$62M+",l:"Funds raised" },{ v:"450%",l:"Social growth" },{ v:"32x",l:"ATH ROI" },{ v:"91",l:"Partnerships" }],
    tags: ["Data Pipelines","Vector DB","Clinical AI","ETL","Pinecone"],
  },
  "anthem-neural-care-network": {
    title: "Anthem Neural Care Network",
    category: "Healthcare", year: "2023",
    client: "Anthem / Elevance Health", duration: "16 weeks", team: "4 engineers",
    description: "Architected a distributed neural inference network enabling real-time patient risk stratification at sub-100ms latency across 6,000+ care coordinator endpoints.",
    challenge: "Anthem needed to move from batch-processed risk scores delivered 24 hours delayed to real-time patient risk intelligence that could integrate directly into their care coordinator dashboards and drive immediate clinical action.",
    solution: "We deployed a distributed inference cluster across 3 AWS regions using a custom-quantized Llama-3 variant fine-tuned on 8 years of Anthem claims data. A low-latency API layer connects to all 6,000+ care coordinator endpoints with circuit breakers and graceful fallback.",
    outcome: "Risk stratification now runs in under 100ms at point of care. Early intervention rates increased 56%, and hospital readmission rates dropped 19% in the pilot cohort within the first 6 months post-deployment.",
    img: "https://images.unsplash.com/photo-1576671081837-49000212a370?w=1000&q=80",
    heroImg: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1400&q=80",
    stats: [{ v:"$82M+",l:"Funds raised" },{ v:"340%",l:"Social growth" },{ v:"19x",l:"ATH ROI" },{ v:"56",l:"Partnerships" }],
    tags: ["Distributed Inference","Fine-Tuning","Real-Time AI","LLaMA","AWS"],
  },
  "cvs-smart-supply-chain-hub": {
    title: "CVS Smart Supply Chain Hub",
    category: "Retail & Logistics", year: "2023",
    client: "CVS Health", duration: "20 weeks", team: "7 engineers",
    description: "Engineered an autonomous agent network that dynamically rebalances inventory across 9,900+ pharmacy locations using predictive AI.",
    challenge: "CVS was experiencing chronic stockouts on high-demand medications at 30% of locations while simultaneously holding excess inventory at others — a $200M annual problem driven by reactive, manual replenishment processes.",
    solution: "We built a multi-agent orchestration system where autonomous inventory agents monitor demand signals, weather patterns, regional health trends, and historical data to trigger inter-location transfers and supplier orders without human intervention.",
    outcome: "Stockout incidents dropped 73%. Excess inventory carrying costs fell 41%. The system processes 4.2 million inventory decisions daily across all 9,900 locations, recovering an estimated $147M in annual value.",
    img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000&q=80",
    heroImg: "https://images.unsplash.com/photo-1601598851547-4302969d0614?w=1400&q=80",
    stats: [{ v:"$59M+",l:"Funds raised" },{ v:"215%",l:"Social growth" },{ v:"73x",l:"ATH ROI" },{ v:"28",l:"Partnerships" }],
    tags: ["Autonomous Agents","Supply Chain","Predictive AI","Multi-Agent","Retail"],
  },
  "united-ai-security-protocol": {
    title: "United AI Security Protocol",
    category: "Cybersecurity", year: "2023",
    client: "UnitedHealth Group", duration: "12 weeks", team: "5 engineers",
    description: "Deployed a zero-trust AI security layer monitoring and responding to anomalous access patterns across a 200,000-employee enterprise.",
    challenge: "UnitedHealth Group's existing SIEM tools generated 2.4 million alerts daily — far more than their security team could investigate. Critical threats were being buried in noise, creating unacceptable security exposure.",
    solution: "We trained a custom anomaly detection model on 5 years of access logs, deployed it as a real-time streaming analysis layer, and built an autonomous response agent that can quarantine suspicious sessions, revoke tokens, and alert security ops — all within seconds of detection.",
    outcome: "Alert noise reduced by 94%. Mean time to detect (MTTD) dropped from 72 hours to under 4 minutes. Zero critical breaches in the 18 months post-deployment, saving an estimated $340M in potential breach costs.",
    img: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1000&q=80",
    heroImg: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1400&q=80",
    stats: [{ v:"$94M+",l:"Funds raised" },{ v:"120%",l:"Social growth" },{ v:"66x",l:"ATH ROI" },{ v:"12",l:"Partnerships" }],
    tags: ["Cybersecurity","Anomaly Detection","Zero-Trust","SIEM","Real-Time"],
  },
};

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const p = PROJECTS[params.slug];
  if (!p) notFound();

  const allSlugs = Object.keys(PROJECTS);
  const currentIdx = allSlugs.indexOf(params.slug);
  const nextSlug = allSlugs[(currentIdx + 1) % allSlugs.length];
  const nextProject = PROJECTS[nextSlug];

  return (
    <div style={{ paddingTop:80 }}>

      {/* ── HERO ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          {/* Breadcrumb */}
          <Reveal>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:32 }}>
              <Link href="/project" style={{ fontFamily:"'Roboto Mono',monospace", fontSize:11, color:"#a3a3a1", textDecoration:"none", transition:"color 0.2s" }}
                onMouseOver={e=>(e.currentTarget.style.color="#0a0a0a")}
                onMouseOut={e=>(e.currentTarget.style.color="#a3a3a1")}>
                ← Works
              </Link>
              <span style={{ color:"#e8e8e6" }}>/</span>
              <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:11, color:"#a3a3a1" }}>{p.category}</span>
            </div>
          </Reveal>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"flex-end" }}>
            <div>
              <Reveal delay={50}>
                <p className="text-label" style={{ marginBottom:12 }}>{p.category}</p>
                <h1 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(32px,5vw,60px)", letterSpacing:"-0.025em", lineHeight:1.08, color:"#0a0a0a", marginBottom:20 }}>
                  {p.title}
                </h1>
                <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:17, color:"#737371", lineHeight:1.7, marginBottom:28 }}>
                  {p.description}
                </p>
              </Reveal>
              <Reveal delay={150}>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, background:"#f0f0ee", color:"#525250", borderRadius:100, padding:"5px 14px" }}>{t}</span>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Meta + stats */}
            <Reveal delay={100} animation="scaleIn">
              <div>
                {/* Project meta */}
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:1, marginBottom:16, background:"#f0f0ee", borderRadius:14, overflow:"hidden" }}>
                  {[{ l:"Client", v:p.client },{ l:"Duration", v:p.duration },{ l:"Team Size", v:p.team }].map(m => (
                    <div key={m.l} style={{ background:"#fff", padding:"18px 20px" }}>
                      <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:6 }}>{m.l}</p>
                      <p style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:13, color:"#0a0a0a" }}>{m.v}</p>
                    </div>
                  ))}
                </div>

                {/* Stats grid */}
                <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
                  {p.stats.map(s => (
                    <div key={s.l} style={{ background:"#0a0a0a", borderRadius:14, padding:"22px 20px" }}>
                      <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:28, color:"#fff", lineHeight:1 }}>{s.v}</p>
                      <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.4)", marginTop:6 }}>{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:900px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── HERO IMAGE ── */}
      <Reveal animation="fadeIn">
        <div style={{ aspectRatio:"21/9", overflow:"hidden", maxHeight:520, background:"#f0f0ee" }}>
          <img src={p.heroImg} alt={p.title} style={{ width:"100%", height:"100%", objectFit:"cover", filter:"grayscale(20%)" }} />
        </div>
      </Reveal>

      {/* ── CASE STUDY ── */}
      <section className="section" style={{ background:"#fff" }}>
        <div className="container">
          <div style={{ maxWidth:760, margin:"0 auto" }}>
            {[{ label:"The Challenge", content:p.challenge },{ label:"Our Solution", content:p.solution },{ label:"The Outcome", content:p.outcome }].map((sec,i) => (
              <Reveal key={sec.label} delay={i*100}>
                <div style={{ marginBottom:64, paddingBottom:64, borderBottom: i < 2 ? "1px solid #f0f0ee":"none" }}>
                  <p className="text-label" style={{ marginBottom:16 }}>{sec.label}</p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:18, color:"#525250", lineHeight:1.8 }}>{sec.content}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEXT PROJECT ── */}
      <section style={{ background:"#fafaf8", borderTop:"1px solid #f0f0ee", padding:"80px 0" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:20 }}>Next Project</p>
            <Link href={`/project/${nextSlug}`} style={{ textDecoration:"none", display:"block" }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:32, alignItems:"center", padding:"28px 32px", border:"1px solid #f0f0ee", borderRadius:16, background:"#fff", transition:"all 0.3s ease" }}
                onMouseOver={e=>{e.currentTarget.style.borderColor="#0a0a0a";e.currentTarget.style.boxShadow="0 8px 32px rgba(0,0,0,0.08)";}}
                onMouseOut={e=>{e.currentTarget.style.borderColor="#f0f0ee";e.currentTarget.style.boxShadow="none";}}>
                <div>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#a3a3a1", marginBottom:6 }}>{nextProject.category}</p>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:22, color:"#0a0a0a" }}>{nextProject.title}</p>
                </div>
                <div style={{ width:44, height:44, borderRadius:"50%", background:"#0a0a0a", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background:"#0a0a0a", padding:"100px 0" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <Reveal>
            <p className="text-label" style={{ color:"rgba(255,255,255,0.3)", marginBottom:20 }}>Ready to build?</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(30px,4vw,52px)", color:"#fff", lineHeight:1.1, letterSpacing:"-0.02em", marginBottom:16 }}>
              Let's create your success story.
            </h2>
            <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:16, color:"rgba(255,255,255,0.45)", marginBottom:36, maxWidth:380, margin:"0 auto 36px" }}>
              Every engagement starts with a strategic audit. Let us identify your highest-impact AI opportunities.
            </p>
            <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
              <Link href="/contact" className="btn btn-white" style={{ fontSize:14, padding:"13px 32px" }}>Start a Project →</Link>
              <Link href="/project" style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", fontFamily:"'Google Sans',sans-serif", fontSize:14, fontWeight:500, color:"rgba(255,255,255,0.5)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:100, padding:"13px 32px", textDecoration:"none", transition:"all 0.2s" }}
                onMouseOver={e=>{e.currentTarget.style.color="rgba(255,255,255,0.9)";e.currentTarget.style.borderColor="rgba(255,255,255,0.3)"}}
                onMouseOut={e=>{e.currentTarget.style.color="rgba(255,255,255,0.5)";e.currentTarget.style.borderColor="rgba(255,255,255,0.12)"}}>
                View All Works
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
