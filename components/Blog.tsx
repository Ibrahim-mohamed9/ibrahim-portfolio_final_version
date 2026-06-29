"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiClock } from "react-icons/fi";

const posts = [
  { title: "How I Built a Full-Stack Tournament Platform", cat: "Project", time: "8 min", color: "#10B981", desc: "A walkthrough of the E-Sport System — architecture, what worked, what I'd change, and lessons from a 7-person codebase." },
  { title: "Merge Sort Explained by Actually Implementing It in C++", cat: "Algorithms", time: "6 min", color: "#F97316", desc: "Divide and conquer, explained from the ground up with real C++ code and honest annotations." },
  { title: "JWT Authentication From Scratch: What I Wish I Knew", cat: "Backend", time: "7 min", color: "#F59E0B", desc: "I implemented JWT before fully understanding it. This post is me making sure I understand it — and can explain it clearly." },
  { title: "An Honest Review of the NTI Full Stack Program", cat: "Learning", time: "5 min", color: "#34D399", desc: "What it covered, what it missed, what the capstone project actually taught me, and whether it was worth it." },
];

export default function Blog() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="blog" ref={ref} style={{ padding: "120px 0" }}>
      <div className="section-divider" style={{ marginBottom: 80 }} />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: 56 }}>
          <span className="section-eyebrow" style={{ marginBottom: 16, display: "flex" }}>Writing</span>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 20 }}>
            <h2 className="display-text" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#FAFAF8" }}>Things I&apos;m<br /><span className="gradient-warm">writing about.</span></h2>
            <p style={{ color: "#6B7280", maxWidth: 320, lineHeight: 1.75, fontSize: "0.95rem" }}>Articles coming soon. Writing about projects, algorithms, and the honest experience of building real software.</p>
          </div>
        </motion.div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: 18 }}>
          {posts.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: i * 0.08 }}
              className="card" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999, background: `${p.color}12`, color: p.color, border: `1px solid ${p.color}25`, fontFamily: "var(--font-mono)" }}>{p.cat}</span>
                <span style={{ fontSize: 11, color: "#4B5563", display: "flex", alignItems: "center", gap: 4 }}><FiClock size={11} /> {p.time} read</span>
              </div>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#FAFAF8", marginBottom: 10, lineHeight: 1.45, fontFamily: "var(--font-display)", flex: 1 }}>{p.title}</h3>
              <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
              <span style={{ fontSize: 11, color: "#374151", fontStyle: "italic", fontFamily: "var(--font-mono)" }}>— Coming soon</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
