"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiMail, FiLinkedin, FiGithub, FiSend, FiCheck } from "react-icons/fi";

const contactLinks = [
  {
    icon: <FiMail size={18} />,
    label: "Email",
    value: "ibrahimmohamedelrobaa@gmail.com",
    href: "mailto:ibrahimmohamedelrobaa@gmail.com",
    iconBg: "#EFF6FF", iconColor: "#2563EB",
  },
  {
    icon: <FiLinkedin size={18} />,
    label: "LinkedIn",
    value: "linkedin.com/in/ibrahim-alrobaa",
    href: "https://www.linkedin.com/in/ibrahim-alrobaa",
    iconBg: "#EFF6FF", iconColor: "#0A66C2",
  },
  {
    icon: <FiGithub size={18} />,
    label: "GitHub",
    value: "github.com/Ibrahim-mohamed9",
    href: "https://github.com/Ibrahim-mohamed9",
    iconBg: "rgba(255,255,255,0.1)", iconColor: "#fff",
  },
];

/* Shared input/textarea base style */
const inputBase: React.CSSProperties = {
  width: "100%", fontSize: 14,
  borderRadius: 12, padding: "13px 16px",
  color: "rgba(255,255,255,0.9)",
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.1)",
  outline: "none", fontFamily: "inherit",
  transition: "border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease",
};

