"use client";
import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const projects = [
  {
    num: "01",
    label: "FEATURED PROJECT",
    title: "E-Sport Tournament System",
    tagline: "Full-stack tournament management platform built for Zagazig University",
    desc: "A complete E-Sports management system built with a 7-person team. Handles team creation, bracket generation, match scheduling, a global leaderboard, and real-time notifications — secured with JWT authentication and a full admin control panel.",
    role: "Front-End Developer",
    team: "7-member team · ZU",
    tech: ["Node.js", "Express.js", "MySQL", "JWT Auth", "HTML/CSS", "JavaScript"],
    features: [
      "User & Team Management",
      "Auto Bracket Generation",
      "Real-time Notifications",
      "Match Scheduling",
      "Admin Dashboard",
      "RESTful API",
    ],
    github: "https://github.com/Ibrahim-mohamed9/E-Sport-system",
    accentColor: "#2563EB",
    previewBg: "linear-gradient(140deg, #0F172A 0%, #1e3a5f 45%, #0F172A 100%)",
    previewTitle: "TOURNAMENTS REDEFINED",
    previewSub:   "PLAY · COMPETE · WIN",
  },
  {
    num: "02",
    label: "NTI GRADUATION PROJECT",
    title: "Medical Clinic Website",
    tagline: "Multi-page medical clinic platform — clean, accessible, responsive",
    desc: "The graduation project for the NTI Full Stack Development Program. A complete medical clinic website with department listings, a doctor directory, appointment booking, and full responsive design — delivered as a team on a fixed deadline.",
    role: "Front-End Developer",
    team: "NTI cohort",
    tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "Git", "GitHub"],
    features: [
      "Medical Departments",
      "Doctor Directory",
      "Appointment Booking",
      "Responsive Design",
      "Team Git Workflow",
      "On-time Delivery",
    ],
    github: "https://github.com/HassanTantawy-dev/NTI_Final_Project",
    accentColor: "#7C3AED",
    previewBg: "linear-gradient(140deg, #1A1033 0%, #2D1B69 45%, #1A1033 100%)",
    previewTitle: "MEDICAL CLINIC",
    previewSub:   "HEALTH · CARE · TRUST",
  },
];

