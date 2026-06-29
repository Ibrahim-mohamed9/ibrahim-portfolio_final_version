"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const techStack = [
  { name: "React",      abbr: "⚛",   bg: "#EFF6FF", color: "#1D4ED8" },
  { name: "Node.js",    abbr: "No",   bg: "#F0FDF4", color: "#15803D" },
  { name: "JavaScript", abbr: "JS",   bg: "#FEFCE8", color: "#A16207" },
  { name: "TypeScript", abbr: "TS",   bg: "#EFF6FF", color: "#1D4ED8" },
  { name: "MongoDB",    abbr: "M",    bg: "#F0FDF4", color: "#15803D" },
  { name: "MySQL",      abbr: "My",   bg: "#F0F9FF", color: "#0369A1" },
  { name: "Express",    abbr: "Ex",   bg: "#F8FAFC", color: "#334155" },
  { name: "Git",        abbr: "Git",  bg: "#FFF1F2", color: "#BE123C" },
  { name: "PHP",        abbr: "php",  bg: "#FAF5FF", color: "#7E22CE" },
  { name: "Bootstrap",  abbr: "B",    bg: "#FAF5FF", color: "#6D28D9" },
  { name: "C++",        abbr: "C++",  bg: "#EFF6FF", color: "#1E40AF" },
  { name: "Linux",      abbr: "Lnx",  bg: "#FEFCE8", color: "#854D0E" },
];

const whyMe = [
  { icon: "💬", title: "Clear Communication",    desc: "I keep you updated every step of the way — no surprises, no disappearing acts." },
  { icon: "🔒", title: "Clean & Scalable Code",  desc: "Code that's easy to maintain, extend, and hand off to any other developer." },
  { icon: "⚡", title: "On-Time Delivery",       desc: "I respect deadlines and deliver quality work — consistently, not occasionally." },
  { icon: "🎯", title: "Client Satisfaction",    desc: "Your goals are the goal. I don't call it done until you're genuinely happy." },
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="skills" ref={ref} style={{ background: "var(--slate-50)", padding: "112px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))",
          gap: 80, alignItems: "start",
        }}>

          {/* ═══ LEFT — Tech grid ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
          >
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-dot" /> Technologies I Use
            </div>
            <h2 className="section-h" style={{ marginBottom: 10 }}>
              Skills &amp;{" "}
              <span style={{ color: "#2563EB" }}>Technologies</span>
            </h2>
            <p style={{ fontSize: 14, color: "var(--slate-400)", marginBottom: 40, lineHeight: 1.72 }}>
              Every item here has been used in a shipped project — not just a tutorial.
            </p>

            {/* Icon grid — 4 columns */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 16,
            }}>
              {techStack.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.32, delay: i * 0.035 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}
                >
                  <div
                    style={{
                      width: 64, height: 64,
                      borderRadius: 16,
                      background: t.bg,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: t.abbr.length > 2 ? 13 : t.abbr.length > 1 ? 16 : 24,
                      fontWeight: 800, color: t.color,
                      fontFamily: "var(--font-mono)",
                      border: "1px solid rgba(0,0,0,0.05)",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      cursor: "default",
                      transition: "transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s ease",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLElement).style.transform = "translateY(-4px) scale(1.06)";
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 12px 28px ${t.color}30`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLElement).style.transform = "none";
                      (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)";
                    }}
                  >
                    {t.abbr}
                  </div>
                  <span style={{
                    fontSize: 11, color: "var(--slate-500)",
                    fontWeight: 600, textAlign: "center", lineHeight: 1.3,
                  }}>{t.name}</span>
                </motion.div>
              ))}
            </div>

            <button
              className="learn-more"
              style={{ marginTop: 32, fontSize: 13 }}
              onClick={() => document.querySelector("#github")?.scrollIntoView({ behavior: "smooth" })}
            >
              View GitHub Profile →
            </button>
          </motion.div>

          {/* ═══ RIGHT — Why Work With Me ═══ */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-dot" /> Why Work With Me
            </div>
            <h2 className="section-h" style={{ marginBottom: 40 }}>
              What Makes Me{" "}
              <span style={{ color: "#D97706" }}>Different</span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {whyMe.map((w, i) => (
                <motion.div
                  key={w.title}
                  initial={{ opacity: 0, x: 18 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.15 + i * 0.08 }}
                  className="card-white"
                  style={{
                    padding: "22px 22px",
                    display: "flex", gap: 16, alignItems: "flex-start",
                  }}
                >
                  <div style={{
                    width: 46, height: 46, borderRadius: 13,
                    background: "#EFF6FF",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 22, flexShrink: 0,
                  }}>{w.icon}</div>
                  <div>
                    <h3 style={{
                      fontFamily: "var(--font-display)", fontWeight: 700,
                      fontSize: 15, color: "#0F172A", marginBottom: 5,
                    }}>{w.title}</h3>
                    <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.68 }}>{w.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
