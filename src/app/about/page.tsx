"use client";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";

const TEAM = [
  { name:"Sarah Jenkins",  role:"Head of Machine Learning",     img:"https://framerusercontent.com/images/OrsgMbvM0AZiEvhgHFZUJM2g.png",   bio:"Our focus remains on the ethical deployment of large-scale models. We ensure every neural architecture we build is interpretable, secure, and ready for enterprise-grade scrutiny.", x:"@sarahjenkins", gh:"sarahjenkins" },
  { name:"Marcus Cheng",   role:"Principal Design Director",    img:"https://framerusercontent.com/images/BbqpJjnldDFDulJFBarqs7wJpFk.png",  bio:"AI shouldn't feel like a black box. My goal is to design intuitive interfaces that make complex data actionable, ensuring human-machine collaboration is seamless and efficient.", x:"@marcuscheng", gh:"marcuscheng" },
  { name:"Elena Vance",    role:"Lead Cognitive Scientist",     img:"https://framerusercontent.com/images/8k7FcfFSjgocOslFu94p0ih1UY.png",   bio:"We study the cognitive friction between AI output and human decision-making. We create tools that naturally align with how your best employees actually think and work.", x:"@elenavance", gh:"elenavance" },
  { name:"David Rossi",    role:"Infrastructure Architect",     img:"https://framerusercontent.com/images/FnCj7jgTvcpKSt0CUVIqbyiS9o.png",   bio:"Latency is the enemy of adoption. I architect solutions to ensure complex RAG systems deliver sub-second responses, maintaining 99.9% uptime across distributed global compute clusters.", x:"@davidrossi", gh:"davidrossi" },
];

const VALUES = [
  { num:"01", title:"Technical Rigor",       desc:"Every architecture decision is made with long-term scalability, security, and performance in mind. We don't cut corners — ever." },
  { num:"02", title:"Ethical AI",            desc:"We build systems that are interpretable, fair, and secure. AI should empower people, not replace them or compromise their privacy." },
  { num:"03", title:"Client Obsession",      desc:"Your success is our success. We embed ourselves in your team, understand your domain deeply, and ship solutions that actually move the needle." },
  { num:"04", title:"Continuous Learning",   desc:"The AI landscape moves fast. We maintain cutting-edge knowledge and apply it immediately to give our clients a lasting competitive edge." },
];