function ProjectCard({ p, i }: { p: typeof projects[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [tab, setTab] = useState<"overview" | "features">("overview");
  const isEven = i % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: i * 0.08 }}
      style={{
        borderRadius: 22,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(255,255,255,0.025)",
        display: "grid",
        gridTemplateColumns: isEven ? "1.1fr 0.9fr" : "0.9fr 1.1fr",
        marginBottom: i < projects.length - 1 ? 28 : 0,
        minHeight: 360,
      }}
      className="project-card-grid"
    >
      {/* ── Preview ── */}
      <div
        style={{
          background: p.previewBg,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 300,
          order: isEven ? 0 : 1,
        }}
      >
        {/* Subtle noise / grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }} />

        {/* Browser chrome mock */}
        <div style={{
          position: "relative", zIndex: 1,
          width: "82%",
          background: "rgba(0,0,0,0.45)",
          borderRadius: 12,
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(4px)",
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(0,0,0,0.4)",
        }}>
          {/* Traffic lights */}
          <div style={{
            display: "flex", gap: 5, padding: "10px 14px 8px",
            background: "rgba(0,0,0,0.3)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}>
            {["#FF5F57", "#FEBC2E", "#28C840"].map(c => (
              <div key={c} style={{ width: 8, height: 8, borderRadius: "50%", background: c }} />
            ))}
            <div style={{
              flex: 1, height: 8, background: "rgba(255,255,255,0.08)",
              borderRadius: 4, marginLeft: 8, marginTop: 0,
            }} />
          </div>
          {/* Screen content */}
          <div style={{
            padding: "28px 20px 24px",
            textAlign: "center",
            background: "rgba(0,0,0,0.2)",
          }}>
            <div style={{
              fontSize: "clamp(11px, 1.8vw, 15px)",
              fontWeight: 900,
              color: p.accentColor,
              letterSpacing: "0.08em",
              marginBottom: 6,
              fontFamily: "var(--font-display)",
            }}>
              {p.previewTitle}
            </div>
            <div style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", letterSpacing: "0.14em" }}>
              {p.previewSub}
            </div>
            {/* Fake UI blocks */}
            <div style={{ display: "flex", gap: 8, marginTop: 18, justifyContent: "center" }}>
              {[70, 45, 55].map((w, k) => (
                <div key={k} style={{
                  height: 6, width: `${w}%`,
                  maxWidth: 60,
                  background: "rgba(255,255,255,0.08)",
                  borderRadius: 3,
                }} />
              ))}
            </div>
            <div style={{
              display: "flex", gap: 6, marginTop: 10,
              justifyContent: "center", flexWrap: "wrap",
            }}>
              {[p.accentColor, "rgba(255,255,255,0.1)", "rgba(255,255,255,0.07)"].map((c, k) => (
                <div key={k} style={{
                  height: 22, flex: 1, maxWidth: 52,
                  background: c, borderRadius: 5,
                  border: k === 0 ? "none" : "1px solid rgba(255,255,255,0.1)",
                }} />
              ))}
            </div>
          </div>
        </div>

        {/* Big ghost number */}
        <div style={{
          position: "absolute", bottom: 12, right: 16,
          fontSize: 90, fontWeight: 900,
          color: "rgba(255,255,255,0.03)",
          fontFamily: "var(--font-display)",
          lineHeight: 1, userSelect: "none",
        }}>{p.num}</div>
      </div>

      {/* ── Content ── */}
      <div style={{
        padding: "36px 32px",
        display: "flex", flexDirection: "column",
        order: isEven ? 1 : 0,
      }}>
        {/* Label + badges */}
        <div style={{ marginBottom: 14 }}>
          <div style={{
            fontSize: 10, fontWeight: 700,
            color: p.accentColor, letterSpacing: "0.12em",
            fontFamily: "var(--font-mono)", marginBottom: 10,
          }}>{p.label}</div>

          <h3 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.15rem, 2.2vw, 1.55rem)",
            fontWeight: 800, color: "#fff",
            letterSpacing: "-0.025em", lineHeight: 1.15,
            marginBottom: 6,
          }}>{p.title}</h3>

          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", fontStyle: "italic", marginBottom: 14 }}>
            {p.tagline}
          </p>

          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{
              fontSize: 11, fontWeight: 700,
              padding: "4px 10px", borderRadius: 20,
              background: `${p.accentColor}20`,
              color: p.accentColor,
              border: `1px solid ${p.accentColor}35`,
            }}>{p.role}</span>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", padding: "4px 0" }}>
              · {p.team}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 0, marginBottom: 16,
          borderBottom: "1px solid rgba(255,255,255,0.07)",
        }}>
          {(["overview", "features"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: "7px 16px", fontSize: 12, fontWeight: 600,
                border: "none", cursor: "pointer",
                background: "transparent", fontFamily: "inherit",
                color: tab === t ? p.accentColor : "rgba(255,255,255,0.35)",
                borderBottom: tab === t ? `2px solid ${p.accentColor}` : "2px solid transparent",
                marginBottom: -1, textTransform: "capitalize",
                transition: "color 0.2s",
              }}
            >{t}</button>
          ))}
        </div>

        {/* Tab body */}
        <div style={{ flex: 1, minHeight: 0 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {tab === "overview" ? (
                <p style={{ fontSize: 13, color: "rgba(255,255,255,0.58)", lineHeight: 1.8 }}>
                  {p.desc}
                </p>
              ) : (
                <ul className="check-list">
                  {p.features.map(f => <li key={f}>{f}</li>)}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tech pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "20px 0" }}>
          {p.tech.map(t => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex", alignItems: "center", gap: 7,
              padding: "9px 20px", borderRadius: 50, fontSize: 13,
              fontWeight: 700, textDecoration: "none", color: "#fff",
              background: p.accentColor,
              transition: "transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = `0 8px 22px ${p.accentColor}55`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <FiGithub size={14} /> View Code
          </a>
          <button
            className="btn-outline-white"
            style={{ fontSize: 13, padding: "9px 18px" }}
          >
            <FiExternalLink size={13} /> Live Demo
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} style={{ background: "var(--navy)", padding: "112px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          style={{
            display: "flex", flexWrap: "wrap",
            alignItems: "flex-end", justifyContent: "space-between",
            gap: 20, marginBottom: 56,
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: 12, color: "#60A5FA" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#60A5FA", display: "inline-block" }} />
              Featured Projects
            </div>
            <h2 className="section-h on-dark">
              Things I&apos;ve{" "}
              <span style={{ color: "#60A5FA" }}>Shipped.</span>
            </h2>
          </div>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", maxWidth: 320, lineHeight: 1.75 }}>
            Real projects, real teams, real outcomes. Each one is a case study in clean problem-solving.
          </p>
        </motion.div>

        {projects.map((p, i) => <ProjectCard key={p.num} p={p} i={i} />)}
      </div>

      <style>{`
        @media (max-width: 860px) {
          .project-card-grid {
            grid-template-columns: 1fr !important;
          }
          .project-card-grid > div:first-child,
          .project-card-grid > div:last-child {
            order: unset !important;
          }
        }
      `}</style>
    </section>
  );
}
