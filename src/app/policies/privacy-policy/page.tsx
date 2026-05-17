"use client";
import Reveal from "@/components/Reveal";
import Link from "next/link";

const SECTIONS = [
  { title:"1. Information We Collect", body:"We collect information you provide directly to us, such as when you fill out a contact form, subscribe to our newsletter, or engage our services. This includes your name, email address, company name, job title, and project details. We also collect usage data through standard web analytics tools to understand how visitors interact with our platform." },
  { title:"2. How We Use Your Information", body:"We use collected information to respond to your inquiries, deliver contracted services, send project updates and invoices, and improve our service offerings. We do not sell your personal data to third parties under any circumstances. We may use anonymized, aggregated data for internal research and product development purposes." },
  { title:"3. Data Security & Infrastructure", body:"Spartan AI employs industry-standard security measures including encryption in transit (TLS 1.3), encryption at rest (AES-256), and SOC2 Type II-compliant infrastructure. Access to client data is strictly restricted to team members directly involved in the relevant engagement under formal access control policies." },
  { title:"4. Client Data & AI Models", body:"Data you share as part of a project engagement is used exclusively to deliver your contracted project. We never use client data to train shared, general-purpose, or third-party AI models. On-premise deployment options ensure your data never leaves your own infrastructure perimeter for clients with strict data residency requirements." },
  { title:"5. Data Retention", body:"We retain personal contact data for as long as necessary to deliver contracted services and comply with legal obligations. Project-related data is retained for 24 months post-engagement completion unless otherwise specified in the service agreement. You may request deletion of your data at any time by contacting privacy@spartanai.com." },
  { title:"6. Cookies & Tracking", body:"Our website uses essential cookies required for core functionality and anonymous analytics cookies to understand usage patterns. We do not use advertising cookies, behavioral tracking pixels, or third-party retargeting tools. You can disable non-essential cookies in your browser settings without affecting core site functionality." },
  { title:"7. Third-Party Services", body:"We use a limited set of trusted third-party services including Vercel for hosting, Stripe for payment processing, and privacy-respecting analytics providers. Each third-party service is rigorously evaluated for security and privacy compliance before integration. We do not share personally identifiable information with advertising networks." },
  { title:"8. Your Rights (GDPR & CCPA)", body:"Depending on your location, you have the right to access, correct, export, or delete your personal data at any time. EU residents under GDPR and California residents under CCPA have additional rights including the right to object to processing and the right to data portability. To exercise any of these rights, contact privacy@spartanai.com. We will respond within 30 days." },
  { title:"9. International Data Transfers", body:"Spartan AI operates globally and may transfer your data to servers located in the United States or other jurisdictions. All international transfers are conducted under appropriate safeguards including Standard Contractual Clauses (SCCs) approved by the European Commission where applicable." },
  { title:"10. Children's Privacy", body:"Spartan AI services are intended exclusively for enterprise and professional use. We do not knowingly collect personal information from individuals under the age of 18. If we become aware that we have inadvertently collected data from a minor, we will promptly delete it." },
  { title:"11. Changes to This Policy", body:"We may update this Privacy Policy from time to time to reflect changes in our practices or applicable law. We will notify registered users of material changes via email at least 14 days before they take effect. The date at the top of this policy reflects when it was last updated." },
  { title:"12. Contact & Data Protection Officer", body:"For privacy-related questions, data subject requests, or to reach our Data Protection Officer, contact us at privacy@spartanai.com. For urgent matters, you may also use our contact page. We are committed to resolving all privacy inquiries promptly and transparently." },
];

