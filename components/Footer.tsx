"use client";
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiArrowUp } from "react-icons/fi";

export default function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{
      background: "#080E1A",
      padding: "52px 0 28px",
      borderTop: "1px solid rgba(255,255,255,0.05)",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        {/* Top */}
        <div style={{
          display: "flex", flexWrap: "wrap",
          alignItems: "flex-start", justifyContent: "space-between",
          gap: 36, marginBottom: 44,
        }}>
          {/* Brand */}
          <div style={{ maxWidth: 240 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 14 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 10,
                background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 800, color: "#fff",
                fontFamily: "var(--font-display)",
                boxShadow: "0 2px 10px rgba(37,99,235,0.4)",
              }}>IE</div>
              <span style={{
                fontWeight: 800, fontSize: 17, color: "#fff",
                fontFamily: "var(--font-display)", letterSpacing: "-0.02em",
              }}>Ibrahim.</span>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", lineHeight: 1.7 }}>
              Full Stack Developer building modern web applications with clean code and real impact.
            </p>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.18)", marginTop: 12 }}>
              © 2026 All rights reserved.
            </p>
          </div>

          {/* Nav links */}
          <nav style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 48px" }}>
            {[["Home","#hero"],["About","#about"],["Services","#services"],["Projects","#projects"],["Blog","#github"],["Contact","#contact"]].map(([label, href]) => (
              <button
                key={label}
                onClick={() => go(href)}
                style={{
                  textAlign: "left", fontSize: 13,
                  color: "rgba(255,255,255,0.4)",
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "inherit", padding: "4px 0",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#60A5FA")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
              >{label}</button>
            ))}
          </nav>

          {/* Contact */}
          <div>
            <p style={{
              fontSize: 11, color: "rgba(255,255,255,0.28)",
              textTransform: "uppercase", letterSpacing: "0.1em",
              fontFamily: "var(--font-mono)", marginBottom: 14,
            }}>Contact</p>
            <a
              href="mailto:ibrahimmohamedelrobaa@gmail.com"
              style={{
                display: "block", fontSize: 13,
                color: "rgba(255,255,255,0.5)", textDecoration: "none",
                marginBottom: 6, transition: "color 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#60A5FA")}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
            >
              ibrahimmohamedelrobaa@gmail.com
            </a>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.32)", display: "flex", alignItems: "center", gap: 5 }}>
              <span>📍</span> Zagazig, Egypt
            </span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 24 }} />

        {/* Bottom */}
        <div style={{
          display: "flex", alignItems: "center",
          justifyContent: "space-between", flexWrap: "wrap", gap: 16,
        }}>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.2)" }}>
            Built with Next.js &amp; Framer Motion · Made with ❤️ in Egypt
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {[
              { icon: <FiGithub    size={15} />, href: "https://github.com/Ibrahim-mohamed9" },
              { icon: <FiLinkedin  size={15} />, href: "https://www.linkedin.com/in/ibrahim-alrobaa" },
              { icon: <FiTwitter   size={15} />, href: "#" },
              { icon: <FiInstagram size={15} />, href: "#" },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: 34, height: 34, borderRadius: 8,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "rgba(255,255,255,0.35)",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  textDecoration: "none",
                  transition: "color 0.2s, border-color 0.2s, background 0.2s, transform 0.22s cubic-bezier(0.34,1.56,0.64,1)",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color        = "#60A5FA";
                  e.currentTarget.style.borderColor  = "rgba(96,165,250,0.35)";
                  e.currentTarget.style.background   = "rgba(37,99,235,0.1)";
                  e.currentTarget.style.transform    = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color        = "rgba(255,255,255,0.35)";
                  e.currentTarget.style.borderColor  = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.background   = "rgba(255,255,255,0.04)";
                  e.currentTarget.style.transform    = "none";
                }}
              >
                {s.icon}
              </a>
            ))}

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              style={{
                width: 34, height: 34, borderRadius: 8, marginLeft: 4,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#0F172A", background: "#60A5FA",
                border: "none", cursor: "pointer",
                transition: "transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform  = "translateY(-3px)";
                e.currentTarget.style.boxShadow  = "0 6px 18px rgba(96,165,250,0.45)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform  = "none";
                e.currentTarget.style.boxShadow  = "none";
              }}
              aria-label="Back to top"
            >
              <FiArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
