"use client";

import { motion } from "framer-motion";

const SKILL_CATEGORIES = [
  {
    name: "Frontend",
    color: "#5B8CFF",
    icon: "⚛",
    skills: [
      { name: "React.js / Next.js", level: 90 },
      { name: "HTML / CSS / Tailwind", level: 92 },
      { name: "TypeScript", level: 78 },
      { name: "Framer Motion", level: 75 },
    ],
  },
  {
    name: "Backend",
    color: "#7CF5D0",
    icon: "⚙",
    skills: [
      { name: "Node.js / Express.js", level: 85 },
      { name: "REST API Design", level: 88 },
      { name: "JWT / Auth", level: 80 },
      { name: "WebSockets", level: 70 },
    ],
  },
  {
    name: "Database",
    color: "#5B8CFF",
    icon: "🗄",
    skills: [
      { name: "MongoDB / Mongoose", level: 85 },
      { name: "Data Modelling", level: 78 },
    ],
  },
  {
    name: "Languages",
    color: "#7CF5D0",
    icon: "</>",
    skills: [
      { name: "JavaScript (ES2023+)", level: 90 },
      { name: "Python", level: 72 },
      { name: "C / C++", level: 65 },
    ],
  },
  {
    name: "Tools & DevOps",
    color: "#5B8CFF",
    icon: "🛠",
    skills: [
      { name: "Git / GitHub", level: 88 },
      { name: "Postman / API Testing", level: 85 },
      { name: "Figma / UX Design", level: 72 },
      { name: "Vite / Webpack", level: 70 },
    ],
  },
  {
    name: "Specializations",
    color: "#7CF5D0",
    icon: "★",
    skills: [
      { name: "Technical Training", level: 90 },
      { name: "Cybersecurity (NPTEL)", level: 60 },
      { name: "AI/ML (M.Tech VIT)", level: 55 },
    ],
  },
];

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-sm text-text-secondary">{name}</span>
        <span className="font-mono text-xs text-text-tertiary">{level}%</span>
      </div>
      <div
        className="w-full h-1 rounded-full overflow-hidden"
        style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)" }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, ${color === "#5B8CFF" ? "#7CF5D0" : "#5B8CFF"})`,
            boxShadow: `0 0 8px ${color}80`,
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full px-6 py-12 lg:py-16"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-accent mb-4">
            &gt;_ tech.stack
          </p>
          <h2 id="skills-heading" className="font-display text-h1 font-semibold leading-[0.95] tracking-[-0.04em] text-text-primary">
            Skill Matrix
          </h2>
        </motion.div>

        {/* Skill Grid — 3 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((cat, catIndex) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: catIndex * 0.08 }}
              className="rounded-2xl p-6"
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-glass)",
                backdropFilter: "blur(20px) saturate(140%)",
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <span
                  className="w-10 h-10 flex items-center justify-center rounded-lg font-mono text-sm font-bold"
                  style={{
                    background: `${cat.color}20`,
                    color: cat.color,
                    border: `1px solid ${cat.color}40`,
                  }}
                >
                  {cat.icon}
                </span>
                <h3 className="font-display text-h3 font-medium" style={{ color: cat.color }}>
                  {cat.name}
                </h3>
              </div>

              {/* Skill bars */}
              {cat.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  delay={catIndex * 0.08 + skillIndex * 0.1}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}