export default function PrivacyPolicyPage() {
  return (
    <div style={{ paddingTop: 80 }}>
      {/* ── HERO ── */}
      <section className="section" style={{ background: "#fafaf8", borderBottom: "1px solid #f0f0ee" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <Reveal>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
              <Link href="/" style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 11, color: "#a3a3a1", textDecoration: "none" }}
                onMouseOver={e => (e.currentTarget.style.color = "#0a0a0a")}
                onMouseOut={e => (e.currentTarget.style.color = "#a3a3a1")}>
                ← Home
              </Link>
              <span style={{ color: "#e8e8e6" }}>/</span>
              <span style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 11, color: "#a3a3a1" }}>Legal</span>
            </div>
            <p className="text-label" style={{ marginBottom: 16 }}>Legal</p>
            <h1 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: "clamp(36px,5vw,64px)", letterSpacing: "-0.025em", lineHeight: 1.06, color: "#0a0a0a", marginBottom: 20 }}>
              Privacy Policy
            </h1>
            <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 16, color: "#737371", lineHeight: 1.7, marginBottom: 24 }}>
              Last updated: May 2025. Your privacy matters deeply to us. This policy explains exactly how we collect, use, protect, and give you control over your personal data across all Spartan AI services.
            </p>
            {/* Trust badges */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
              {["SOC2 Type II","GDPR Compliant","HIPAA-Ready","CCPA Compliant"].map(badge => (
                <div key={badge} style={{ background: "#fff", border: "1px solid #f0f0ee", borderRadius: 100, padding: "6px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke="#22c55e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "#525250", fontWeight: 500 }}>{badge}</span>
                </div>
              ))}
            </div>
            <Link href="/policies/terms-conditions" style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#525250", textDecoration: "none", borderBottom: "1px solid #e8e8e6", paddingBottom: 2 }}>
              Terms & Conditions →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── QUICK SUMMARY ── */}
      <section style={{ background: "#0a0a0a", padding: "48px 0" }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <Reveal>
            <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.35)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 20 }}>
              The Short Version
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
              {[
                { icon:"🔒", title:"We never sell your data", desc:"Your personal and project data is never sold, rented, or shared with advertisers or data brokers." },
                { icon:"🗑️", title:"You control deletion", desc:"Request deletion of your data at any time. We'll remove it from all systems within 30 days." },
                { icon:"🏠", title:"On-premise available", desc:"Keep all data in your own infrastructure. Digital Brain supports fully air-gapped deployments." },
              ].map(item => (
                <div key={item.title} style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "22px 20px" }}>
                  <div style={{ fontSize: 24, marginBottom: 12 }}>{item.icon}</div>
                  <p style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 14, color: "#fff", marginBottom: 8 }}>{item.title}</p>
                  <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <style>{`@media(max-width:640px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr!important;}}`}</style>
      </section>

      {/* ── FULL CONTENT ── */}
      <section className="section" style={{ background: "#fff" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 32px" }}>
          {SECTIONS.map((sec, i) => (
            <Reveal key={sec.title} delay={i * 30}>
              <div style={{ marginBottom: 48, paddingBottom: 48, borderBottom: i < SECTIONS.length - 1 ? "1px solid #f0f0ee" : "none" }}>
                <h2 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: 20, color: "#0a0a0a", marginBottom: 16, letterSpacing: "-0.01em" }}>
                  {sec.title}
                </h2>
                <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 15, color: "#737371", lineHeight: 1.8 }}>
                  {sec.body}
                </p>
              </div>
            </Reveal>
          ))}

          <Reveal>
            <div style={{ background: "#fafaf8", border: "1px solid #f0f0ee", borderRadius: 16, padding: "28px 32px" }}>
              <p style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 15, color: "#0a0a0a", marginBottom: 8 }}>
                Exercise your data rights
              </p>
              <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#737371", marginBottom: 20, lineHeight: 1.65 }}>
                To access, export, correct, or delete your personal data, or to file a privacy complaint, contact our Data Protection Officer directly.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a href="mailto:privacy@spartanai.com" className="btn btn-black" style={{ fontSize: 13, padding: "10px 22px" }}>
                  privacy@spartanai.com
                </a>
                <Link href="/contact" className="btn btn-outline" style={{ fontSize: 13, padding: "10px 22px" }}>
                  Contact Page →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