export default function Contact() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const focusStyle = (el: EventTarget & (HTMLInputElement | HTMLTextAreaElement)) => {
    el.style.borderColor = "rgba(96,165,250,0.5)";
    el.style.background  = "rgba(255,255,255,0.08)";
    el.style.boxShadow   = "0 0 0 3px rgba(37,99,235,0.12)";
  };
  const blurStyle = (el: EventTarget & (HTMLInputElement | HTMLTextAreaElement)) => {
    el.style.borderColor = "rgba(255,255,255,0.1)";
    el.style.background  = "rgba(255,255,255,0.06)";
    el.style.boxShadow   = "none";
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:ibrahimmohamedelrobaa@gmail.com?subject=${encodeURIComponent(
      `Project Inquiry from ${form.name}`
    )}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{ background: "var(--navy)", padding: "112px 0", position: "relative", overflow: "hidden" }}
    >
      {/* Background glows */}
      <div style={{
        position: "absolute", left: -120, bottom: -120,
        width: 460, height: 460, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", right: -80, top: -80,
        width: 380, height: 380, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(96,165,250,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      {/* Dot grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(rgba(96,165,250,0.07) 1px, transparent 1px)",
        backgroundSize: "30px 30px",
        maskImage: "radial-gradient(ellipse 100% 100% at 50% 0%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 100% 100% at 50% 0%, black 40%, transparent 100%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 2 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          style={{ textAlign: "center", marginBottom: 72 }}
        >
          <div className="eyebrow" style={{ marginBottom: 14, justifyContent: "center", color: "#60A5FA" }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#60A5FA", display: "inline-block" }} className="pulse-dot" />
            Get In Touch
          </div>
          <h2 style={{
            fontFamily: "var(--font-display)", fontWeight: 800,
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            letterSpacing: "-0.03em", lineHeight: 1.1,
            color: "#fff", marginBottom: 16,
          }}>
            Have a{" "}
            <span style={{
              color: "transparent",
              WebkitTextStroke: "1.5px #60A5FA",
            }}>project</span>
            {" "}in mind?
            <br />Let&apos;s build something{" "}
            <span style={{ color: "#60A5FA" }}>amazing.</span>
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,0.45)", maxWidth: 440, margin: "0 auto" }}>
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </motion.div>

        {/* Body — two columns */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
          gap: 40,
        }}>

          {/* LEFT — Info */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            {/* Process steps */}
            <p style={{
              fontSize: 11, fontWeight: 700,
              color: "rgba(255,255,255,0.3)",
              textTransform: "uppercase", letterSpacing: "0.1em",
              fontFamily: "var(--font-mono)", marginBottom: 24,
            }}>How it works</p>

            {[
              { step: "01", title: "Send a message",  desc: "Tell me what you're building and what you need." },
              { step: "02", title: "We discuss",       desc: "I'll reply within 24 hours to align on goals." },
              { step: "03", title: "We build it",      desc: "Clean code, on schedule, zero drama." },
            ].map(s => (
              <div key={s.step} style={{ display: "flex", gap: 16, marginBottom: 24 }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                  background: "rgba(37,99,235,0.15)",
                  border: "1px solid rgba(96,165,250,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, fontWeight: 800, color: "#60A5FA",
                  fontFamily: "var(--font-mono)",
                }}>{s.step}</div>
                <div>
                  <p style={{
                    fontSize: 14, fontWeight: 700,
                    color: "#fff", marginBottom: 3,
                    fontFamily: "var(--font-display)",
                  }}>{s.title}</p>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.42)", lineHeight: 1.6 }}>
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}

            {/* Contact links */}
            <div style={{ marginTop: 8 }}>
              {contactLinks.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  style={{
                    display: "flex", alignItems: "center", gap: 14,
                    padding: "14px 18px", marginBottom: 10,
                    textDecoration: "none",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: 14,
                    transition: "border-color 0.22s ease, background 0.22s ease, transform 0.22s cubic-bezier(0.34,1.56,0.64,1)",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = "rgba(96,165,250,0.35)";
                    e.currentTarget.style.background  = "rgba(37,99,235,0.07)";
                    e.currentTarget.style.transform   = "translateX(4px)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                    e.currentTarget.style.background  = "rgba(255,255,255,0.04)";
                    e.currentTarget.style.transform   = "none";
                  }}
                >
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    background: l.iconBg, color: l.iconColor,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>{l.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.32)", marginBottom: 2 }}>
                      {l.label}
                    </div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>
                      {l.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* CV download */}
            <div style={{
              marginTop: 16, padding: "18px 20px", borderRadius: 14,
              background: "rgba(37,99,235,0.1)",
              border: "1px solid rgba(96,165,250,0.2)",
              display: "flex", alignItems: "center",
              justifyContent: "space-between", gap: 16, flexWrap: "wrap",
            }}>
              <div>
                <p style={{ fontSize: 14, fontWeight: 700, color: "#fff", marginBottom: 2, fontFamily: "var(--font-display)" }}>
                  Download CV
                </p>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>PDF · Updated 2026</p>
              </div>
              <a
                href="/Ibrahim-Mohamed-CV.pdf"
                download
                style={{
                  display: "inline-flex", alignItems: "center", gap: 7,
                  padding: "9px 18px", borderRadius: 50, fontSize: 13,
                  fontWeight: 700, textDecoration: "none", color: "#0F172A",
                  background: "#60A5FA",
                  transition: "transform 0.2s, box-shadow 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 6px 18px rgba(96,165,250,0.45)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                Download ↓
              </a>
            </div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.18 }}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 22, padding: "40px 36px",
            }}
          >
            <h3 style={{
              fontFamily: "var(--font-display)", fontSize: 18,
              fontWeight: 700, color: "#fff", marginBottom: 28,
            }}>Send a Message</h3>

            <form onSubmit={submit}>
              {/* Name + Email row */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
                <div>
                  <label style={{
                    display: "block", fontSize: 11, fontWeight: 600,
                    color: "rgba(255,255,255,0.4)", marginBottom: 7,
                    textTransform: "uppercase", letterSpacing: "0.06em",
                  }}>Name *</label>
                  <input
                    type="text" required placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    style={inputBase}
                    onFocus={e => focusStyle(e.target)}
                    onBlur={e  => blurStyle(e.target)}
                  />
                </div>
                <div>
                  <label style={{
                    display: "block", fontSize: 11, fontWeight: 600,
                    color: "rgba(255,255,255,0.4)", marginBottom: 7,
                    textTransform: "uppercase", letterSpacing: "0.06em",
                  }}>Email *</label>
                  <input
                    type="email" required placeholder="you@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    style={inputBase}
                    onFocus={e => focusStyle(e.target)}
                    onBlur={e  => blurStyle(e.target)}
                  />
                </div>
              </div>

              {/* Message */}
              <div style={{ marginBottom: 22 }}>
                <label style={{
                  display: "block", fontSize: 11, fontWeight: 600,
                  color: "rgba(255,255,255,0.4)", marginBottom: 7,
                  textTransform: "uppercase", letterSpacing: "0.06em",
                }}>Message *</label>
                <textarea
                  required rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  style={{ ...inputBase, resize: "none" }}
                  onFocus={e => focusStyle(e.target)}
                  onBlur={e  => blurStyle(e.target)}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: "100%", fontSize: 14 }}>
                {sent
                  ? <><FiCheck size={16} /> Opening your email client…</>
                  : <><FiSend  size={15} /> Get In Touch</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
