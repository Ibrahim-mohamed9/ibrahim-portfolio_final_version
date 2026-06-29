"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const milestones = [
  { year: "2022", color: "#2563EB", title: "First Lines of Code",       desc: "Started with C++. Built a mental model for OOP, algorithms, and how computers think at a systems level." },
  { year: "2023", color: "#7C3AED", title: "Web Foundations",           desc: "HTML, CSS, JavaScript — built first responsive pages and fell in love with turning design into code." },
  { year: "2024", color: "#0369A1", title: "Backend & Databases",       desc: "PHP, Laravel, MySQL. Understood the full request lifecycle and how data flows end-to-end." },
  { year: "2025", color: "#2563EB", title: "NTI Full Stack Program",    desc: "Structured training in React, Node.js, Express, and MongoDB. Shipped a real capstone with a real team." },
  { year: "2026", color: "#0891B2", title: "Real Projects, Real Teams", desc: "Built the E-Sport Tournament System with 7 people — JWT, REST APIs, MySQL all working together." },
  { year: "Now →", color: "#7C3AED", title: "Growing Every Week",       desc: "TypeScript, system design, deeper Next.js. Every week adds something new. The trajectory only goes up." },
];

export default function Journey() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="journey" ref={ref} style={{ background: "var(--slate-100)", padding: "112px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          style={{
            display: "flex", flexWrap: "wrap",
            alignItems: "flex-end", justifyContent: "space-between",
            gap: 20, marginBottom: 60,
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-dot" /> The Journey
            </div>
            <h2 className="section-h">
              How I got <span style={{ color: "#2563EB" }}>here.</span>
            </h2>
          </div>
          <p style={{ fontSize: 14, color: "#64748B", maxWidth: 340, lineHeight: 1.75 }}>
            A transparent view of my path — from my first C++ program to shipping full-stack applications with real teams.
          </p>
        </motion.div>

        {/* Card grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: 16,
        }}>
          {milestones.map((m, i) => (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="card-white"
              style={{ padding: "24px 22px", position: "relative", overflow: "hidden" }}
            >
              {/* Top accent strip */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: 3,
                background: m.color, borderRadius: "18px 18px 0 0",
              }} />

              <span style={{
                display: "inline-block", fontSize: 11, fontWeight: 700,
                color: m.color, background: `${m.color}12`,
                border: `1px solid ${m.color}25`,
                padding: "3px 10px", borderRadius: 20,
                fontFamily: "var(--font-mono)",
                marginBottom: 12, marginTop: 4,
              }}>{m.year}</span>

              <h3 style={{
                fontFamily: "var(--font-display)", fontSize: 15,
                fontWeight: 700, color: "#0F172A", marginBottom: 8,
              }}>{m.title}</h3>

              <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.72 }}>{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
