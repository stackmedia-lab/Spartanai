"use client";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";

const FEATURES = [
  { icon:"⚡", title:"Sub-50ms Inference",       desc:"Real-time processing across global edge nodes with distributed compute clusters optimized for enterprise workloads." },
  { icon:"🔒", title:"On-Premise Secure",         desc:"SOC2-compliant local vector databases. Your proprietary data never leaves your infrastructure perimeter." },
  { icon:"🌐", title:"95+ Languages",             desc:"Global LLM deployment with native semantic understanding across all major world languages and regional dialects." },
  { icon:"🧠", title:"Custom Fine-Tuning",        desc:"Domain-specific models trained on your proprietary data for accuracy that general-purpose models simply cannot match." },
  { icon:"🔄", title:"Agentic Workflows",         desc:"Multi-step autonomous reasoning across complex enterprise orchestration scenarios with human-in-the-loop escalation." },
  { icon:"📊", title:"Unified Data Lake",         desc:"Expansive model context through unified semantic indexing across all your data sources, silos, and legacy endpoints." },
];

const SPECS = [
  { label:"Model Version",        value:"v4.0.2" },
  { label:"Context Window",       value:"512K tokens" },
  { label:"Supported Languages",  value:"95+" },
  { label:"Inference Latency",    value:"<50ms p95" },
  { label:"Uptime SLA",           value:"99.9%" },
  { label:"Deployment Regions",   value:"12 globally" },
  { label:"Fine-Tune Support",    value:"Yes — all tiers" },
  { label:"On-Premise Option",    value:"Pro & Scale plans" },
  { label:"Vector DB Support",    value:"Qdrant, Weaviate, Pinecone" },
  { label:"Embedding Models",     value:"ada-002, e5-large, bge" },
  { label:"Quantization",         value:"INT4, INT8, FP16" },
  { label:"Auth / Security",      value:"SOC2, HIPAA-ready" },
];

const LANGS = ["ZH","HI","ES","FR","AR","BN","PT","RU","EN","DE","JA","KO","TR","IT","PL","NL","TH","SV","UK","VI","RO","HU","CS","FI","DA","NO","EL","HE","ID","MS"];

const ARCH_STEPS = [
  { icon:"🗄️", label:"Your Data",       sub:"SQL · Files · APIs · FTP" },
  { icon:"⚙️", label:"ETL Pipeline",    sub:"Normalize · Clean · Index" },
  { icon:"🔮", label:"Vector Store",    sub:"Qdrant · Weaviate · Pinecone" },
  { icon:"🧠", label:"Digital Brain",   sub:"Model v4.0.2", highlight:true },
  { icon:"📱", label:"Your Apps",       sub:"REST · SDK · Webhook" },
];

const USECASES = [
  { title:"Clinical Decision Support",   industry:"Healthcare",          desc:"Real-time patient risk stratification and clinical knowledge retrieval at point of care.", metric:"<100ms latency" },
  { title:"Supply Chain Intelligence",   industry:"Retail & Logistics",  desc:"Autonomous demand forecasting and inventory rebalancing across thousands of locations.", metric:"4.2M decisions/day" },
  { title:"Security Anomaly Detection",  industry:"Cybersecurity",       desc:"Continuous behavioral analysis detecting threats across enterprise access patterns.", metric:"94% noise reduction" },
  { title:"Knowledge Base Automation",   industry:"Enterprise SaaS",     desc:"Unified RAG layer over fragmented data silos enabling instant organizational knowledge access.", metric:"45s vs 4hr query time" },
];