const AWARDS = [
  { year:"2024", title:"Best AI Infrastructure Platform", org:"TechCrunch Disrupt" },
  { year:"2024", title:"Top 10 Enterprise AI Firms",      org:"Forbes AI 50" },
  { year:"2023", title:"Innovation Award",                org:"MIT Tech Review" },
  { year:"2023", title:"Best Developer Experience",       org:"Product Hunt Golden Kitty" },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 80 }}>

      {/* ── HERO ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
            <div>
              <Reveal>
                <p className="text-label" style={{ marginBottom:16 }}>About Spartan AI</p>
                <h1 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(40px,5.5vw,72px)", letterSpacing:"-0.025em", lineHeight:1.06, color:"#0a0a0a", marginBottom:24 }}>
                  We engineer AI that{" "}
                  <span style={{ color:"#a3a3a1", fontStyle:"italic", fontWeight:400 }}>actually</span>{" "}
                  works.
                </h1>
                <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:18, color:"#737371", lineHeight:1.7, marginBottom:36, maxWidth:440 }}>
                  Spartan AI is a collective of engineers, designers, and researchers dedicated to deploying bespoke AI solutions that deliver real, measurable business outcomes.
                </p>
                <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                  <Link href="/contact" className="btn btn-black" style={{ fontSize:14, padding:"12px 28px" }}>Start a Project →</Link>
                  <Link href="/project" className="btn btn-outline" style={{ fontSize:14, padding:"12px 28px" }}>View Works</Link>
                </div>
              </Reveal>
            </div>
            <Reveal delay={150} animation="scaleIn">
              <div style={{ position:"relative" }}>
                <div style={{ borderRadius:20, overflow:"hidden", aspectRatio:"4/3", border:"1px solid #f0f0ee" }}>
                  <img
                    src="https://framerusercontent.com/images/Y43VBCJU98vH9ESfLTOmhYvVKjY.jpg"
                    alt="Spartan AI team at work"
                    style={{ width:"100%", height:"100%", objectFit:"cover", filter:"grayscale(20%)" }}
                  />
                </div>
                {/* Floating badge */}
                <div style={{ position:"absolute", bottom:-20, left:-20, background:"#0a0a0a", color:"#fff", borderRadius:14, padding:"16px 20px", boxShadow:"0 12px 40px rgba(0,0,0,0.2)" }}>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"rgba(255,255,255,0.4)", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:6 }}>Founded</p>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontSize:28, fontWeight:700 }}>2022</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:900px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ background:"#0a0a0a", padding:"56px 0" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:32 }}>
            {[
              { val:2022,  suf:"",    pre:"",  label:"Year founded" },
              { val:8200,  suf:"+",   pre:"",  label:"Enterprise clients" },
              { val:400,   suf:"M+",  pre:"$", label:"Client revenue generated" },
              { val:15400, suf:"+",   pre:"",  label:"Active AI agents" },
            ].map((s,i) => (
              <Reveal key={s.label} delay={i*70}>
                <div style={{ textAlign:"center" }}>
                  <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(28px,3.5vw,44px)", color:"#fff", lineHeight:1 }}>
                    <CountUp end={s.val} prefix={s.pre} suffix={s.suf} />
                  </p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color:"rgba(255,255,255,0.4)", marginTop:8 }}>{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:700px){div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important;}}`}</style>
      </section>

      {/* ── FOUNDER VISION ── */}
      <section className="section" style={{ background:"#fff", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"center" }}>
            <Reveal animation="scaleIn">
              <div style={{ position:"relative" }}>
                <div style={{ borderRadius:20, overflow:"hidden", aspectRatio:"3/4" }}>
                  <img
                    src="https://framerusercontent.com/images/jnIpVvHAXWiAGa8gLEmWtRuDwQ.png"
                    alt="Alexander Vacca"
                    style={{ width:"100%", height:"100%", objectFit:"cover", filter:"grayscale(30%)" }}
                  />
                </div>
                <div style={{ position:"absolute", bottom:20, left:20, right:20, background:"rgba(255,255,255,0.92)", backdropFilter:"blur(12px)", borderRadius:14, padding:"16px 20px", border:"1px solid rgba(255,255,255,0.7)" }}>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:4 }}>Founder & Lead Engineer</p>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:15, color:"#0a0a0a" }}>Alexander Vacca</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <p className="text-label" style={{ marginBottom:20 }}>OUR VISION</p>
              <p style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(22px,2.8vw,32px)", color:"#0a0a0a", lineHeight:1.35, marginBottom:20 }}>
                We believe that AI should not just automate tasks, but amplify the creative and strategic potential of every human.
              </p>
              <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:15, color:"#737371", lineHeight:1.75, marginBottom:16 }}>
                By merging technical rigor with intuitive design, we build systems that don't just solve problems—they create entirely new opportunities for growth.
              </p>
              <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:15, color:"#737371", lineHeight:1.75, marginBottom:32 }}>
                Founded in 2022, Spartan AI has grown from a two-person research lab into a full-service AI engineering firm trusted by some of the world's most forward-thinking enterprises across healthcare, logistics, finance, and cybersecurity.
              </p>
              <Link href="/contact" className="btn btn-black" style={{ fontSize:14, padding:"12px 28px" }}>
                Work With Us →
              </Link>
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:900px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── VALUES ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>Our Values</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(32px,4vw,52px)", letterSpacing:"-0.02em", lineHeight:1.1, color:"#0a0a0a", marginBottom:56 }}>
              What we stand for, every single day.
            </h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:16 }}>
            {VALUES.map((v,i) => (
              <Reveal key={v.num} delay={i*70}>
                <div className="card" style={{ padding:"32px 36px" }}>
                  <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#d4d4d2", fontWeight:500, marginBottom:16 }}>{v.num}</p>
                  <h3 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:22, color:"#0a0a0a", marginBottom:12 }}>{v.title}</h3>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:14, color:"#737371", lineHeight:1.75 }}>{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:640px){div[style*="repeat(2,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── TEAM ── */}
      <section className="section" style={{ background:"#fff", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>The Team</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(32px,4vw,52px)", letterSpacing:"-0.02em", lineHeight:1.1, color:"#0a0a0a", marginBottom:56 }}>
              Built by obsessives. Delivered by experts.
            </h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }}>
            {TEAM.map((m,i) => (
              <Reveal key={m.name} delay={i*80}>
                <div className="card" style={{ display:"flex", gap:20, padding:"24px", overflow:"hidden" }}>
                  <div style={{ width:80, height:80, borderRadius:14, overflow:"hidden", flexShrink:0 }}>
                    <img src={m.img} alt={m.name} style={{ width:"100%", height:"100%", objectFit:"cover", filter:"grayscale(30%)", transition:"filter 0.4s ease" }}
                      onMouseOver={e=>(e.currentTarget.style.filter="grayscale(0%)")}
                      onMouseOut={e=>(e.currentTarget.style.filter="grayscale(30%)")}
                    />
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:15, color:"#0a0a0a", marginBottom:2 }}>{m.name}</p>
                    <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#a3a3a1", marginBottom:12, letterSpacing:"0.04em" }}>{m.role}</p>
                    <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color:"#737371", lineHeight:1.65 }} className="line-clamp-3">"{m.bio}"</p>
                    <div style={{ display:"flex", gap:14, marginTop:14 }}>
                      {[{ label:"X", href:`https://x.com/${m.x}` },{ label:"GitHub", href:`https://github.com/${m.gh}` }].map(s => (
                        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                          style={{ fontFamily:"'Roboto Mono',monospace", fontSize:10, color:"#a3a3a1", textDecoration:"none", transition:"color 0.2s" }}
                          onMouseOver={e=>(e.currentTarget.style.color="#0a0a0a")}
                          onMouseOut={e=>(e.currentTarget.style.color="#a3a3a1")}>
                          {s.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:640px){div[style*="repeat(2,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── AWARDS ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <p className="text-label" style={{ marginBottom:12 }}>Recognition</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(28px,3.5vw,44px)", letterSpacing:"-0.02em", color:"#0a0a0a", marginBottom:48 }}>
              Industry recognition.
            </h2>
          </Reveal>
          <div>
            {AWARDS.map((a,i) => (
              <Reveal key={a.title} delay={i*60}>
                <div style={{ display:"flex", alignItems:"center", gap:32, padding:"24px 0", borderBottom:"1px solid #f0f0ee", flexWrap:"wrap" }}>
                  <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:11, color:"#a3a3a1", minWidth:36 }}>{a.year}</span>
                  <h3 style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:600, fontSize:16, color:"#0a0a0a", flex:1 }}>{a.title}</h3>
                  <span style={{ fontFamily:"'Roboto Mono',monospace", fontSize:11, color:"#a3a3a1" }}>{a.org}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section" style={{ background:"#0a0a0a" }}>
        <div className="container" style={{ textAlign:"center" }}>
          <Reveal>
            <p className="text-label" style={{ color:"rgba(255,255,255,0.3)", marginBottom:20 }}>Join Us</p>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(32px,4.5vw,56px)", color:"#fff", lineHeight:1.1, letterSpacing:"-0.025em", marginBottom:16 }}>
              Ready to build something{" "}
              <span style={{ color:"rgba(255,255,255,0.35)", fontStyle:"italic", fontWeight:400 }}>extraordinary?</span>
            </h2>
            <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:16, color:"rgba(255,255,255,0.45)", marginBottom:36 }}>
              Let's talk about how we can help you deploy AI that actually drives growth.
            </p>
            <Link href="/contact" className="btn btn-white" style={{ fontSize:14, padding:"13px 36px" }}>
              Start a Conversation →
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
