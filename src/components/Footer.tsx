"use client";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer style={{ background: "#0a0a0a", color: "#fff", paddingTop: 80, paddingBottom: 40 }}>
      <div className="container">
        {/* Top grid */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, paddingBottom: 64, borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          {/* Brand col */}
          <div>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", marginBottom: 20 }}>
              <div style={{ width: 28, height: 28, background: "#fff", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" fill="#0a0a0a" fillOpacity="0.9"/>
                </svg>
              </div>
              <span style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", color: "#fff", textTransform: "uppercase" }}>SPARTAN</span>
            </Link>
            <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.7, marginBottom: 24, maxWidth: 260 }}>
              Build a world-class digital presence with Spartan AI — bespoke neural architectures for forward-thinking enterprises.
            </p>
            {/* Subscribe */}
            {subscribed ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#c8f04f" }}>
                <span>✓</span> Subscribed!
              </div>
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  style={{
                    flex: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 100, padding: "9px 16px", fontSize: 12, color: "#fff",
                    fontFamily: "'Google Sans',sans-serif", outline: "none", minWidth: 0
                  }}
                />
                <button
                  onClick={() => email && setSubscribed(true)}
                  style={{
                    background: "#fff", color: "#0a0a0a", border: "none", borderRadius: 100,
                    padding: "9px 18px", fontSize: 12, fontWeight: 600,
                    fontFamily: "'Google Sans',sans-serif", cursor: "pointer", whiteSpace: "nowrap"
                  }}
                >
                  Subscribe
                </button>
              </div>
            )}
            <div style={{ display: "flex", gap: 16, marginTop: 20, alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "'Roboto Mono',monospace" }}>Follow Us:</span>
              {[
                { label: "X", href: "https://x.com/sirdelani" },
                { label: "LinkedIn", href: "https://linkedin.com/in/delanipro" },
                { label: "YouTube", href: "https://youtube.com" },
                { label: "Instagram", href: "https://instagram.com/sirdelani" },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", textDecoration: "none", fontFamily: "'Google Sans',sans-serif", transition: "color 0.2s" }}
                  onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                  onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <FooterCol title="Quick Links" items={[
            { label: "Home", href: "/" },
            { label: "Digital Brain", href: "/digital-brain" },
            { label: "Projects", href: "/project" },
            { label: "Articles", href: "/articles" },
          ]} />

          {/* Company */}
          <FooterCol title="Company" items={[
            { label: "About Us", href: "/about" },
            { label: "Contact Us", href: "/contact" },
            { label: "Hire Me", href: "https://contra.com/sirdelani", external: true },
            { label: "Book A Call", href: "https://calendly.com", external: true },
          ]} />

          {/* Policies */}
          <FooterCol title="Policies" items={[
            { label: "Terms & Conditions", href: "/policies/terms-conditions" },
            { label: "Privacy Policy", href: "/policies/privacy-policy" },
          ]} />
        </div>

        {/* Bottom bar */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 28, flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", fontFamily: "'Google Sans',sans-serif" }}>
            © {new Date().getFullYear()} Spartan AI. All rights reserved.
          </p>
          {/* Big wordmark */}
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", fontFamily: "'Google Sans',sans-serif", fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase" }}>
            SPARTAN AI
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string; external?: boolean }[] }) {
  return (
    <div>
      <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 10, fontWeight: 500, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 20 }}>
        {title}
      </p>
      <ul style={{ listStyle: "none" }}>
        {items.map(item => (
          <li key={item.label} style={{ marginBottom: 12 }}>
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer"
                style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "'Google Sans',sans-serif", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {item.label}
              </a>
            ) : (
              <Link href={item.href}
                style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", textDecoration: "none", fontFamily: "'Google Sans',sans-serif", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#fff")}
                onMouseOut={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
