"use client";
import Reveal from "@/components/Reveal";
import Link from "next/link";

const SECTIONS = [
  { title:"1. Acceptance of Terms", body:"By accessing or using Spartan AI services, you agree to be bound by these Terms and Conditions. If you do not agree to all terms, you may not access our services. These terms apply to all visitors, users, and clients of Spartan AI, including those accessing via API, web interface, or contracted engagement." },
  { title:"2. Services Description", body:"Spartan AI provides custom AI engineering services including but not limited to: autonomous agent architecture, LLM fine-tuning, RAG system design, data pipeline engineering, and enterprise AI deployment. The specific scope of services for each client is defined in individual service agreements (SOWs) or subscription plans." },
  { title:"3. Intellectual Property", body:"All custom code, models, architectures, and deliverables produced under a paid engagement become the property of the client upon final payment, as specified in the project agreement. Spartan AI retains ownership of its proprietary frameworks, methodologies, pre-trained base models, and tooling used in the delivery of services. Spartan AI may use anonymized engagement patterns for internal research." },
  { title:"4. Data Privacy & Security", body:"Spartan AI takes data privacy seriously. We deploy SOC2-compliant infrastructure and follow industry best practices for data handling. Client data is never used to train third-party models or shared with external parties. On-premise deployment options are available for clients with strict data residency or regulatory requirements, including HIPAA and GDPR." },
  { title:"5. Payment & Billing", body:"Subscription services are billed in accordance with the selected plan. Annual subscriptions are billed upfront at the discounted annual rate. Monthly subscriptions are billed on a recurring 30-day cycle. Custom project engagements are billed per milestones as defined in the project agreement. All fees are non-refundable unless otherwise specified in writing." },
  { title:"6. Service Level Agreement", body:"Spartan AI commits to 99.9% uptime for production AI infrastructure under our Pro and Scale plans. Scheduled maintenance windows will be communicated 48 hours in advance. Downtime caused by third-party infrastructure providers, client-side issues, or force majeure events are excluded from SLA calculations." },
  { title:"7. Limitation of Liability", body:"Spartan AI shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our services. Our total aggregate liability shall not exceed the amount paid by you for the services giving rise to the claim during the three calendar months immediately preceding the event giving rise to the claim." },
  { title:"8. Confidentiality", body:"Both parties agree to maintain strict confidentiality regarding proprietary information shared during an engagement. Spartan AI will not disclose client information, data, or project details to third parties without explicit written consent. This obligation survives termination of the engagement for a period of five years." },
  { title:"9. Acceptable Use", body:"Clients may not use Spartan AI services to build systems intended to cause harm, engage in discrimination, generate illegal content, circumvent legal regulations, or facilitate unauthorized data collection. Spartan AI reserves the right to terminate services for violations of this policy without refund." },
  { title:"10. Modifications to Terms", body:"Spartan AI reserves the right to modify these terms at any time with reasonable notice. Changes will be communicated via email to registered users at least 14 days before taking effect. Continued use of our services after the effective date of changes constitutes acceptance of the updated terms." },
  { title:"11. Governing Law", body:"These terms are governed by the laws of the State of Delaware, United States, without regard to conflict of law provisions. Any disputes shall be resolved through binding arbitration in accordance with the American Arbitration Association rules, with proceedings conducted in English." },
  { title:"12. Contact", body:"For questions regarding these Terms and Conditions, please contact us at legal@spartanai.com or through our contact page. We will respond to all legal inquiries within 5 business days." },
];

export default function TermsPage() {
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
              Terms & Conditions
            </h1>
            <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 16, color: "#737371", lineHeight: 1.7, marginBottom: 20 }}>
              Last updated: May 2025. Please read these terms carefully before using Spartan AI services. By accessing our platform or engaging our team, you agree to be bound by these terms.
            </p>
            <div style={{ display: "flex", gap: 20 }}>
              <Link href="/policies/privacy-policy" style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#525250", textDecoration: "none", borderBottom: "1px solid #e8e8e6", paddingBottom: 2 }}>
                Privacy Policy →
              </Link>
              <Link href="/contact" style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#525250", textDecoration: "none", borderBottom: "1px solid #e8e8e6", paddingBottom: 2 }}>
                Contact Legal Team →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CONTENT ── */}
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

          {/* CTA */}
          <Reveal>
            <div style={{ background: "#fafaf8", border: "1px solid #f0f0ee", borderRadius: 16, padding: "28px 32px", marginTop: 16 }}>
              <p style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 15, color: "#0a0a0a", marginBottom: 8 }}>
                Questions about these terms?
              </p>
              <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#737371", marginBottom: 20, lineHeight: 1.65 }}>
                Our legal team is available to answer any questions about how these terms apply to your specific use case or engagement.
              </p>
              <Link href="/contact" className="btn btn-black" style={{ fontSize: 13, padding: "10px 22px" }}>
                Contact Us →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
