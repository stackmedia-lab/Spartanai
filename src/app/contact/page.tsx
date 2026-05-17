"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [form, setForm] = useState({ name:"", email:"", company:"", budget:"", service:"", message:"" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  const field = (style?: React.CSSProperties): React.CSSProperties => ({
    width:"100%", background:"#fafaf8", border:"1px solid #f0f0ee",
    borderRadius:12, padding:"13px 16px", fontSize:14, color:"#0a0a0a",
    fontFamily:"'Google Sans',sans-serif", outline:"none", transition:"border-color 0.2s ease",
    ...style,
  });

  return (
    <div style={{ paddingTop:80 }}>

      {/* ── HERO ── */}
      <section className="section" style={{ background:"#fafaf8", borderBottom:"1px solid #f0f0ee" }}>
        <div className="container">
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"flex-start" }}>

            {/* Left info */}
            <div>
              <Reveal>
                <p className="text-label" style={{ marginBottom:16 }}>Contact Us</p>
                <h1 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(36px,5vw,64px)", letterSpacing:"-0.025em", lineHeight:1.06, color:"#0a0a0a", marginBottom:20 }}>
                  Let's build something{" "}
                  <span style={{ color:"#a3a3a1", fontStyle:"italic", fontWeight:400 }}>remarkable.</span>
                </h1>
                <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:17, color:"#737371", lineHeight:1.7, marginBottom:48 }}>
                  Tell us about your project. We'll respond within 24 hours with a strategic roadmap tailored to your stack.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <div style={{ display:"flex", flexDirection:"column", gap:24, marginBottom:48 }}>
                  {[
                    { icon:"✉", label:"Email", val:"hello@spartanai.com", href:"mailto:hello@spartanai.com" },
                    { icon:"📅", label:"Book a Call", val:"calendly.com/spartanai", href:"https://calendly.com" },
                    { icon:"💼", label:"Hire on Contra", val:"contra.com/spartanai", href:"https://contra.com/sirdelani" },
                  ].map(item => (
                    <div key={item.label} style={{ display:"flex", alignItems:"center", gap:16 }}>
                      <div style={{ width:44, height:44, borderRadius:12, background:"#f0f0ee", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>
                        {item.icon}
                      </div>
                      <div>
                        <p style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:3 }}>{item.label}</p>
                        <a href={item.href} target="_blank" rel="noopener noreferrer"
                          style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:600, fontSize:14, color:"#0a0a0a", textDecoration:"none", borderBottom:"1px solid transparent", transition:"border-color 0.2s ease" }}
                          onMouseOver={e=>(e.currentTarget.style.borderBottomColor="#0a0a0a")}
                          onMouseOut={e=>(e.currentTarget.style.borderBottomColor="transparent")}>
                          {item.val}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div style={{ border:"1px solid #f0f0ee", borderRadius:16, padding:"24px 28px", background:"#fff" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
                    <div style={{ width:8, height:8, borderRadius:"50%", background:"#22c55e", boxShadow:"0 0 0 3px rgba(34,197,94,0.15)" }} />
                    <span style={{ fontFamily:"'Google Sans',sans-serif", fontSize:12, fontWeight:600, color:"#22c55e" }}>Currently accepting new clients</span>
                  </div>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color:"#737371", lineHeight:1.65 }}>
                    We review all inquiries within 24 hours. For urgent enterprise needs, book a call directly for same-day consultation.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right form */}
            <Reveal delay={100} animation="scaleIn">
              {sent ? (
                <div style={{ border:"1px solid #f0f0ee", borderRadius:20, padding:"64px 48px", textAlign:"center", background:"#fff", minHeight:500, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                  <div style={{ width:64, height:64, borderRadius:"50%", background:"#0a0a0a", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:24 }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:26, color:"#0a0a0a", marginBottom:12 }}>Message Sent</h3>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:15, color:"#737371", maxWidth:300, lineHeight:1.65 }}>
                    Thank you for reaching out. We'll be in touch within 24 hours with next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ border:"1px solid #f0f0ee", borderRadius:20, padding:"40px 36px", background:"#fff" }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                    <div>
                      <label style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", display:"block", marginBottom:8 }}>Name *</label>
                      <input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Alex Chen" style={field()}
                        onFocus={e=>(e.target.style.borderColor="#0a0a0a")}
                        onBlur={e=>(e.target.style.borderColor="#f0f0ee")} />
                    </div>
                    <div>
                      <label style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", display:"block", marginBottom:8 }}>Email *</label>
                      <input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="alex@company.com" style={field()}
                        onFocus={e=>(e.target.style.borderColor="#0a0a0a")}
                        onBlur={e=>(e.target.style.borderColor="#f0f0ee")} />
                    </div>
                  </div>
                  <div style={{ marginBottom:16 }}>
                    <label style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", display:"block", marginBottom:8 }}>Company</label>
                    <input value={form.company} onChange={e=>setForm({...form,company:e.target.value})} placeholder="Acme Corp" style={field()}
                      onFocus={e=>(e.target.style.borderColor="#0a0a0a")}
                      onBlur={e=>(e.target.style.borderColor="#f0f0ee")} />
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }}>
                    <div>
                      <label style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", display:"block", marginBottom:8 }}>Budget Range</label>
                      <select value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})} style={{...field(), appearance:"none" as const, cursor:"pointer"}}
                        onFocus={e=>(e.target.style.borderColor="#0a0a0a")}
                        onBlur={e=>(e.target.style.borderColor="#f0f0ee")}>
                        <option value="">Select range</option>
                        <option>$5k – $25k</option>
                        <option>$25k – $100k</option>
                        <option>$100k – $500k</option>
                        <option>$500k+</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", display:"block", marginBottom:8 }}>Service</label>
                      <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})} style={{...field(), appearance:"none" as const, cursor:"pointer"}}
                        onFocus={e=>(e.target.style.borderColor="#0a0a0a")}
                        onBlur={e=>(e.target.style.borderColor="#f0f0ee")}>
                        <option value="">Select service</option>
                        <option>Agentic Workflows</option>
                        <option>RAG Systems</option>
                        <option>LLM Fine-Tuning</option>
                        <option>Data Pipelines</option>
                        <option>Full Stack AI</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ marginBottom:28 }}>
                    <label style={{ fontFamily:"'Roboto Mono',monospace", fontSize:9, color:"#a3a3a1", letterSpacing:"0.12em", textTransform:"uppercase", display:"block", marginBottom:8 }}>Project Details *</label>
                    <textarea required rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                      placeholder="Describe your project, current stack, and what you're hoping to achieve with AI..."
                      style={{...field(), resize:"none" as const}}
                      onFocus={e=>(e.target.style.borderColor="#0a0a0a")}
                      onBlur={e=>(e.target.style.borderColor="#f0f0ee")} />
                  </div>
                  <button type="submit" className="btn btn-black" style={{ width:"100%", justifyContent:"center", fontSize:14, padding:"14px" }}>
                    {loading ? (
                      <span style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <svg style={{ animation:"spin-slow 0.8s linear infinite" }} width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
                          <path d="M8 2a6 6 0 0 1 6 6" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                        </svg>
                        Sending…
                      </span>
                    ) : "Send Message →"}
                  </button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
        <style>{`@media(max-width:900px){.container>div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── FAQ strip ── */}
      <section style={{ background:"#fff", padding:"80px 0", borderTop:"1px solid #f0f0ee" }}>
        <div className="container">
          <Reveal>
            <h2 style={{ fontFamily:"'Google Sans Display',sans-serif", fontWeight:700, fontSize:"clamp(26px,3vw,38px)", color:"#0a0a0a", marginBottom:40, letterSpacing:"-0.02em" }}>
              Before you reach out
            </h2>
          </Reveal>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
            {[
              { q:"How fast do you respond?", a:"All inquiries are reviewed within 24 hours. Enterprise clients receive same-day response via our dedicated Slack channel." },
              { q:"Do you do fixed-price projects?", a:"Yes. After a scoping call we provide a fixed-price SOW for projects under $50k. Larger engagements are milestone-billed." },
              { q:"Do you sign NDAs?", a:"Absolutely. We sign mutual NDAs before any scoping conversation and treat all client information as strictly confidential." },
            ].map((item,i) => (
              <Reveal key={item.q} delay={i*70}>
                <div className="card" style={{ padding:"28px 28px" }}>
                  <h3 style={{ fontFamily:"'Google Sans',sans-serif", fontWeight:700, fontSize:15, color:"#0a0a0a", marginBottom:12 }}>{item.q}</h3>
                  <p style={{ fontFamily:"'Google Sans',sans-serif", fontSize:13, color:"#737371", lineHeight:1.7 }}>{item.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:768px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>
    </div>
  );
}
