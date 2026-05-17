"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import Ticker from "@/components/Ticker";

/* ─── DATA ─── */
const BRANDS = [
  { name: "Cigna",   src: "https://framerusercontent.com/images/FIkeNB0CMpKHgxqL0a3aPHKlAyQ.png" },
  { name: "Aetna",   src: "https://framerusercontent.com/images/nJbNnh8E8FlHfzjwzNY6HTfjGnE.png" },
  { name: "CVS",     src: "https://framerusercontent.com/images/3EwtMm1CTn3V13Xu2ufZVUnW4.png" },
  { name: "United",  src: "https://framerusercontent.com/images/C7otSLQhZagCjkAC4M6MX1Ns.png" },
  { name: "Anthem",  src: "https://framerusercontent.com/images/PNxA5d1umCQiNSezotkgCnArwqU.png" },
];

const PROJECTS = [
  { slug:"cigna-smart-health-systems",       category:"Healthcare AI",       title:"Cigna Smart Health Systems",       img:"https://framerusercontent.com/images/PXNhr4LbXoJRWLAHfzNTYjvdR5Y.png", stats:[{v:"$45M+",l:"Funds raised"},{v:"700%",l:"Social growth"},{v:"41x",l:"ATH ROI"},{v:"84",l:"Partnerships"}]},
  { slug:"aetna-health-data-ecosystem",      category:"Healthcare",          title:"Aetna Health Data Ecosystem",      img:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80", stats:[{v:"$62M+",l:"Funds raised"},{v:"450%",l:"Social growth"},{v:"32x",l:"ATH ROI"},{v:"91",l:"Partnerships"}]},
  { slug:"anthem-neural-care-network",       category:"Healthcare",          title:"Anthem Neural Care Network",       img:"https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80", stats:[{v:"$82M+",l:"Funds raised"},{v:"340%",l:"Social growth"},{v:"19x",l:"ATH ROI"},{v:"56",l:"Partnerships"}]},
  { slug:"cvs-smart-supply-chain-hub",       category:"Retail & Logistics",  title:"CVS Smart Supply Chain Hub",       img:"https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80", stats:[{v:"$59M+",l:"Funds raised"},{v:"215%",l:"Social growth"},{v:"73x",l:"ATH ROI"},{v:"28",l:"Partnerships"}]},
  { slug:"united-ai-security-protocol",      category:"Cybersecurity",       title:"United AI Security Protocol",      img:"https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80", stats:[{v:"$94M+",l:"Funds raised"},{v:"120%",l:"Social growth"},{v:"66x",l:"ATH ROI"},{v:"12",l:"Partnerships"}]},
];

const CAPABILITIES = [
  {
    num:"001", title:"Autonomous Agent Architecture Labs",
    desc:"Architecting robust server environments and local LLM integrations to ensure data remains secure and local.",
    img:"https://framerusercontent.com/images/qWpzthqQ4FGQWP39IeKgah1OP8.png",
  },
  {
    num:"002", title:"Autonomous Agentic Workflows",
    desc:"End-to-end automation pipelines that orchestrate multi-step reasoning tasks across your enterprise stack with precision.",
    img:"https://framerusercontent.com/images/pEct5trUmjDYAblzuKYq2MpHaA.png",
  },
  {
    num:"003", title:"Data Pipelines & RAG Systems",
    desc:"Semantic vector search, unified data lakes, and token-optimized flows for hyper-accurate retrieval at scale.",
    img:"https://framerusercontent.com/images/qWpzthqQ4FGQWP39IeKgah1OP8.png",
  },
];

const TESTIMONIALS = [
  { name:"Marcus Cheng",  role:"Head of AI, Aetna",       img:"https://framerusercontent.com/images/9AvPLCB2PkQCEoFgNdwvDaIaGGI.jpg",  quote:"The custom agentic workflows they built reduced our manual data entry by 90%, saving us hundreds of hours weekly." },
  { name:"David Rossi",   role:"Lead Dev, Cigna",         img:"https://framerusercontent.com/images/D3gag0wTRQzvb6CCfJkTShmXTPI.jpg",  quote:"Their team didn't just provide tools; they provided a roadmap for AI integration that actually makes sense for ROI." },
  { name:"Sarah Jenkins", role:"CTO, Anthem Group",       img:"https://framerusercontent.com/images/pktP7O1JHzk75RWizEsb0jRSjk.jpg",  quote:"A game-changer for our R&D. The neural infrastructure is robust, secure, and perfectly tailored to our niche stack." },
  { name:"Elena Vance",   role:"VP Eng, UnitedHealth",    img:"https://framerusercontent.com/images/2418vQBGZ7CPVHaaIlQ5wuUyr4.jpg",  quote:"Incredible technical depth. They handled our complex RAG implementation with ease and delivered ahead of schedule." },
];

const PROCESS = [
  { num:"// 01", tag:"Audit",     title:"Comprehensive Strategic Audit",    desc:"We perform a deep-layer analysis of your current technical stack and fragmented data silos to identify high-impact AI opportunities that align with your core business objectives and ROI targets." },
  { num:"// 02", tag:"Design",    title:"Custom Architecture Design",       desc:"Our engineers blueprint a bespoke AI architecture—selecting the right models, databases, and orchestration frameworks to match your infrastructure and scale requirements precisely." },
  { num:"// 03", tag:"Prototype", title:"Rapid Prototype Development",      desc:"We build a fully functional prototype in weeks, not months—allowing your team to see real outputs and validate the approach before committing to full deployment." },
  { num:"// 04", tag:"Deploy",    title:"Enterprise Scale Deployment",      desc:"We handle end-to-end deployment, monitoring, and optimization—ensuring your new AI systems are performant, reliable, and ready for production traffic from day one." },
];

const TEAM = [
  { name:"Sarah Jenkins",  role:"Head of Machine Learning",     img:"https://framerusercontent.com/images/OrsgMbvM0AZiEvhgHFZUJM2g.png",   quote:"Our focus remains on the ethical deployment of large-scale models. We ensure every neural architecture we build is interpretable, secure, and ready for enterprise-grade scrutiny." },
  { name:"Marcus Cheng",   role:"Principal Design Director",    img:"https://framerusercontent.com/images/BbqpJjnldDFDulJFBarqs7wJpFk.png",  quote:"AI shouldn't feel like a black box. My goal is to design intuitive interfaces that make complex data actionable, ensuring human-machine collaboration is seamless." },
  { name:"Elena Vance",    role:"Lead Cognitive Scientist",     img:"https://framerusercontent.com/images/8k7FcfFSjgocOslFu94p0ih1UY.png",   quote:"We study the cognitive friction between AI output and human decision-making. We create tools that naturally align with how your best employees actually think and work." },
  { name:"David Rossi",    role:"Infrastructure Architect",     img:"https://framerusercontent.com/images/FnCj7jgTvcpKSt0CUVIqbyiS9o.png",   quote:"Latency is the enemy of adoption. I architect backbone solutions to ensure complex RAG systems deliver sub-second responses, maintaining 99.9% uptime across distributed clusters." },
];

const PRICING = [
  { tier:"Core",   monthly:618,  annual:495,  tag:"Automate your repetitive tasks.",   features:["3 Automation Flows","Standard RAG Support","1 Admin Seat","Discord Support"],       featured:false },
  { tier:"Growth", monthly:1562, annual:1250, tag:"Advanced agentic workflows.",        features:["10 Automation Flows","Vector DB Hosting","5 Admin Seats","Priority Email"],         featured:true  },
  { tier:"Pro",    monthly:3625, annual:2900, tag:"Custom neural architecture.",        features:["Unlimited Flows","Custom Fine-Tuning","15 Admin Seats","24/7 Slack Connect"],       featured:false },
  { tier:"Scale",  monthly:9375, annual:7500, tag:"Enterprise infrastructure.",         features:["Full Neural Stack","On-Premise LLMs","Unlimited Seats","Dedicated Engineer"],       featured:false },
];

const FAQS = [
  { q:"How do you ensure our data remains secure?",       a:"We utilize SOC2-compliant local vector databases and on-premise LLM hosting to ensure your proprietary data never leaves your infrastructure." },
  { q:"What is the typical deployment timeline?",         a:"Most projects move from audit to initial prototype within 4–6 weeks. Enterprise-scale deployments typically complete within 12–16 weeks, depending on complexity." },
  { q:"Can we integrate with our existing CRM?",          a:"Absolutely. We specialize in building custom connectors that integrate seamlessly with Salesforce, HubSpot, ServiceNow, and virtually any API-accessible system." },
  { q:"Do you provide model fine-tuning?",                a:"Yes. Our Pro and Scale tiers include custom fine-tuning on your proprietary data, enabling models that reflect your domain expertise and institutional knowledge." },
  { q:"How do you calculate ROI for automation?",         a:"We establish baseline metrics during the audit phase and track time-saved, error-reduction, and throughput gains. Most clients see full ROI within 6 months." },
  { q:"Do we own the custom code you build?",             a:"Yes. All custom code, models, and architectures built under contract are fully owned by you upon final delivery and payment." },
  { q:"What models do you specialize in?",                a:"We work across OpenAI GPT-4o, Anthropic Claude, Meta Llama, Mistral, and domain-specific open-source models. We match the model to the mission." },
];

const ARTICLES = [
  { slug:"the-sovereign-cloud-why-on-premise-ai-is-the-future-of-data-privacy", cat:"Transformation", title:"The Sovereign Cloud: Why On-Premise AI is the Future of Data Privacy", excerpt:"Explore how federated learning and private hosting are allowing firms to innovate without risking security.", author:"Frank Joel",      img:"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80" },
  { slug:"the-architecture-of-autonomy-scaling-ai-within-legacy-frameworks",    cat:"Architecture",   title:"The Architecture of Autonomy: Scaling AI Within Legacy Frameworks",    excerpt:"A comprehensive guide on integrating custom machine learning models into complex enterprise environments.", author:"Damilola Manuel", img:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80" },
  { slug:"human-centric-automation-designing-ai-that-empowers-your-workforce",  cat:"Privacy",        title:"Human-Centric Automation: Designing AI That Empowers Your Workforce",  excerpt:"Why the most successful AI implementations focus on augmenting human talent rather than replacing it.",      author:"Deborah Reachie",img:"https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" },
];

const LANGS = ["ZH","HI","ES","FR","AR","BN","PT","RU","EN","DE","JA","KO","TR","IT","PL","NL"];

/* ─── HERO ─── */
function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section className="hero-section">
      {/* Grid bg */}
      <div className="hero-grid-bg" />
      {/* Gradient orbs */}
      <div className="hero-gradient-orb" style={{ width:600,height:600,top:-200,right:-100,background:"radial-gradient(circle,rgba(200,240,79,0.12),transparent 70%)" }} />
      <div className="hero-gradient-orb" style={{ width:400,height:400,bottom:-100,left:-80,background:"radial-gradient(circle,rgba(100,120,255,0.06),transparent 70%)" }} />

      <div className="container" style={{ position:"relative", zIndex:2 }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:64, alignItems:"center", minHeight:"80vh" }}>

          {/* LEFT TEXT */}
          <div>
            {/* Badge */}
            <div style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.6s cubic-bezier(0.16,1,0.3,1) 0ms",
              display:"inline-flex", alignItems:"center", gap:8,
              background:"rgba(10,10,10,0.06)", border:"1px solid rgba(10,10,10,0.1)",
              borderRadius:100, padding:"6px 14px", marginBottom:28
            }}>
              <span style={{ width:7,height:7,borderRadius:"50%",background:"#22c55e",display:"inline-block",boxShadow:"0 0 0 3px rgba(34,197,94,0.2)" }} />
              <span style={{ fontFamily:"'Roboto Mono',monospace",fontSize:11,fontWeight:500,color:"#525250",letterSpacing:"0.06em" }}>
                Neural Intelligence Platform
              </span>
            </div>

            {/* Heading */}
            <h1 className="hero-title" style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(32px)",
              transition: "all 0.72s cubic-bezier(0.16,1,0.3,1) 100ms",
              marginBottom: 24,
            }}>
              Scale your ideas.<br />
              <span style={{ color:"#a3a3a1", fontStyle:"italic", fontWeight:400 }}>Build</span> with AI.
            </h1>

            {/* Sub */}
            <p className="hero-subtitle" style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(28px)",
              transition: "all 0.72s cubic-bezier(0.16,1,0.3,1) 200ms",
              marginBottom: 36,
            }}>
              Deploy custom neural agents, LLMs, and automation in one seamless flow.
            </p>

            {/* CTA */}
            <div style={{
              display:"flex", gap:12, flexWrap:"wrap",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(24px)",
              transition: "all 0.72s cubic-bezier(0.16,1,0.3,1) 300ms",
              marginBottom: 56,
            }}>
              <Link href="/contact" className="btn btn-black" style={{ fontSize:14, padding:"12px 28px" }}>
                Start Build
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
              <Link href="/digital-brain" className="btn btn-outline" style={{ fontSize:14, padding:"12px 28px" }}>
                Digital Brain v4.0.2
              </Link>
            </div>

            {/* Mini stats */}
            <div style={{
              display:"flex", gap:40, flexWrap:"wrap",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.72s cubic-bezier(0.16,1,0.3,1) 420ms",
            }}>
              {[{v:"+2,400",l:"Active deployments"},{v:"8,200+",l:"Brands worldwide"},{v:"99.9%",l:"Uptime SLA"}].map(s => (
                <div key={s.l}>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif",fontSize:22,fontWeight:700,color:"#0a0a0a",lineHeight:1 }}>{s.v}</p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:11,color:"#a3a3a1",marginTop:4,fontWeight:400 }}>{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Hero Image */}
          <div style={{ position:"relative" }}>
            {/* Main card */}
            <div className="hero-image-card" style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "scale(1) translateY(0)" : "scale(0.95) translateY(24px)",
              transition: "all 1s cubic-bezier(0.16,1,0.3,1) 200ms",
            }}>
              {/* Brain visualization image */}
              <div style={{ position:"relative", aspectRatio:"4/3", overflow:"hidden" }}>
                <img
                  src="https://framerusercontent.com/images/PXNhr4LbXoJRWLAHfzNTYjvdR5Y.png"
                  alt="Digital Brain Neural Network"
                  style={{ width:"100%",height:"100%",objectFit:"cover",display:"block" }}
                />
                {/* Overlay gradient */}
                <div style={{ position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(200,240,79,0.08) 0%,transparent 60%)" }} />
                {/* Video overlay button */}
                <Link href="/digital-brain" style={{
                  position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",
                  textDecoration:"none",
                }}>
                  <div style={{
                    width:64,height:64,borderRadius:"50%",
                    background:"rgba(255,255,255,0.92)",backdropFilter:"blur(12px)",
                    display:"flex",alignItems:"center",justifyContent:"center",
                    boxShadow:"0 8px 32px rgba(0,0,0,0.16)",
                    transition:"transform 0.2s ease",
                  }}
                  onMouseOver={e=>(e.currentTarget.style.transform="scale(1.08)")}
                  onMouseOut={e=>(e.currentTarget.style.transform="scale(1)")}
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                      <path d="M6 4l12 6-12 6V4z" fill="#0a0a0a"/>
                    </svg>
                  </div>
                </Link>
              </div>

              {/* Card footer bar */}
              <div style={{ background:"#fff",padding:"16px 20px",display:"flex",alignItems:"center",justifyContent:"space-between",borderTop:"1px solid rgba(0,0,0,0.06)" }}>
                <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                  <div className="hero-live-dot" />
                  <div>
                    <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"#a3a3a1",letterSpacing:"0.12em",textTransform:"uppercase" }}>Digital Brain</p>
                    <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:12,fontWeight:700,color:"#0a0a0a",marginTop:1 }}>// Model v4.0.2</p>
                  </div>
                </div>
                <div style={{ display:"flex",gap:6 }}>
                  {["#22c55e","#f59e0b","#ef4444"].map(c=>(
                    <div key={c} style={{ width:8,height:8,borderRadius:"50%",background:c,opacity:0.7 }} />
                  ))}
                </div>
              </div>
            </div>

            {/* Floating stat — active agents */}
            <div className="stat-floater anim-float" style={{
              bottom:-24, left:-28,
              opacity: mounted ? 1 : 0,
              transition:"opacity 0.6s ease 700ms",
            }}>
              <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"rgba(255,255,255,0.5)",letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4 }}>Active Agents</p>
              <p style={{ fontFamily:"'Google Sans Display',sans-serif",fontSize:24,fontWeight:700,lineHeight:1 }}>15,400+</p>
            </div>

            {/* Floating stat — inference speed */}
            <div className="stat-floater" style={{
              top:20, right:-24, background:"#fff", color:"#0a0a0a",
              border:"1px solid rgba(0,0,0,0.08)",
              boxShadow:"0 8px 24px rgba(0,0,0,0.1)",
              opacity: mounted ? 1 : 0,
              transition:"opacity 0.6s ease 800ms",
            }}>
              <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"#a3a3a1",letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:4 }}>Inference Speed</p>
              <p style={{ fontFamily:"'Google Sans Display',sans-serif",fontSize:22,fontWeight:700,lineHeight:1 }}>&lt;50<span style={{ fontSize:13,fontWeight:400,color:"#a3a3a1" }}>ms</span></p>
            </div>

            {/* Language pill */}
            <div style={{
              position:"absolute", bottom:70, right:-20,
              background:"rgba(200,240,79,0.15)", border:"1px solid rgba(200,240,79,0.4)",
              borderRadius:100, padding:"6px 14px",
              fontFamily:"'Roboto Mono',monospace", fontSize:10, fontWeight:700,
              color:"#6b7c0a", letterSpacing:"0.06em",
              opacity: mounted ? 1 : 0,
              transition:"opacity 0.6s ease 900ms",
            }}>
              95+ Languages
            </div>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 900px) {
          .hero-section > .container > div { grid-template-columns: 1fr !important; gap: 48px !important; }
          .stat-floater { display: none !important; }
        }
      `}</style>
    </section>
  );
}

/* ─── BRAND MARQUEE ─── */
function BrandMarquee() {
  const doubled = [...BRANDS,...BRANDS,...BRANDS,...BRANDS,...BRANDS];
  return (
    <section style={{ borderTop:"1px solid #f0f0ee", borderBottom:"1px solid #f0f0ee", padding:"44px 0", background:"#fafaf8" }}>
      <p style={{ textAlign:"center", fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:32 }}>
        +2,400 active deployments and 8,200 brands trust our high-performance architecture.
      </p>
      <div className="marquee-wrap">
        <div className="marquee-track">
          {doubled.map((b,i)=>(
            <div key={i} className="marquee-item" style={{ opacity:0.35, filter:"grayscale(100%)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <img src={b.src} alt={b.name} style={{ height:28, objectFit:"contain", maxWidth:120 }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── STATS SECTION ─── */
function StatsSection() {
  return (
    <section className="section" style={{ background:"#fff" }}>
      <div className="container">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
          {/* Left text */}
          <Reveal>
            <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:20, color:"#525250", lineHeight:1.7, marginBottom:48, maxWidth:440 }}>
              Automate the manual, accelerate the future. Our custom AI solutions deliver measurable growth and operational excellence.
            </p>
            <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:14, color:"#a3a3a1", lineHeight:1.7, maxWidth:400 }}>
              Empowering teams with intelligent tools that turn complex data into actionable business outcomes daily.
            </p>
          </Reveal>

          {/* Right stats */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:2 }}>
            {[
              { val:120, suffix:"M+", prefix:"$", label:"Revenue generated for our clients through AI-led optimizations.", sub:null },
              { val:15400, suffix:"+", prefix:"", label:"active agents", sub:"across enterprise deployments" },
              { val:4, suffix:"x", prefix:"", label:"Faster speed", sub:"to market" },
              { val:99.9, suffix:"%", prefix:"", label:"Inference speed", sub:"Real-time processing for enterprise-grade deployments." },
            ].map((s,i)=>(
              <Reveal key={s.label} delay={i*80}>
                <div style={{
                  background: i===3 ? "#0a0a0a" : i===1 ? "#f5f5f3" : "#fff",
                  color: i===3 ? "#fff" : "#0a0a0a",
                  padding:"32px 28px",
                  border:"1px solid",
                  borderColor: i===3 ? "#0a0a0a" : "#f0f0ee",
                  borderRadius: i===0 ? "16px 0 0 0" : i===1 ? "0 16px 0 0" : i===2 ? "0 0 0 16px" : "0 0 16px 0",
                }}>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontSize:42, fontWeight:700, lineHeight:1, marginBottom:8 }}>
                    <CountUp end={s.val} prefix={s.prefix} suffix={s.suffix} decimals={s.suffix==="%"&&s.val<100?1:0} />
                  </p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color: i===3 ? "rgba(255,255,255,0.6)" : "#737371", lineHeight:1.5 }}>
                    {s.label}
                  </p>
                  {s.sub && <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:11, color: i===3 ? "rgba(255,255,255,0.4)" : "#a3a3a1", marginTop:4 }}>{s.sub}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Testimonial pull-quote */}
        <Reveal delay={200}>
          <div style={{ marginTop:64, border:"1px solid #f0f0ee", borderRadius:16, padding:"36px 40px", display:"flex", alignItems:"center", gap:40, background:"#fafaf8", flexWrap:"wrap" }}>
            <img src={BRANDS[3].src} alt="United" style={{ height:28, objectFit:"contain", opacity:0.35, filter:"grayscale(100%)", flexShrink:0 }} />
            <div style={{ width:1, height:48, background:"#e8e8e6", flexShrink:0 }} className="hide-sm" />
            <div style={{ flex:1, minWidth:260 }}>
              <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:18, fontWeight:500, color:"#0a0a0a", lineHeight:1.55, marginBottom:12 }}>
                "The custom LLM they built for us reduced our support tickets by 80% while increasing user satisfaction."
              </p>
              <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:11, color:"#a3a3a1", letterSpacing:"0.06em" }}>— CTO, Cigna</p>
            </div>
          </div>
        </Reveal>
      </div>
      <style>{`@media(max-width:768px){.hide-sm{display:none!important}}`}</style>
    </section>
  );
}

/* ─── PROJECTS / WORKS ─── */
function WorksSection() {
  return (
    <section className="section" id="works" style={{ background:"#fafaf8", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:56, gap:24, flexWrap:"wrap" }}>
            <div>
              <p className="text-label" style={{ marginBottom:12 }}>Our Works</p>
              <h2 className="section-title">Selected Projects</h2>
            </div>
            <Link href="/project" className="btn btn-outline" style={{ flexShrink:0 }}>View All →</Link>
          </div>
        </Reveal>

        <div className="works-grid">
          {PROJECTS.map((p,i)=>(
            <Reveal key={p.slug} delay={i*60}>
              <Link href={`/project/${p.slug}`} style={{ textDecoration:"none", display:"block" }} className="project-card">
                <div className="card" style={{ overflow:"hidden", border:"1px solid #f0f0ee" }}>
                  <div className="project-card-img" style={{ height:240, position:"relative" }}>
                    <img src={p.img} alt={p.title} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                    <div style={{ position:"absolute", top:14, left:14 }}>
                      <span style={{ background:"rgba(255,255,255,0.9)", backdropFilter:"blur(8px)", borderRadius:100, padding:"4px 12px", fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#525250", fontWeight:500 }}>
                        {p.category}
                      </span>
                    </div>
                  </div>
                  <div style={{ padding:"20px 24px 24px" }}>
                    <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:16, gap:12 }}>
                      <h3 style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:15, color:"#0a0a0a", lineHeight:1.35 }}>{p.title}</h3>
                      <div style={{ width:32, height:32, borderRadius:"50%", border:"1px solid #e8e8e6", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.2s ease" }}
                        className="proj-arrow"
                      >
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6h8M6 2l4 4-4 4" stroke="#0a0a0a" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px 20px" }}>
                      {p.stats.map(s=>(
                        <div key={s.l}>
                          <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontSize:18, fontWeight:700, color:"#0a0a0a" }}>{s.v}</p>
                          <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:11, color:"#a3a3a1", marginTop:1 }}>{s.l}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`.project-card:hover .proj-arrow{background:#0a0a0a;border-color:#0a0a0a;} .project-card:hover .proj-arrow path{stroke:#fff}`}</style>
    </section>
  );
}

