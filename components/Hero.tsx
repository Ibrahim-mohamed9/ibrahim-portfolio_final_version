"use client";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub, FiStar } from "react-icons/fi";
import Image from "next/image";

const techStack = [
  { label: "Re", bg: "#E0F2FE", color: "#0369A1", name: "React" },
  { label: "JS", bg: "#FEF9C3", color: "#854D0E", name: "JavaScript" },
  { label: "No", bg: "#DCFCE7", color: "#166534", name: "Node.js" },
  { label: "My", bg: "#F0F9FF", color: "#0C4A6E", name: "MySQL" },
];

const stats = [
  { num: "2+", label: "Projects Shipped" },
  { num: "10+", label: "Technologies" },
  { num: "100%", label: "Commitment" },
  { num: "Fast", label: "Delivery" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        background: "var(--navy)",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* ── Background decoration ── */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        {/* Subtle blue radial glow — top right */}
        <div style={{
          position: "absolute", right: "15%", top: "-10%",
          width: 560, height: 560, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)",
        }} />
        {/* Smaller glow — bottom left */}
        <div style={{
          position: "absolute", left: "-8%", bottom: "5%",
          width: 380, height: 380, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(96,165,250,0.08) 0%, transparent 65%)",
        }} />
        {/* Dot grid — right half */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: "52%",
          backgroundImage: "radial-gradient(circle, rgba(96,165,250,0.1) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 80% 100% at 100% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 100% at 100% 50%, black 30%, transparent 100%)",
        }} />
      </div>

      {/* ── Content ── */}
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "100px 32px 72px",
        width: "100%", position: "relative", zIndex: 2,
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 48,
          alignItems: "center",
          minHeight: "78vh",
        }} className="hero-grid">

          {/* ═══ LEFT — Copy ═══ */}
          <div>
            {/* Hello eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{ marginBottom: 22 }}
            >
              <span style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                fontSize: 13, color: "rgba(255,255,255,0.55)",
                fontFamily: "var(--font-mono)",
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: "50%",
                  background: "#60A5FA", display: "inline-block",
                }} className="pulse-dot" />
                Hello, I&apos;m
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 800,
                fontSize: "clamp(2.4rem, 5vw, 4rem)",
                letterSpacing: "-0.035em",
                lineHeight: 1.06,
                marginBottom: 20,
                color: "#fff",
              }}
            >
              Ibrahim
              <br />
              <span style={{ color: "#60A5FA" }}>Mohamed</span>
              <br />
              <span style={{ color: "#fff" }}>
                I Build Web Apps
                <br />
                That{" "}
                <span style={{
                  color: "transparent",
                  WebkitTextStroke: "1.5px rgba(255,255,255,0.6)",
                }}>
                  Actually Work.
                </span>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              style={{
                fontSize: 15, lineHeight: 1.8,
                color: "rgba(255,255,255,0.5)",
                maxWidth: 400, marginBottom: 36,
              }}
            >
              Full Stack Developer turning ideas into fast, modern, scalable
              web applications — clean code, real impact.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 52 }}
            >
              <button
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="btn-primary"
                style={{ fontSize: 14 }}
              >
                View My Work <FiArrowRight size={15} />
              </button>
              <a
                href="/Ibrahim-Mohamed-CV.pdf"
                download
                className="btn-outline-white"
                style={{ fontSize: 14 }}
              >
                Download CV <FiDownload size={14} />
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
                paddingTop: 28,
                borderTop: "1px solid rgba(255,255,255,0.07)",
                gap: 12,
              }}
            >
              {stats.map(s => (
                <div key={s.num}>
                  <div style={{
                    fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
                    fontWeight: 800, color: "#fff",
                    fontFamily: "var(--font-display)",
                    letterSpacing: "-0.025em", marginBottom: 3,
                  }}>{s.num}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.4 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ═══ RIGHT — Portrait + floating UI ═══ */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}
          >
            {/* Outer dashed ring */}
            <div style={{
              position: "absolute",
              width: 400, height: 400,
              borderRadius: "50%",
              border: "1.5px dashed rgba(96,165,250,0.2)",
            }} className="portrait-ring" />

            {/* Mid ring */}
            <div style={{
              position: "absolute",
              width: 340, height: 340,
              borderRadius: "50%",
              border: "1px solid rgba(96,165,250,0.1)",
            }} />

            {/* Portrait frame */}
            <div style={{
              width: 280, height: 340,
              borderRadius: "40% 40% 50% 50% / 30% 30% 70% 70%",
              background: "linear-gradient(160deg, #1E293B 0%, #1e3a5f 45%, #162032 100%)",
              position: "relative",
              overflow: "hidden",
              border: "1px solid rgba(96,165,250,0.15)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
            }}>
              {/* Portrait inner glow */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0,
                height: "40%",
                background: "linear-gradient(to bottom, rgba(37,99,235,0.15), transparent)",
              }} />
              {/* Placeholder silhouette */}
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
            </div>

            {/* ── Float card 1: Available ── */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="float-card"
              style={{
                position: "absolute", top: "8%", right: "-4%",
                padding: "12px 16px",
                minWidth: 160,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                <span style={{
                  width: 8, height: 8, borderRadius: "50%",
                  background: "#22C55E", display: "inline-block",
                }} className="pulse-dot" />
                <span style={{ fontSize: 11, fontWeight: 600, color: "#64748B" }}>Status</span>
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>
                Available for Projects
              </span>
            </motion.div>

            {/* ── Float card 2: GitHub ── */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="float-card"
              style={{
                position: "absolute", top: "36%", left: "-12%",
                padding: "12px 16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: "#0F172A", display: "flex",
                  alignItems: "center", justifyContent: "center",
                }}>
                  <FiGithub size={16} style={{ color: "#fff" }} />
                </div>
                <div>
                  <div style={{ fontSize: 11, color: "#94A3B8", fontWeight: 600 }}>GitHub</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>@Ibrahim-mohamed9</div>
                </div>
              </div>
            </motion.div>

            {/* ── Float card 3: Full Stack ── */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
              className="float-card"
              style={{
                position: "absolute", bottom: "10%", left: "-6%",
                padding: "13px 16px",
              }}
            >
              <div style={{ fontSize: 10, color: "#94A3B8", fontWeight: 600, marginBottom: 7, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Full Stack Developer
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {techStack.map(t => (
                  <div
                    key={t.name}
                    title={t.name}
                    style={{
                      width: 28, height: 28, borderRadius: 7,
                      background: t.bg, display: "flex",
                      alignItems: "center", justifyContent: "center",
                      fontSize: 9, fontWeight: 800, color: t.color,
                      fontFamily: "var(--font-mono)",
                    }}
                  >{t.label}</div>
                ))}
              </div>
            </motion.div>

            {/* ── Float card 4: Stars ── */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
              className="float-card"
              style={{
                position: "absolute", top: "18%", left: "-18%",
                padding: "10px 14px",
                display: "flex", alignItems: "center", gap: 8,
              }}
            >
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: "#FEF9C3", display: "flex",
                alignItems: "center", justifyContent: "center",
              }}>
                <FiStar size={14} style={{ color: "#D97706" }} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#0F172A" }}>Clean Code</div>
                <div style={{ fontSize: 10, color: "#94A3B8" }}>Always.</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
        }
        @media (max-width: 480px) {
          .hero-grid { padding-top: 20px; }
        }
      `}</style>
    </section>
  );
}
