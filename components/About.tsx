"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMapPin, FiCode, FiGlobe, FiArrowRight } from "react-icons/fi";
import Image from "next/image";

const qualities = [
  { emoji: "🎯", title: "Goal-Oriented", desc: "I build for results — every project starts with a clear outcome in mind." },
  { emoji: "⚡", title: "Fast & Efficient", desc: "I move quickly without cutting corners — clean architecture from day one." },
  { emoji: "🤝", title: "Team Player", desc: "Shipped two collaborative projects with Git workflows and shared responsibility." },
  { emoji: "📈", title: "Always Improving", desc: "TypeScript, Next.js, system design — something new added every single week." },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: { duration: 0.58, delay },
  });

  return (
    <section id="about" ref={ref} style={{ background: "var(--white)", padding: "112px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        {/* ── Two-column ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
          gap: 72, alignItems: "center", marginBottom: 72,
        }}>

          {/* LEFT — portrait + chips */}
          <motion.div {...fade(0)} style={{ position: "relative" }}>
            {/* Portrait placeholder */}
            <div style={{
              width: "100%", maxWidth: 380,
              aspectRatio: "3 / 4",
              borderRadius: 24,
              background: "linear-gradient(160deg, #EFF6FF 0%, #DBEAFE 60%, #EFF6FF 100%)",
              position: "relative", overflow: "hidden",
              border: "1px solid var(--slate-200)",
              boxShadow: "0 20px 56px rgba(15,23,42,0.08)",
              margin: "0 auto",
            }}>
              {/* Inner frame glow top */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "35%",
                background: "linear-gradient(to bottom, rgba(37,99,235,0.08), transparent)",
              }} />
              {/* Silhouette */}
              <Image
                src="/Me.jpg"
                alt="Ibrahim Mohamed"
                fill
                priority
                style={{
                  objectFit: "cover",
                  objectPosition: "center top",
                }}
              />

              {/* Floating badge on portrait */}
              <div style={{
                position: "absolute", bottom: 24, right: -16,
                background: "#fff",
                borderRadius: 14, padding: "12px 16px",
                boxShadow: "0 8px 28px rgba(15,23,42,0.14)",
                border: "1px solid var(--slate-100)",
              }}>
                <div style={{ fontSize: 10, color: "var(--slate-400)", fontWeight: 600, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.05em" }}>Based in</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A", display: "flex", alignItems: "center", gap: 5 }}>
                  <span>📍</span> Zagazig, Egypt
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — copy */}
          <motion.div {...fade(0.12)}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              <span className="eyebrow-dot" /> About Me
            </div>
            <h2 className="section-h" style={{ marginBottom: 24, lineHeight: 1.12 }}>
              Passionate about building things{" "}
              <span style={{ color: "#2563EB" }}>people actually use.</span>
            </h2>

            <p style={{ fontSize: 15, color: "#475569", lineHeight: 1.85, marginBottom: 16 }}>
              I&apos;m Ibrahim — a Full Stack Developer based in Zagazig, Egypt. My path into software started with C++ and algorithms, evolved through the NTI Full Stack Development Program, and now lives in real applications built with React, Node.js, and the tools that drive modern web development.
            </p>
            <p style={{ fontSize: 14, color: "#64748B", lineHeight: 1.85, marginBottom: 32 }}>
              I&apos;ve shipped collaborative web applications — an E-Sports tournament platform and a medical clinic website — contributing across the full stack. I care about clean architecture, readable code, and software that genuinely works.
            </p>

            {/* Chips */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginBottom: 36 }}>
              {[
                { icon: <FiMapPin size={13} />, text: "Zagazig, Egypt" },
                { icon: <FiCode size={13} />, text: "Full Stack Developer" },
                { icon: <FiGlobe size={13} />, text: "Open to Remote Work" },
              ].map(c => (
                <span key={c.text} style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "7px 14px", borderRadius: 50, fontSize: 13, fontWeight: 500,
                  background: "#EFF6FF", border: "1px solid #BFDBFE", color: "#1D4ED8",
                }}>
                  {c.icon} {c.text}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary"
              >
                Work With Me <FiArrowRight size={15} />
              </button>
              <a
                href="https://github.com/Ibrahim-mohamed9"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                View GitHub
              </a>
            </div>
          </motion.div>
        </div>

        {/* ── Quality cards row ── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 230px), 1fr))",
          gap: 16, marginBottom: 64,
        }}>
          {qualities.map((q, i) => (
            <motion.div
              key={q.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.07 }}
              className="card-gray"
              style={{ padding: "24px 22px", cursor: "default" }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{q.emoji}</div>
              <h3 style={{
                fontFamily: "var(--font-display)", fontSize: 14,
                fontWeight: 700, color: "#0F172A", marginBottom: 7,
              }}>{q.title}</h3>
              <p style={{ fontSize: 12, color: "#64748B", lineHeight: 1.68 }}>{q.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Philosophy banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            borderRadius: 22, padding: "48px 52px",
            background: "linear-gradient(135deg, #0F172A 0%, #1e3a5f 100%)",
            display: "flex", flexWrap: "wrap",
            alignItems: "center", justifyContent: "space-between",
            gap: 28, position: "relative", overflow: "hidden",
          }}
        >
          {/* Decorative glows */}
          <div style={{
            position: "absolute", right: -60, top: -60,
            width: 220, height: 220, borderRadius: "50%",
            background: "rgba(37,99,235,0.12)", filter: "blur(50px)",
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", left: -40, bottom: -40,
            width: 180, height: 180, borderRadius: "50%",
            background: "rgba(96,165,250,0.07)", filter: "blur(40px)",
            pointerEvents: "none",
          }} />

          <p style={{
            fontSize: "clamp(1rem, 2vw, 1.3rem)",
            color: "#F8FAFC", fontStyle: "italic",
            lineHeight: 1.68, maxWidth: 540,
            fontFamily: "var(--font-display)",
            position: "relative", zIndex: 1,
          }}>
            &ldquo;I don&apos;t just write code — I build things that work, look good,
            and make sense to the people using them.&rdquo;
          </p>

          <div style={{ flexShrink: 0, textAlign: "center", position: "relative", zIndex: 1 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16,
              background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, fontWeight: 800, color: "#fff",
              margin: "0 auto 8px", fontFamily: "var(--font-display)",
              boxShadow: "0 4px 18px rgba(37,99,235,0.45)",
            }}>IE</div>
            <div style={{ fontSize: 13, color: "#60A5FA", fontWeight: 600 }}>Ibrahim Elrobaa</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.38)" }}>Full Stack Developer</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
