"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const items = [
  { badge: "Training", color: "#10B981", title: "NTI Full Stack Development Program", org: "National Telecommunication Institute", period: "2025 — 2026", desc: "Structured full-stack training covering React, Node.js, Express, and MongoDB. Graduated with a shipped capstone project and a stronger understanding of how the full web stack connects.", pills: ["React", "Node.js", "MongoDB", "Express"] },
  { badge: "Project", color: "#F97316", title: "E-Sport System — Frontend Lead", org: "Zagazig University, Faculty of Computers", period: "2026", desc: "Led frontend development for a 7-person team. Built the tournament bracket UI, admin dashboard, leaderboard, and notification system. First time working at scale with a shared codebase and Git branch strategy.", pills: ["HTML/CSS", "JavaScript", "MySQL", "JWT"] },
  { badge: "Education", color: "#F59E0B", title: "B.Sc. Computers & Information", org: "Zagazig University, Egypt", period: "2024 — 2028", desc: "Computer science fundamentals: data structures, algorithms, OOP, operating systems. The theoretical backbone behind every line of practical code.", pills: ["C++", "Algorithms", "Data Structures", "OOP"] },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} style={{ padding: "120px 0" }}>
      <div className="section-divider" style={{ marginBottom: 80 }} />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: 56 }}>
          <span className="section-eyebrow" style={{ marginBottom: 16, display: "flex" }}>Experience</span>
          <h2 className="display-text" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FAFAF8" }}>
            Where I&apos;ve<br /><span className="gradient-em">worked & learned.</span>
          </h2>
        </motion.div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {items.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: i * 0.1 }}
              className="card" style={{ padding: "28px 28px" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 32px", alignItems: "flex-start" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 999, background: `${item.color}15`, color: item.color, border: `1px solid ${item.color}25`, fontFamily: "var(--font-mono)", letterSpacing: "0.08em" }}>{item.badge.toUpperCase()}</span>
                    <span style={{ fontSize: 12, color: "#4B5563", fontFamily: "var(--font-mono)" }}>{item.period}</span>
                  </div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#FAFAF8", marginBottom: 3, fontFamily: "var(--font-display)" }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: "#4B5563", marginBottom: 12 }}>{item.org}</p>
                  <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.75, marginBottom: 16 }}>{item.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {item.pills.map(p => <span key={p} className="pill" style={{ fontSize: 11 }}>{p}</span>)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
