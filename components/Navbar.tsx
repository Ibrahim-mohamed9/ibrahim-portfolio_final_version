"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { label: "Home",     href: "#hero" },
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Blog",     href: "#github" },
  { label: "Contact",  href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("Home");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (href: string, label: string) => {
    setOpen(false);
    setActive(label);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          transition: "background 0.3s ease, box-shadow 0.3s ease",
          background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(15,23,42,0.08)" : "none",
        }}
      >
        <div style={{
          maxWidth: 1200, margin: "0 auto",
          padding: "0 32px", height: 70,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          {/* Logo */}
          <a
            href="#"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{ display: "flex", alignItems: "center", gap: 9, textDecoration: "none" }}
          >
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 800, color: "white",
              fontFamily: "var(--font-display)", letterSpacing: "-0.02em",
              boxShadow: "0 2px 10px rgba(37,99,235,0.4)",
            }}>IE</div>
            <span style={{
              fontWeight: 800, fontSize: 17,
              color: scrolled ? "#0F172A" : "#fff",
              fontFamily: "var(--font-display)", letterSpacing: "-0.02em",
              transition: "color 0.3s",
            }}>Ibrahim.</span>
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 2 }} className="desktop-nav">
            {links.map(l => (
              <button
                key={l.href}
                onClick={() => go(l.href, l.label)}
                style={{
                  padding: "7px 15px", borderRadius: 8, fontSize: 14, fontWeight: 500,
                  color: active === l.label
                    ? "#2563EB"
                    : scrolled ? "#475569" : "rgba(255,255,255,0.75)",
                  background: "transparent", border: "none", cursor: "pointer",
                  fontFamily: "inherit",
                  borderBottom: active === l.label ? "2px solid #2563EB" : "2px solid transparent",
                  transition: "color 0.2s ease, border-color 0.2s ease",
                }}
                onMouseEnter={e => {
                  if (active !== l.label)
                    (e.currentTarget as HTMLElement).style.color = scrolled ? "#2563EB" : "#fff";
                }}
                onMouseLeave={e => {
                  if (active !== l.label)
                    (e.currentTarget as HTMLElement).style.color =
                      scrolled ? "#475569" : "rgba(255,255,255,0.75)";
                }}
              >{l.label}</button>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              onClick={() => go("#contact", "Contact")}
              className="btn-primary"
              style={{ padding: "9px 22px", fontSize: 13 }}
            >
              Let&apos;s Work Together →
            </button>
            <button
              onClick={() => setOpen(true)}
              className="mobile-only"
              style={{
                background: "none", border: "none", padding: 8,
                color: scrolled ? "#334155" : "rgba(255,255,255,0.85)",
                cursor: "pointer", display: "none",
              }}
            >
              <FiMenu size={22} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "fixed", inset: 0, zIndex: 200,
              background: "#fff", padding: 24,
              display: "flex", flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40 }}>
              <span style={{ fontWeight: 800, fontSize: 20, color: "#0F172A", fontFamily: "var(--font-display)" }}>
                Ibrahim.
              </span>
              <button onClick={() => setOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#475569" }}>
                <FiX size={24} />
              </button>
            </div>
            {links.map((l, i) => (
              <motion.button
                key={l.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => go(l.href, l.label)}
                style={{
                  textAlign: "left", fontSize: 22, fontWeight: 700,
                  color: "#0F172A", padding: "12px 0",
                  background: "none", border: "none",
                  borderBottom: "1px solid #F1F5F9",
                  cursor: "pointer", fontFamily: "var(--font-display)",
                }}
              >{l.label}</motion.button>
            ))}
            <button
              onClick={() => go("#contact", "Contact")}
              className="btn-primary"
              style={{ marginTop: 32, fontSize: 14 }}
            >
              Let&apos;s Work Together →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav  { display: none !important; }
          .mobile-only  { display: flex !important; }
        }
      `}</style>
    </>
  );
}
