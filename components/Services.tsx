"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiCode, FiLayout, FiServer, FiGrid, FiSmartphone, FiTool, FiArrowRight } from "react-icons/fi";

const services = [
  {
    icon: <FiCode size={22} />,
    iconBg: "#EFF6FF", iconColor: "#2563EB",
    title: "Full Stack Web Development",
    desc: "End-to-end web applications using modern technologies. From database architecture to polished UI — shipped and working.",
  },
  {
    icon: <FiLayout size={22} />,
    iconBg: "#FFF7ED", iconColor: "#EA580C",
    title: "Frontend Development",
    desc: "Responsive, performant, beautiful interfaces. Pixel-perfect across every screen size — built mobile-first.",
  },
  {
    icon: <FiServer size={22} />,
    iconBg: "#F0FDF4", iconColor: "#16A34A",
    title: "Backend Development",
    desc: "Scalable REST APIs and robust server-side solutions. Clean architecture, solid security, real performance.",
  },
  {
    icon: <FiGrid size={22} />,
    iconBg: "#FFFBEB", iconColor: "#D97706",
    title: "Dashboard Development",
    desc: "Powerful admin panels and data dashboards with meaningful data visualization and smooth UX.",
  },
  {
    icon: <FiSmartphone size={22} />,
    iconBg: "#EFF6FF", iconColor: "#2563EB",
    title: "Responsive Web Design",
    desc: "Websites that look and feel right on mobile, tablet, and desktop — built to impress on every device.",
  },
  {
    icon: <FiTool size={22} />,
    iconBg: "#FFF1F2", iconColor: "#E11D48",
    title: "Maintenance & Support",
    desc: "Bug fixing, updates, and ongoing support. I keep your project running cleanly and performing well.",
  },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" ref={ref} style={{ background: "var(--white)", padding: "112px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        {/* Header */}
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
              <span className="eyebrow-dot" /> What I Do
            </div>
            <h2 className="section-h">
              Services I{" "}
              <em style={{ color: "#2563EB", fontStyle: "italic" }}>Provide</em>
              <span style={{
                display: "inline-block", marginLeft: 10,
                width: 40, height: 3, verticalAlign: "middle",
                background: "linear-gradient(90deg, #2563EB, #60A5FA)",
                borderRadius: 2,
              }} />
            </h2>
          </div>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="learn-more"
            style={{ fontSize: 13 }}
          >
            View All Services <FiArrowRight size={13} />
          </button>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 192px), 1fr))",
          gap: 18,
        }}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.065 }}
              className="card-white"
              style={{ padding: "28px 22px", cursor: "default" }}
            >
              {/* Icon box */}
              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: s.iconBg, color: s.iconColor,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginBottom: 18,
                boxShadow: `0 0 0 1px ${s.iconBg}`,
              }}>
                {s.icon}
              </div>

              <h3 style={{
                fontFamily: "var(--font-display)", fontSize: 15,
                fontWeight: 700, color: "#0F172A",
                marginBottom: 10, lineHeight: 1.35,
              }}>{s.title}</h3>

              <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.72, marginBottom: 18 }}>
                {s.desc}
              </p>

              <button className="learn-more">
                Learn more <FiArrowRight size={12} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
