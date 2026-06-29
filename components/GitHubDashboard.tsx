"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiStar, FiGitBranch, FiExternalLink, FiCode } from "react-icons/fi";

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}
interface Stats {
  public_repos: number;
  followers: number;
  following: number;
}

const langColors: Record<string, { bg: string; color: string }> = {
  JavaScript: { bg: "#FEFCE8", color: "#A16207" },
  TypeScript: { bg: "#EFF6FF", color: "#1D4ED8" },
  HTML:       { bg: "#FFF1F2", color: "#BE123C" },
  CSS:        { bg: "#FAF5FF", color: "#7E22CE" },
  PHP:        { bg: "#FAF5FF", color: "#6D28D9" },
  "C++":      { bg: "#EFF6FF", color: "#1E40AF" },
  Blade:      { bg: "#FFF1F2", color: "#9F1239" },
};

export default function GitHubDashboard() {
  const ref    = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [stats,   setStats]   = useState<Stats | null>(null);
  const [repos,   setRepos]   = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!inView) return;
    Promise.all([
      fetch("https://api.github.com/users/Ibrahim-mohamed9"),
      fetch("https://api.github.com/users/Ibrahim-mohamed9/repos?sort=updated&per_page=4"),
    ])
      .then(async ([u, r]) => {
        if (u.ok) setStats(await u.json());
        if (r.ok) setRepos(await r.json());
      })
      .catch(() => {
        setStats({ public_repos: 2, followers: 1, following: 2 });
        setRepos([
          {
            name: "E-Sport-system",
            description: "ZU E-Sports Tournament Management System — HTML/CSS/JS + Node.js + MySQL",
            html_url: "https://github.com/Ibrahim-mohamed9/E-Sport-system",
            stargazers_count: 0, forks_count: 0, language: "HTML",
          },
          {
            name: "Nti-Tasks",
            description: "NTI Full Stack program assignments — PHP, Laravel, Postman",
            html_url: "https://github.com/Ibrahim-mohamed9/Nti-Tasks",
            stargazers_count: 0, forks_count: 0, language: "PHP",
          },
        ]);
      })
      .finally(() => setLoading(false));
  }, [inView]);

  const statCards = [
    { icon: <FiCode   size={16} />, label: "Repos",         value: stats?.public_repos },
    { icon: <FiGithub size={16} />, label: "Followers",     value: stats?.followers    },
    { icon: <FiStar   size={16} />, label: "Following",     value: stats?.following    },
    { icon: <FiGitBranch size={16} />, label: "Commits '26", value: "22+"             },
  ];

  return (
    <section id="github" ref={ref} style={{ background: "var(--white)", padding: "112px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
          style={{
            display: "flex", flexWrap: "wrap",
            alignItems: "flex-end", justifyContent: "space-between",
            gap: 20, marginBottom: 48,
          }}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: 12 }}>
              <span className="eyebrow-dot" /> Open Source
            </div>
            <h2 className="section-h">
              Code on <span style={{ color: "#2563EB" }}>GitHub.</span>
            </h2>
          </div>
          <a
            href="https://github.com/Ibrahim-mohamed9"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ fontSize: 13 }}
          >
            <FiGithub size={15} /> View Profile <FiExternalLink size={12} />
          </a>
        </motion.div>

        {/* Stat badges */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 36 }}
        >
          {statCards.map(s => (
            <div
              key={s.label}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "14px 20px",
                background: "var(--slate-50)",
                border: "1px solid var(--slate-200)",
                borderRadius: 14,
                minWidth: 120,
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = "rgba(37,99,235,0.3)";
                e.currentTarget.style.boxShadow  = "0 4px 16px rgba(37,99,235,0.08)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = "var(--slate-200)";
                e.currentTarget.style.boxShadow  = "none";
              }}
            >
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: "#EFF6FF", color: "#2563EB",
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>{s.icon}</div>
              <div>
                <div style={{
                  fontSize: "1.3rem", fontWeight: 800,
                  color: "#0F172A",
                  fontFamily: "var(--font-display)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}>
                  {loading ? "—" : s.value}
                </div>
                <div style={{
                  fontSize: 11, color: "#94A3B8",
                  textTransform: "uppercase", letterSpacing: "0.06em",
                  fontFamily: "var(--font-mono)",
                }}>{s.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Repo cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
          gap: 16,
        }}>
          {loading
            ? [0, 1].map(i => (
                <div key={i} className="skeleton" style={{ height: 130 }} />
              ))
            : repos.map((repo, i) => {
                const lang = langColors[repo.language ?? ""] ?? { bg: "#F1F5F9", color: "#475569" };
                return (
                  <motion.a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.07 }}
                    className="card-white"
                    style={{
                      padding: "22px", display: "block",
                      textDecoration: "none",
                    }}
                  >
                    <div style={{
                      display: "flex", justifyContent: "space-between",
                      alignItems: "flex-start", marginBottom: 10,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 8,
                          background: "#F8FAFC", border: "1px solid #E2E8F0",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <FiGithub size={14} style={{ color: "#64748B" }} />
                        </div>
                        <span style={{
                          fontSize: 14, fontWeight: 700,
                          color: "#2563EB",
                          fontFamily: "var(--font-display)",
                        }}>{repo.name}</span>
                      </div>
                      <FiExternalLink size={13} style={{ color: "#CBD5E1", marginTop: 2 }} />
                    </div>

                    {repo.description && (
                      <p style={{
                        fontSize: 13, color: "#64748B",
                        lineHeight: 1.65, marginBottom: 14,
                      }} className="line-clamp-2">
                        {repo.description}
                      </p>
                    )}

                    <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 12, color: "#94A3B8" }}>
                      {repo.language && (
                        <span style={{
                          display: "inline-flex", alignItems: "center", gap: 5,
                          padding: "3px 9px", borderRadius: 20,
                          background: lang.bg, color: lang.color,
                          fontWeight: 600, fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          border: `1px solid ${lang.color}20`,
                        }}>
                          <span style={{ width: 7, height: 7, borderRadius: "50%", background: lang.color }} />
                          {repo.language}
                        </span>
                      )}
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <FiStar size={11} /> {repo.stargazers_count}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <FiGitBranch size={11} /> {repo.forks_count}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
        </div>
      </div>
    </section>
  );
}
