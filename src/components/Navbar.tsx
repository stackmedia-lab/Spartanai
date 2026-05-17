"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Works", href: "/project" },
  { label: "Services", href: "/#capabilities" },
  { label: "Insights", href: "/articles" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Company", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
            <div style={{
              width: 30, height: 30, background: "#0a0a0a", borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 1L14 4.5V11.5L8 15L2 11.5V4.5L8 1Z" fill="white" fillOpacity="0.9"/>
                <path d="M8 5L11 6.75V10.25L8 12L5 10.25V6.75L8 5Z" fill="#0a0a0a"/>
              </svg>
            </div>
            <span style={{
              fontFamily: "'Google Sans', sans-serif",
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: "0.08em",
              color: "#0a0a0a",
              textTransform: "uppercase"
            }}>SPARTAN</span>
          </Link>

          {/* Desktop links */}
          <ul style={{ display: "flex", alignItems: "center", gap: 28, listStyle: "none", margin: 0 }} className="hidden-mobile">
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href} className="nav-link">{l.label}</Link>
              </li>
            ))}
          </ul>

          {/* CTA + hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Link href="/contact" className="btn btn-black hidden-mobile" style={{ fontSize: 13, padding: "9px 20px" }}>
              Hire Team
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="show-mobile"
              style={{ background: "none", border: "none", cursor: "pointer", padding: 6, display: "flex", alignItems: "center" }}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <nav style={{ flex: 1 }}>
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                fontFamily: "'Google Sans Display', sans-serif",
                fontWeight: 700,
                fontSize: 32,
                color: "#0a0a0a",
                textDecoration: "none",
                padding: "14px 0",
                borderBottom: "1px solid #f0f0ee",
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.4s cubic-bezier(0.16,1,0.3,1) ${i * 60}ms`,
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="btn btn-black"
          onClick={() => setOpen(false)}
          style={{ width: "100%", justifyContent: "center", padding: "14px", fontSize: 15, marginTop: 32 }}
        >
          Hire Team →
        </Link>
      </div>

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
    </>
  );
}