/* ─── CAPABILITIES ─── */
function CapabilitiesSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section" id="capabilities" style={{ background:"#fff", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <p className="text-label" style={{ marginBottom:12 }}>CAPABILITIES</p>
          <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:15, color:"#737371", marginBottom:8, maxWidth:520 }}>
            We bridge the gap between abstract machine learning and practical business utility through bespoke engineering.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:64, gap:24, flexWrap:"wrap" }}>
            <h2 className="section-title" style={{ maxWidth:520 }}>Tailored Intelligence for Modern Enterprises.</h2>
            <Link href="/contact" className="btn btn-black" style={{ flexShrink:0 }}>Start Build →</Link>
          </div>
        </Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40, alignItems:"start" }}>
          {/* Left: tabs */}
          <div>
            {CAPABILITIES.map((c,i)=>(
              <Reveal key={c.num} delay={i*80}>
                <div
                  className={`cap-tab ${active===i?"active":""}`}
                  onClick={()=>setActive(i)}
                  style={{ borderRadius:12, marginBottom:4, userSelect:"none" }}
                >
                  <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom: active===i ? 10 : 0 }}>
                    <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#a3a3a1", fontWeight:500, minWidth:28 }}>{c.num}</span>
                    <h3 style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:15, color: active===i ? "#0a0a0a" : "#737371", transition:"color 0.2s" }}>{c.title}</h3>
                    <div style={{ marginLeft:"auto" }}>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: active===i ? "rotate(45deg)" : "none", transition:"transform 0.25s ease" }}>
                        <path d="M4 8h8M8 4l4 4-4 4" stroke="#a3a3a1" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  {active===i && (
                    <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:14, color:"#737371", lineHeight:1.7, marginLeft:44 }}>{c.desc}</p>
                  )}
                </div>
              </Reveal>
            ))}

            {/* Founder callout */}
            <Reveal delay={300}>
              <div style={{ marginTop:40, display:"flex", alignItems:"center", gap:16, padding:"20px 24px", background:"#fafaf8", borderRadius:14, border:"1px solid #f0f0ee" }}>
                <img src="https://framerusercontent.com/images/jnIpVvHAXWiAGa8gLEmWtRuDwQ.png" alt="Alexander Vacca"
                  style={{ width:52,height:52,borderRadius:"50%",objectFit:"cover",filter:"grayscale(40%)",flexShrink:0 }} />
                <div>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:4 }}>Founder & Lead Engineer</p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:13, color:"#0a0a0a" }}>Alexander Vacca</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: image */}
          <Reveal delay={150} animation="scaleIn">
            <div className="cap-image-wrap">
              {CAPABILITIES.map((c,i)=>(
                <img key={c.num} src={c.img} alt={c.title}
                  style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", transition:"opacity 0.5s ease, transform 0.5s ease", opacity: active===i ? 1:0, transform: active===i ? "scale(1)":"scale(1.02)" }}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`@media(max-width:900px){.container > div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ─── VISION ─── */
function VisionSection() {
  const MARQUEE_TEXT = "ENGINEERING SYSTEMS THAT SCALE WITH YOUR AMBITION. WE LEVERAGE INDUSTRY-LEADING MODELS TO DEPLOY CUSTOM NEURAL SOLUTIONS TAILORED TO YOUR STACK. ";

  return (
    <section className="section" style={{ background:"#fafaf8", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
          <Reveal>
            <p className="text-label" style={{ marginBottom:16 }}>OUR VISION</p>
            <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontSize:clamp(22,32), fontWeight:700, color:"#0a0a0a", lineHeight:1.35, marginBottom:20 }}>
              We believe that AI should not just automate tasks, but amplify the creative and strategic potential of every human.
            </p>
            <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:15, color:"#737371", lineHeight:1.7, marginBottom:20 }}>
              By merging technical rigor with intuitive design, we build systems that don't just solve problems—they create entirely new opportunities for growth.
            </p>
          </Reveal>

          {/* Right: 2×2 tech icon grid */}
          <Reveal delay={150} animation="scaleIn">
            <div style={{ position:"relative" }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, borderRadius:20, overflow:"visible" }}>
                {[
                  { src:"https://framerusercontent.com/images/SMyO8DDP1JPIhoq2Ak1dNFDpGIo.png", label:"Vector Search" },
                  { src:"https://framerusercontent.com/images/ss2Osfd5P1AGF1NpgQhGgyGabA.png",  label:"Data Lakes"    },
                  { src:"https://framerusercontent.com/images/fQ71Xa5nLv0lmW62RjPI68rMDcU.png", label:"Token Flows"   },
                  { src:"https://framerusercontent.com/images/Yhx5rRmY8EDv8iMIG0L554Xx3k.png",  label:"Global LLM"   },
                ].map((item,i)=>(
                  <div key={item.label} style={{ borderRadius:14, overflow:"hidden", aspectRatio:"1", border:"1px solid #e8e8e6", position:"relative" }}>
                    <img src={item.src} alt={item.label} style={{ width:"100%",height:"100%",objectFit:"cover" }} />
                    <div style={{ position:"absolute",bottom:8,left:8,background:"rgba(255,255,255,0.9)",backdropFilter:"blur(8px)",borderRadius:8,padding:"4px 10px" }}>
                      <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"#525250",fontWeight:500 }}>{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Language badge */}
              <div style={{ position:"absolute", bottom:-18, right:-18, background:"#0a0a0a", color:"#fff", borderRadius:14, padding:"14px 18px", boxShadow:"0 8px 32px rgba(0,0,0,0.2)" }}>
                <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"rgba(255,255,255,0.45)",letterSpacing:"0.12em",marginBottom:6 }}>GLOBAL LLM</p>
                <p style={{ fontFamily:"'Google Sans Display',sans-serif",fontSize:20,fontWeight:700 }}>95+ Languages</p>
                <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:10,color:"rgba(255,255,255,0.4)",marginTop:4,letterSpacing:"0.04em" }}>
                  {LANGS.slice(0,8).join(" · ")}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Horizontal scrolling text */}
      <div style={{ overflow:"hidden", borderTop:"1px solid #f0f0ee", borderBottom:"1px solid #f0f0ee", padding:"20px 0", marginTop:80 }}>
        <div className="marquee-track" style={{ animation:"marquee 25s linear infinite" }}>
          {[...Array(8)].map((_,i)=>(
            <span key={i} style={{ fontFamily:"'Google Sans Display',sans-serif",fontWeight:700,fontSize:"clamp(28px,5vw,56px)",color:"#f0f0ee",whiteSpace:"nowrap",paddingRight:60,letterSpacing:"-0.02em" }}>
              {MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TESTIMONIALS ─── */
function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () => setActive(a=>(a-1+TESTIMONIALS.length)%TESTIMONIALS.length);
  const next = () => setActive(a=>(a+1)%TESTIMONIALS.length);

  return (
    <section className="section" id="experiences" style={{ background:"#fff", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <p className="text-label" style={{ marginBottom:12 }}>Experiences</p>
          <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:15,color:"#737371",marginBottom:48,maxWidth:440 }}>
            Empowering global enterprises through bespoke neural architectures and autonomous agentic workflows.
          </p>
        </Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16, marginBottom:32 }} className="testimonials-grid">
          {TESTIMONIALS.map((t,i)=>(
            <Reveal key={t.name} delay={i*70}>
              <div
                className={`testimonial-card ${active===i?"active":""}`}
                onClick={()=>setActive(i)}
                style={{ cursor:"pointer" }}
              >
                <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:15,lineHeight:1.65,marginBottom:24,color: active===i ? "rgba(255,255,255,0.85)":"#525250" }}>
                  "{t.quote}"
                </p>
                <div style={{ display:"flex",alignItems:"center",gap:12 }}>
                  <img src={t.img} alt={t.name} style={{ width:40,height:40,borderRadius:"50%",objectFit:"cover" }} />
                  <div>
                    <p style={{ fontFamily:"'Google Sans',sans-serif",fontWeight:700,fontSize:13,color: active===i ? "#fff":"#0a0a0a" }}>{t.name}</p>
                    <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:10,color: active===i ? "rgba(255,255,255,0.45)":"#a3a3a1",marginTop:2,letterSpacing:"0.04em" }}>{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Nav arrows */}
        <div style={{ display:"flex",gap:10 }}>
          {[{fn:prev,d:"M8 4l-4 4 4 4"},{fn:next,d:"M4 4l4 4-4 4"}].map((btn,i)=>(
            <button key={i} onClick={btn.fn} style={{ width:40,height:40,borderRadius:"50%",border:"1px solid #e8e8e6",background:"#fff",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s ease" }}
              onMouseOver={e=>{e.currentTarget.style.background="#0a0a0a";(e.currentTarget.querySelector("path") as SVGPathElement).style.stroke="#fff";}}
              onMouseOut={e=>{e.currentTarget.style.background="#fff";(e.currentTarget.querySelector("path") as SVGPathElement).style.stroke="#0a0a0a";}}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d={btn.d} stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── VIDEO / FEATURE BANNER ─── */
function FeatureBanner() {
  return (
    <section className="section" style={{ background:"#fafaf8", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center" }}>
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>
              Exploring the intersection of human creativity and machine logic to redefine what's possible in the digital age.
            </p>
            <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:11,color:"#a3a3a1",marginBottom:16 }}>2mins watch</p>
            <h2 className="section-title">Intelligence by Design.</h2>
            <Link href="/about" className="btn btn-outline" style={{ marginTop:32, display:"inline-flex" }}>
              Our Story →
            </Link>
          </Reveal>
          <Reveal delay={150} animation="scaleIn">
            <div style={{ position:"relative", borderRadius:20, overflow:"hidden", aspectRatio:"3/4", cursor:"pointer" }} className="insight-card">
              <img src="https://framerusercontent.com/images/Y43VBCJU98vH9ESfLTOmhYvVKjY.jpg" alt="Intelligence by Design" style={{ width:"100%",height:"100%",objectFit:"cover" }} />
              <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(0,0,0,0.3),transparent 50%)",display:"flex",alignItems:"center",justifyContent:"center" }}>
                <div style={{ width:56,height:56,borderRadius:"50%",background:"rgba(255,255,255,0.92)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 8px 24px rgba(0,0,0,0.15)" }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M5 3l12 6L5 15V3z" fill="#0a0a0a"/></svg>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── PROCESS ─── */
function ProcessSection() {
  const [open, setOpen] = useState<number|null>(0);

  return (
    <section className="section" id="process" style={{ background:"#fff", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <p className="text-label" style={{ marginBottom:12 }}>OUR PROCESS</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="section-title" style={{ maxWidth:560, marginBottom:64 }}>
            From raw data to refined intelligence. Our iterative deployment cycle.
          </h2>
        </Reveal>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:40, alignItems:"start" }}>
          {/* Accordion */}
          <div style={{ border:"1px solid #f0f0ee", borderRadius:16, overflow:"hidden" }}>
            {PROCESS.map((step,i)=>(
              <div key={step.num} className="process-step" onClick={()=>setOpen(open===i?null:i)}
                style={{ padding:"22px 28px", background: open===i ? "#fafaf8":"#fff" }}>
                <div style={{ display:"flex",alignItems:"center",gap:16 }}>
                  <span style={{ fontFamily:"'Roboto Mono',monospace",fontSize:10,color:"#a3a3a1",minWidth:40 }}>{step.num}</span>
                  <div style={{ flex:1 }}>
                    <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"#a3a3a1",letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:4 }}>{step.tag}</p>
                    <h3 style={{ fontFamily:"'Google Sans',sans-serif",fontWeight:700,fontSize:14,color:"#0a0a0a" }}>{step.title}</h3>
                  </div>
                  <span style={{ fontFamily:"'Google Sans',sans-serif",fontSize:20,color:"#a3a3a1",transition:"transform 0.25s",transform: open===i?"rotate(45deg)":"none" }}>+</span>
                </div>
                <div className={`faq-answer ${open===i?"open":""}`}>
                  <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:13,color:"#737371",lineHeight:1.7,marginTop:12,marginLeft:56 }}>{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA card */}
          <Reveal delay={200}>
            <div style={{ background:"#0a0a0a",color:"#fff",borderRadius:20,padding:"40px 36px",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",minHeight:360 }}>
              <div>
                <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:10,color:"rgba(255,255,255,0.35)",letterSpacing:"0.12em",lineHeight:1.8,marginBottom:32 }}>
                  WE DON'T JUST SHIP CODE; WE SHIP COMPETITIVE ADVANTAGES. EVERY STEP IS DESIGNED TO ENSURE YOUR AI INFRASTRUCTURE IS FUTURE-PROOF AND SCALABLE.
                </p>
                {/* Process image */}
                <div style={{ borderRadius:12,overflow:"hidden",aspectRatio:"16/9",marginBottom:32 }}>
                  <img src="https://framerusercontent.com/images/QRyW2z7jtn8Iu8Ohz7dYmwxFJo.png" alt="Process" style={{ width:"100%",height:"100%",objectFit:"cover",opacity:0.7 }} />
                </div>
              </div>
              <Link href="/contact" className="btn btn-white" style={{ alignSelf:"flex-start", fontSize:14, padding:"12px 28px" }}>
                Build Now →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── TEAM ─── */
function TeamSection() {
  return (
    <section className="section" style={{ background:"#fafaf8", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:64,gap:24,flexWrap:"wrap" }}>
            <div>
              <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:16,color:"#525250",fontWeight:500,marginBottom:8,maxWidth:480 }}>
                We are a collective of engineers, designers, and researchers dedicated to the frontier of AI.
              </p>
              <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:13,color:"#a3a3a1" }}>
                Bridging the gap between academic research and commercial deployment with precision engineering.
              </p>
            </div>
            <Link href="/about" className="btn btn-outline" style={{ flexShrink:0 }}>Our Story →</Link>
          </div>
        </Reveal>

        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16 }}>
          {TEAM.map((m,i)=>(
            <Reveal key={m.name} delay={i*80}>
              <div className="team-card" style={{ aspectRatio:"3/4",cursor:"pointer" }}>
                <img src={m.img} alt={m.name} />
                {/* Default label */}
                <div style={{ position:"absolute",bottom:0,left:0,right:0,padding:"20px 18px",background:"linear-gradient(to top,rgba(0,0,0,0.7),transparent)",pointerEvents:"none" }} className="team-default-label">
                  <p style={{ fontFamily:"'Google Sans',sans-serif",fontWeight:700,fontSize:13,color:"#fff" }}>{m.name}</p>
                  <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"rgba(255,255,255,0.6)",marginTop:2,letterSpacing:"0.06em" }}>{m.role}</p>
                </div>
                {/* Hover overlay */}
                <div className="team-card-overlay">
                  <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:12,color:"rgba(255,255,255,0.8)",lineHeight:1.6,marginBottom:14 }}>"{m.quote}"</p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif",fontWeight:700,fontSize:13,color:"#fff" }}>{m.name}</p>
                  <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"rgba(255,255,255,0.5)",marginTop:2,letterSpacing:"0.06em" }}>{m.role}</p>
                  <div style={{ display:"flex",gap:12,marginTop:12 }}>
                    {["X","GitHub"].map(s=>(
                      <span key={s} style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"rgba(255,255,255,0.4)",cursor:"pointer" }}>{s} ↗</span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        @media(max-width:900px){div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}
        @media(max-width:500px){div[style*="repeat(4,1fr)"]{grid-template-columns:1fr 1fr!important;}}
        .team-card:hover .team-default-label{opacity:0;}
        .team-default-label{transition:opacity 0.3s ease;}
      `}</style>
    </section>
  );
}

/* ─── PRICING ─── */
function PricingSection() {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="section" id="pricing" style={{ background:"#fff", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <p className="text-label" style={{ marginBottom:12 }}>Pricing</p>
          <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:15,color:"#737371",marginBottom:32,maxWidth:420 }}>
            Flexible intelligence tiers designed to scale alongside your business. No hidden costs, just high-performance results.
          </p>
        </Reveal>

        {/* Toggle */}
        <Reveal delay={100}>
          <div style={{ display:"flex",alignItems:"center",gap:14,marginBottom:48 }}>
            {["Monthly","Annually"].map((opt,i)=>{
              const isActive = i===0 ? !annual : annual;
              return (
                <button key={opt} onClick={()=>setAnnual(i===1)}
                  style={{ background:"none",border:"none",cursor:"pointer",fontFamily:"'Google Sans',sans-serif",fontWeight:isActive?700:400,fontSize:14,color:isActive?"#0a0a0a":"#a3a3a1",padding:"4px 0",transition:"all 0.2s ease" }}>
                  {opt}
                  {i===1 && <span style={{ marginLeft:6,fontSize:11,color:"#22c55e",fontWeight:400 }}>(Save 20%)</span>}
                </button>
              );
            })}
            <div
              onClick={()=>setAnnual(!annual)}
              style={{ width:42,height:24,borderRadius:12,background: annual?"#0a0a0a":"#e8e8e6",position:"relative",cursor:"pointer",transition:"background 0.25s ease" }}>
              <div style={{ width:16,height:16,borderRadius:"50%",background:"#fff",position:"absolute",top:4,left: annual ? 22:4,transition:"left 0.25s ease",boxShadow:"0 1px 4px rgba(0,0,0,0.2)" }} />
            </div>
          </div>
        </Reveal>

        <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16 }}>
          {PRICING.map((plan,i)=>(
            <Reveal key={plan.tier} delay={i*60}>
              <div className={`pricing-card ${plan.featured?"featured":""}`}>
                <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:10,fontWeight:500,letterSpacing:"0.12em",textTransform:"uppercase",marginBottom:20,color: plan.featured?"rgba(255,255,255,0.4)":"#a3a3a1" }}>
                  {plan.tier}
                </p>
                <p style={{ fontFamily:"'Google Sans Display',sans-serif",fontSize:40,fontWeight:700,lineHeight:1,marginBottom:4,color: plan.featured?"#fff":"#0a0a0a" }}>
                  ${annual ? plan.annual.toLocaleString() : plan.monthly.toLocaleString()}
                </p>
                <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:11,color: plan.featured?"rgba(255,255,255,0.35)":"#a3a3a1",marginBottom:20 }}>
                  /mo · USD Billed {annual?"Annually":"Monthly"}
                </p>
                <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:13,color: plan.featured?"rgba(255,255,255,0.6)":"#737371",marginBottom:28,lineHeight:1.5 }}>
                  {plan.tag}
                </p>
                <ul style={{ listStyle:"none",marginBottom:32,display:"flex",flexDirection:"column",gap:10 }}>
                  {plan.features.map(f=>(
                    <li key={f} style={{ display:"flex",alignItems:"center",gap:10,fontFamily:"'Google Sans',sans-serif",fontSize:13,color: plan.featured?"rgba(255,255,255,0.75)":"#525250" }}>
                      <div style={{ width:18,height:18,borderRadius:"50%",background: plan.featured?"rgba(255,255,255,0.12)":"#f0f0ee",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke={plan.featured?"#fff":"#525250"} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="https://contra.com/sirdelani/work?r=sirdelani" target="_blank" rel="noopener noreferrer"
                  className={`btn ${plan.featured?"btn-white":"btn-outline"}`}
                  style={{ width:"100%",justifyContent:"center",fontSize:13 }}>
                  Get started →
                </a>
                {/* Background texture image */}
                <div style={{ marginTop:24,borderRadius:10,overflow:"hidden",opacity: plan.featured?0.15:0.06,height:80,pointerEvents:"none" }}>
                  <img src="https://framerusercontent.com/images/lu9xdgbj7zB5GkewV6UCW9Y68.jpg" alt="" style={{ width:"100%",height:"100%",objectFit:"cover" }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}@media(max-width:560px){div[style*="repeat(4,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
    </section>
  );
}

/* ─── FAQ ─── */
function FAQSection() {
  const [open, setOpen] = useState<number|null>(0);

  return (
    <section className="section" id="faq" style={{ background:"#fafaf8", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <p className="text-label" style={{ marginBottom:12 }}>COMMON QUERIES</p>
          <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:14,color:"#737371",marginBottom:8 }}>
            Find answers to technical specifications, deployment timelines, and our data security protocols.
          </p>
        </Reveal>
        <Reveal delay={80}>
          <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:56,gap:24,flexWrap:"wrap" }}>
            <h2 className="section-title" style={{ maxWidth:500 }}>Everything you need to know about our AI.</h2>
            <Link href="/contact" className="btn btn-outline" style={{ flexShrink:0 }}>Contact Support →</Link>
          </div>
        </Reveal>

        <div style={{ maxWidth:760 }}>
          {FAQS.map((faq,i)=>(
            <Reveal key={i} delay={i*40}>
              <div style={{ borderBottom:"1px solid #f0f0ee" }}>
                <button
                  onClick={()=>setOpen(open===i?null:i)}
                  style={{ width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"22px 0",background:"none",border:"none",cursor:"pointer",gap:24,textAlign:"left" }}>
                  <span style={{ fontFamily:"'Google Sans',sans-serif",fontWeight:600,fontSize:15,color:"#0a0a0a" }}>{faq.q}</span>
                  <span style={{ fontFamily:"'Google Sans',sans-serif",fontSize:22,color:"#a3a3a1",flexShrink:0,transform: open===i?"rotate(45deg)":"none",transition:"transform 0.25s ease",display:"inline-block" }}>+</span>
                </button>
                <div className={`faq-answer ${open===i?"open":""}`}>
                  <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:14,color:"#737371",lineHeight:1.75,paddingBottom:22 }}>{faq.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── ARTICLES ─── */
function ArticlesSection() {
  return (
    <section className="section" id="insights" style={{ background:"#fff", borderTop:"1px solid #f0f0ee" }}>
      <div className="container">
        <Reveal>
          <div style={{ display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:12,gap:24,flexWrap:"wrap" }}>
            <p className="text-label">Insights</p>
            <Link href="/articles" className="btn btn-outline" style={{ flexShrink:0,fontSize:12,padding:"8px 18px" }}>All articles →</Link>
          </div>
          <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:14,color:"#737371",marginBottom:48,maxWidth:560 }}>
            A curated repository of technical frameworks, model benchmarks, and strategic guides for leaders navigating the integration of custom neural architectures.
          </p>
        </Reveal>

        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20 }}>
          {ARTICLES.map((a,i)=>(
            <Reveal key={a.slug} delay={i*80}>
              <Link href={`/articles/${a.slug}`} style={{ textDecoration:"none",display:"block" }}>
                <div className="card insight-card" style={{ overflow:"hidden",border:"1px solid #f0f0ee" }}>
                  <div style={{ height:200,overflow:"hidden" }}>
                    <img src={a.img} alt={a.title} style={{ width:"100%",height:"100%",objectFit:"cover",display:"block" }} />
                  </div>
                  <div style={{ padding:"20px 22px 24px" }}>
                    <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:9,color:"#a3a3a1",letterSpacing:"0.1em",textTransform:"uppercase",marginBottom:10 }}>{a.cat}</p>
                    <h3 style={{ fontFamily:"'Google Sans',sans-serif",fontWeight:700,fontSize:14,color:"#0a0a0a",lineHeight:1.45,marginBottom:10 }} className="line-clamp-2">{a.title}</h3>
                    <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:12,color:"#737371",lineHeight:1.6,marginBottom:16 }} className="line-clamp-2">{a.excerpt}</p>
                    <p style={{ fontFamily:"'Roboto Mono',monospace",fontSize:10,color:"#a3a3a1" }}>Written by {a.author}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr!important;}}@media(min-width:561px) and (max-width:900px){div[style*="repeat(3,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
    </section>
  );
}

/* ─── BOTTOM CTA ─── */
function CTABanner() {
  return (
    <section className="section-sm" style={{ background:"#0a0a0a" }}>
      <div className="container">
        <Reveal>
          <div style={{ textAlign:"center",padding:"40px 0" }}>
            <p className="text-label" style={{ color:"rgba(255,255,255,0.3)",marginBottom:20 }}>READY TO SCALE?</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif",fontWeight:700,fontSize:"clamp(36px,5vw,64px)",color:"#fff",lineHeight:1.1,letterSpacing:"-0.025em",marginBottom:20 }}>
              Build the future<br /><span style={{ color:"rgba(255,255,255,0.35)",fontStyle:"italic",fontWeight:400 }}>with intelligence.</span>
            </h2>
            <p style={{ fontFamily:"'Google Sans',sans-serif",fontSize:16,color:"rgba(255,255,255,0.45)",marginBottom:36,maxWidth:380,margin:"0 auto 36px" }}>
              Join 8,200+ brands using Spartan AI to deploy cutting-edge neural solutions at enterprise scale.
            </p>
            <div style={{ display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap" }}>
              <Link href="/contact" className="btn btn-white" style={{ fontSize:14,padding:"13px 32px" }}>Start Build →</Link>
              <Link href="/about" style={{ display:"inline-flex",alignItems:"center",justifyContent:"center",gap:8,fontFamily:"'Google Sans',sans-serif",fontSize:14,fontWeight:500,color:"rgba(255,255,255,0.55)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:100,padding:"13px 32px",textDecoration:"none",transition:"all 0.2s ease" }}
                onMouseOver={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.3)";e.currentTarget.style.color="rgba(255,255,255,0.9)"}}
                onMouseOut={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.12)";e.currentTarget.style.color="rgba(255,255,255,0.55)"}}>
                Learn More
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Helpers ─── */
function clamp(min: number, max: number) { return `clamp(${min}px, 3vw, ${max}px)`; }

/* ─── PAGE ─── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <StatsSection />
      <Ticker />
      <WorksSection />
      <CapabilitiesSection />
      <VisionSection />
      <Ticker />
      <TestimonialsSection />
      <FeatureBanner />
      <ProcessSection />
      <TeamSection />
      <Ticker />
      <PricingSection />
      <FAQSection />
      <ArticlesSection />
      <CTABanner />
    </>
  );
}