export default function DigitalBrainPage() {
  return (
    <div style={{ paddingTop: 80 }}>

      {/* ── HERO ── */}
      <section style={{ background:"#0a0a0a", minHeight:"85vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden", padding:"100px 0" }}>
        {/* Dot pattern */}
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize:"36px 36px", pointerEvents:"none" }} />
        {/* Green orb */}
        <div style={{ position:"absolute", top:-200, right:-100, width:600, height:600, borderRadius:"50%", background:"radial-gradient(circle,rgba(200,240,79,0.1),transparent 65%)", pointerEvents:"none" }} />
        {/* Blue orb */}
        <div style={{ position:"absolute", bottom:-200, left:-100, width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(79,130,240,0.06),transparent 65%)", pointerEvents:"none" }} />

        <div className="container" style={{ position:"relative", zIndex:2 }}>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:72, alignItems:"center" }}>
            {/* Left */}
            <div>
              <Reveal animation="fadeUp">
                <div style={{ display:"inline-flex", alignItems:"center", gap:10, background:"rgba(200,240,79,0.1)", border:"1px solid rgba(200,240,79,0.2)", borderRadius:100, padding:"7px 16px", marginBottom:28 }}>
                  <div style={{ width:7, height:7, borderRadius:"50%", background:"#c8f04f", boxShadow:"0 0 0 3px rgba(200,240,79,0.2)" }} />
                  <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:11, color:"rgba(200,240,79,0.9)", letterSpacing:"0.08em", fontWeight:500 }}>
                    Digital Brain // Model v4.0.2
                  </span>
                </div>
              </Reveal>
              <Reveal delay={80} animation="fadeUp">
                <h1 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(36px,5.5vw,68px)", color:"#fff", lineHeight:1.06, letterSpacing:"-0.025em", marginBottom:20 }}>
                  The neural core of{" "}
                  <span style={{ color:"rgba(255,255,255,0.35)", fontStyle:"italic", fontWeight:400 }}>every</span>{" "}
                  deployment.
                </h1>
              </Reveal>
              <Reveal delay={160} animation="fadeUp">
                <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:18, color:"rgba(255,255,255,0.5)", lineHeight:1.7, marginBottom:36, maxWidth:440 }}>
                  Digital Brain is Spartan AI's proprietary neural engine — purpose-built for enterprise inference at global scale with uncompromising data sovereignty.
                </p>
              </Reveal>
              <Reveal delay={240} animation="fadeUp">
                <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:56 }}>
                  <Link href="/contact" className="btn" style={{ background:"#c8f04f", color:"#0a0a0a", fontWeight:700, fontSize:14, padding:"12px 28px", border:"none" }}>
                    Request Access →
                  </Link>
                  <a href="#specs" className="btn" style={{ background:"transparent", color:"rgba(255,255,255,0.6)", border:"1px solid rgba(255,255,255,0.15)", fontSize:14, padding:"12px 28px" }}
                    onMouseOver={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.35)";e.currentTarget.style.color="rgba(255,255,255,0.9)"}}
                    onMouseOut={e=>{e.currentTarget.style.borderColor="rgba(255,255,255,0.15)";e.currentTarget.style.color="rgba(255,255,255,0.6)"}}>
                    View Specs
                  </a>
                </div>
              </Reveal>

              {/* Mini stat strip */}
              <Reveal delay={320} animation="fadeUp">
                <div style={{ display:"flex", gap:36, flexWrap:"wrap" }}>
                  {[
                    { val:"4.2B+", label:"Tokens/day" },
                    { val:"<50ms", label:"Inference" },
                    { val:"99.9%", label:"Uptime" },
                  ].map(s => (
                    <div key={s.label}>
                      <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:24, color:"#fff", lineHeight:1 }}>{s.val}</p>
                      <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:11, color:"rgba(255,255,255,0.35)", marginTop:4 }}>{s.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Right — visual card */}
            <Reveal delay={120} animation="scaleIn">
              <div style={{ position:"relative" }}>
                <div style={{ borderRadius:20, overflow:"hidden", border:"1px solid rgba(255,255,255,0.1)", boxShadow:"0 40px 100px rgba(0,0,0,0.4)" }}>
                  <img
                    src="https://framerusercontent.com/images/PXNhr4LbXoJRWLAHfzNTYjvdR5Y.png"
                    alt="Digital Brain Neural Visualization"
                    style={{ width:"100%", display:"block" }}
                  />
                  {/* Footer bar */}
                  <div style={{ background:"rgba(10,10,10,0.95)", borderTop:"1px solid rgba(255,255,255,0.08)", padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                      <div style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 0 3px rgba(34,197,94,0.2)" }} />
                      <div>
                        <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"rgba(255,255,255,0.35)", letterSpacing:"0.12em", textTransform:"uppercase" }}>LIVE</p>
                        <p style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:12, color:"#fff", marginTop:1 }}>Processing 4.2B+ tokens/day</p>
                      </div>
                    </div>
                    <div style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"rgba(200,240,79,0.8)" }}>v4.0.2</div>
                  </div>
                </div>
                {/* Floaters */}
                <div style={{ position:"absolute", top:20, right:-24, background:"rgba(255,255,255,0.95)", color:"#0a0a0a", borderRadius:12, padding:"12px 16px", boxShadow:"0 8px 24px rgba(0,0,0,0.15)" }}>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:4 }}>Latency</p>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:22, lineHeight:1 }}>
                    &lt;50<span style={{ fontSize:12, fontWeight:400, color:"#a3a3a1" }}>ms</span>
                  </p>
                </div>
                <div style={{ position:"absolute", bottom:72, left:-24, background:"#0a0a0a", border:"1px solid rgba(200,240,79,0.3)", color:"#fff", borderRadius:12, padding:"12px 16px" }}>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"rgba(200,240,79,0.6)", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:4 }}>Languages</p>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:22, lineHeight:1, color:"#c8f04f" }}>95+</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:900px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;gap:48px!important;}}`}</style>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background:"#fff", borderBottom:"1px solid #f0f0ee", padding:"56px 0" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:32 }}>
            {[
              { val:4200000000, suf:"", pre:"", label:"Tokens processed daily", display:"4.2B+" },
              { val:99.9, suf:"%", pre:"", label:"Uptime over 24 months" },
              { val:8200, suf:"+", pre:"", label:"Active enterprise clients" },
              { val:95, suf:"+", pre:"", label:"Supported languages" },
            ].map((s,i) => (
              <Reveal key={s.label} delay={i*60}>
                <div style={{ textAlign:"center" }}>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(28px,3vw,42px)", color:"#0a0a0a", lineHeight:1, marginBottom:8 }}>
                    {s.display ? s.display : <CountUp end={s.val} prefix={s.pre} suffix={s.suf} decimals={s.suf==="%"?1:0} />}
                  </p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color:"#a3a3a1" }}>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:700px){div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
      </section>

      {/* ── FEATURES ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>Capabilities</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(28px,3.5vw,46px)", letterSpacing:"-0.02em", color:"#0a0a0a", marginBottom:64, maxWidth:520 }}>
              Built for the demands of real enterprise.
            </h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
            {FEATURES.map((f,i) => (
              <Reveal key={f.title} delay={i*60}>
                <div className="card" style={{ padding:"28px 30px" }}>
                  <div style={{ fontSize:28, marginBottom:20 }}>{f.icon}</div>
                  <h3 style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:16, color:"#0a0a0a", marginBottom:10 }}>{f.title}</h3>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:14, color:"#737371", lineHeight:1.7 }}>{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:900px){div[style*="repeat(3,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}@media(max-width:560px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── LANGUAGE MARQUEE ── */}
      <section style={{ background:"#fff", borderBottom:"1px solid #f0f0ee", padding:"64px 0", overflow:"hidden" }}>
        <div className="container" style={{ marginBottom:32 }}>
          <Reveal>
            <p className="text-label" style={{ marginBottom:8 }}>Global Deployment</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(24px,3vw,36px)", color:"#0a0a0a", letterSpacing:"-0.02em" }}>
              Support for 95+ languages.
            </h2>
          </Reveal>
        </div>
        <div style={{ overflow:"hidden" }}>
          <div style={{ display:"flex", width:"max-content", animation:"marquee 20s linear infinite", gap:12, paddingLeft:32 }}>
            {[...LANGS,...LANGS,...LANGS].map((lang,i) => (
              <div key={i} style={{ width:64, height:64, borderRadius:14, border:"1px solid #f0f0ee", background:"#fafaf8", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Roboto Mono',monospace", fontSize:12, fontWeight:700, color:"#525250", flexShrink:0 }}>
                {lang}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SPECS ── */}
      <section className="section" id="specs" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>Technical Specifications</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(28px,3.5vw,46px)", letterSpacing:"-0.02em", color:"#0a0a0a", marginBottom:56, maxWidth:480 }}>
              Engineered to the highest standard.
            </h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
            {/* Spec table */}
            <Reveal>
              <div style={{ border:"1px solid #f0f0ee", borderRadius:16, overflow:"hidden", background:"#fff" }}>
                {SPECS.map((s,i) => (
                  <div key={s.label} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"16px 22px", borderBottom: i<SPECS.length-1?"1px solid #f0f0ee":"none", transition:"background 0.15s" }}
                    onMouseOver={e=>(e.currentTarget.style.background="#fafaf8")}
                    onMouseOut={e=>(e.currentTarget.style.background="#fff")}>
                    <span style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color:"#737371" }}>{s.label}</span>
                    <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:12, fontWeight:700, color:"#0a0a0a" }}>{s.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* RAG callout */}
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <Reveal delay={100}>
                <div style={{ background:"#0a0a0a", color:"#fff", borderRadius:16, padding:"32px 28px", flex:1 }}>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"rgba(200,240,79,0.6)", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:16 }}>
                    Semantic Vector Search
                  </p>
                  <h3 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:22, marginBottom:12 }}>
                    Hyper-accurate retrieval at any scale.
                  </h3>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:14, color:"rgba(255,255,255,0.5)", lineHeight:1.7, marginBottom:24 }}>
                    Digital Brain's RAG layer combines dense semantic embeddings with sparse BM25 retrieval for best-of-both-worlds accuracy. Token-optimized flows ensure maximum context utilization within model limits.
                  </p>
                  <Link href="/contact" className="btn" style={{ background:"#c8f04f", color:"#0a0a0a", fontSize:13, fontWeight:700, border:"none", alignSelf:"flex-start" }}>
                    Request Demo →
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={160}>
                <div style={{ border:"1px solid #f0f0ee", borderRadius:16, padding:"24px 28px", background:"#fff" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 0 3px rgba(34,197,94,0.15)" }} />
                    <span style={{ fontFamily:"'Google Sans',sans-serif", fontSize:12, fontWeight:600, color:"#22c55e" }}>SOC2 Type II Certified</span>
                  </div>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color:"#737371", lineHeight:1.65 }}>
                    All Digital Brain deployments are covered under Spartan AI's SOC2 Type II certification, with HIPAA-ready configurations available for healthcare clients.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── ARCHITECTURE ── */}
      <section className="section" style={{ background:"#fff", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>Architecture Overview</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(28px,3.5vw,46px)", letterSpacing:"-0.02em", color:"#0a0a0a", marginBottom:56 }}>
              How Digital Brain works.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <div style={{ border:"1px solid #f0f0ee", borderRadius:20, background:"#fafaf8", padding:"40px 48px", overflowX:"auto" }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, minWidth:560 }}>
                {ARCH_STEPS.map((step, i) => (
                  <div key={step.label} style={{ display:"flex", alignItems:"center", gap:20 }}>
                    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center" }}>
                      <div style={{
                        width:64, height:64, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center",
                        fontSize:26, marginBottom:12,
                        background: step.highlight ? "#0a0a0a" : "#fff",
                        border: step.highlight ? "none" : "1px solid #f0f0ee",
                        boxShadow: step.highlight ? "0 8px 24px rgba(0,0,0,0.2)" : "none",
                      }}>
                        {step.icon}
                      </div>
                      <p style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:13, color: step.highlight?"#0a0a0a":"#0a0a0a", marginBottom:4 }}>{step.label}</p>
                      <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.06em" }}>{step.sub}</p>
                    </div>
                    {i < ARCH_STEPS.length-1 && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flexShrink:0, opacity:0.3 }}>
                        <path d="M5 12h14M15 8l4 4-4 4" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── USE CASES ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>Use Cases</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(28px,3.5vw,46px)", letterSpacing:"-0.02em", color:"#0a0a0a", marginBottom:56 }}>
              Real results across industries.
            </h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {USECASES.map((u,i) => (
              <Reveal key={u.title} delay={i*70}>
                <div className="card" style={{ padding:"28px 32px" }}>
                  <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:14 }}>
                    <div>
                      <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:8 }}>{u.industry}</p>
                      <h3 style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:17, color:"#0a0a0a" }}>{u.title}</h3>
                    </div>
                    <div style={{ background:"#f0f0ee", borderRadius:100, padding:"5px 14px", flexShrink:0 }}>
                      <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#525250", fontWeight:700, whiteSpace:"nowrap" }}>{u.metric}</p>
                    </div>
                  </div>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:14, color:"#737371", lineHeight:1.7 }}>{u.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:700px){div[style*="repeat(2,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── CTA ── */}
      <section style={{ background:"#0a0a0a", padding:"100px 0" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <Reveal>
            <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(200,240,79,0.1)", border:"1px solid rgba(200,240,79,0.2)", borderRadius:100, padding:"7px 18px", marginBottom:28 }}>
              <div style={{ width:7, height:7, borderRadius:"50%", background:"#c8f04f" }} />
              <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:11, color:"rgba(200,240,79,0.9)", letterSpacing:"0.08em" }}>Now accepting enterprise pilots</span>
            </div>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(30px,4.5vw,58px)", color:"#fff", lineHeight:1.1, letterSpacing:"-0.025em", marginBottom:16 }}>
              Deploy Digital Brain in your{" "}
              <span style={{ color:"rgba(255,255,255,0.35)", fontStyle:"italic", fontWeight:400 }}>infrastructure.</span>
            </h2>
            <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:17, color:"rgba(255,255,255,0.45)", marginBottom:40, maxWidth:440, margin:"0 auto 40px" }}>
              Request access to Digital Brain for your enterprise. We'll scope a deployment plan within 48 hours.
            </p>
            <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
              <Link href="/contact" className="btn" style={{ background:"#c8f04f", color:"#0a0a0a", fontWeight:700, fontSize:15, padding:"14px 36px", border:"none" }}>
                Request Access →
              </Link>
              <Link href="/#pricing" style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", fontFamily:"'Google Sans',sans-serif", fontSize:15, fontWeight:500, color:"rgba(255,255,255,0.5)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:100, padding:"14px 36px", textDecoration:"none", transition:"all 0.2s" }}
                onMouseOver={e=>{e.currentTarget.style.color="rgba(255,255,255,0.9)";e.currentTarget.style.borderColor="rgba(255,255,255,0.3)"}}
                onMouseOut={e=>{e.currentTarget.style.color="rgba(255,255,255,0.5)";e.currentTarget.style.borderColor="rgba(255,255,255,0.12)"}}>
                View Pricing
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
