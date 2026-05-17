"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fafaf8", padding: "40px 20px", position: "relative", overflow: "hidden" }}>
      {/* Grid bg */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,0,0,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,0.04) 1px,transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none" }} />

      <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
        {/* Big 404 */}
        <p style={{
          fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700,
          fontSize: "clamp(100px,18vw,200px)", lineHeight: 1, color: "#f0f0ee",
          letterSpacing: "-0.04em", userSelect: "none",
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}>404</p>

        <div style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.72s cubic-bezier(0.16,1,0.3,1) 120ms",
        }}>
          <p style={{ fontFamily: "'Roboto Mono',monospace", fontSize: 11, color: "#a3a3a1", letterSpacing: "0.14em", textTransform: "uppercase", marginBottom: 16 }}>
            Page Not Found
          </p>
          <h1 style={{ fontFamily: "'Google Sans Display',sans-serif", fontWeight: 700, fontSize: "clamp(28px,4vw,48px)", color: "#0a0a0a", letterSpacing: "-0.025em", marginBottom: 16 }}>
            Lost in the neural net?
          </h1>
          <p style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 16, color: "#737371", lineHeight: 1.7, maxWidth: 380, margin: "0 auto 40px" }}>
            This page doesn't exist, may have moved, or was never here. Let's get you back on track.
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/" className="btn btn-black" style={{ fontSize: 14, padding: "12px 28px" }}>
              Go Home →
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ fontSize: 14, padding: "12px 28px" }}>
              Contact Us
            </Link>
          </div>

          {/* Quick links */}
          <div style={{ marginTop: 48, display: "flex", gap: 28, justifyContent: "center", flexWrap: "wrap" }}>
            {[
              { label: "Works", href: "/project" },
              { label: "Digital Brain", href: "/digital-brain" },
              { label: "Articles", href: "/articles" },
              { label: "About", href: "/about" },
            ].map(l => (
              <Link key={l.href} href={l.href}
                style={{ fontFamily: "'Google Sans',sans-serif", fontSize: 13, color: "#a3a3a1", textDecoration: "none", transition: "color 0.2s" }}
                onMouseOver={e => (e.currentTarget.style.color = "#0a0a0a")}
                onMouseOut={e => (e.currentTarget.style.color = "#a3a3a1")}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
