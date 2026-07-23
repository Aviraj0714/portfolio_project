"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const IDENTITY = "I build things, then I teach people how they work.";

const TIMELINE = [
  {
    label: "2021–2025",
    title: "B.Tech Computer Science",
    org: "SAGE University, Indore",
    detail: "7.9 CGPA. First pull toward web development — JavaScript, C/C++, Python foundation.",
    color: "var(--accent)",
  },
  {
    label: "Feb–Apr 2025",
    title: "Full Stack Development Intern",
    org: "Edunet Foundation — TechSaksham (Microsoft & SAP)",
    detail: "MERN stack, RESTful API integration, UI design, deployment, agile practices.",
    color: "var(--accent-alt)",
  },
  {
    label: "May–Jul 2025",
    title: "MERN Stack Trainee",
    org: "Grow Tech Training (Dr. Reddy's Foundation)",
    detail: "Intensive MongoDB, Express.js, React.js, Node.js. Full-stack CRUD apps with WebSockets.",
    color: "var(--accent)",
  },
  {
    label: "Jan–Aug 2025",
    title: "Content Creator",
    org: "BrightChamps Tech",
    detail: "Coding tutorials on HTML, CSS, JavaScript, React for diverse age groups.",
    color: "var(--accent-alt)",
  },
  {
    label: "Aug 2025–Present",
    title: "Junior Associate Technical Trainer",
    org: "Iamneo.ai",
    detail: "Training JS, React, problem-solving. Corporate training for LTIMindtree professionals.",
    color: "var(--accent)",
  },
  {
    label: "Feb 2026–Present",
    title: "M.Tech AI & Machine Learning",
    org: "VIT Vellore",
    detail: "Layering AI/ML on top of full-stack foundation. Building smarter developer tools.",
    color: "var(--accent-alt)",
  },
];

const CODE_LINES = [
  { tokens: [{ t: "const", c: "#7CF5D0" }, { t: " Aviraj", c: "#F5F5F7" }, { t: " = {", c: "#9A9AA2" }] },
  { tokens: [{ t: "  name:", c: "#5B8CFF" }, { t: ' "Aviraj Bhaliya"', c: "#7CF5D0" }, { t: ",", c: "#9A9AA2" }] },
  { tokens: [{ t: "  role:", c: "#5B8CFF" }, { t: ' "Full Stack Dev & Trainer"', c: "#7CF5D0" }, { t: ",", c: "#9A9AA2" }] },
  { tokens: [{ t: "  stack:", c: "#5B8CFF" }, { t: " [", c: "#9A9AA2" }] },
  { tokens: [{ t: '    "React"', c: "#7CF5D0" }, { t: ", ", c: "#9A9AA2" }, { t: '"Node.js"', c: "#7CF5D0" }, { t: ",", c: "#9A9AA2" }] },
  { tokens: [{ t: '    "MongoDB"', c: "#7CF5D0" }, { t: ", ", c: "#9A9AA2" }, { t: '"TypeScript"', c: "#7CF5D0" }] },
  { tokens: [{ t: "  ],", c: "#9A9AA2" }] },
  { tokens: [{ t: "  location:", c: "#5B8CFF" }, { t: ' "Indore, IN"', c: "#7CF5D0" }, { t: ",", c: "#9A9AA2" }] },
  { tokens: [{ t: "  status:", c: "#5B8CFF" }, { t: ' "Open to work"', c: "#28CA41" }, { t: ",", c: "#9A9AA2" }] },
  { tokens: [{ t: "  passion:", c: "#5B8CFF" }, { t: ' "Build & Teach"', c: "#7CF5D0" }] },
  { tokens: [{ t: "};", c: "#9A9AA2" }] },
];

function TypedCode() {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= CODE_LINES.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 180);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="rounded-xl overflow-hidden sticky top-24 h-fit"
      style={{ border: "1px solid var(--border-glass)", backdropFilter: "blur(20px)" }}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border-glass" style={{ background: "rgba(11,12,15,0.95)" }}>
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28CA41]" />
        <span className="ml-auto font-mono text-xs text-text-tertiary">profile.ts</span>
      </div>
      {/* Code body */}
      <div className="p-5 font-mono text-sm leading-7" style={{ background: "rgba(5,5,6,0.95)" }}>
        {/* Line numbers + code */}
        {CODE_LINES.slice(0, visibleLines).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-4"
          >
            <span className="select-none text-text-tertiary w-5 text-right shrink-0">{i + 1}</span>
            <span>
              {line.tokens.map((tok, j) => (
                <span key={j} style={{ color: tok.c }}>{tok.t}</span>
              ))}
            </span>
          </motion.div>
        ))}
        {/* Blinking cursor at current line */}
        {visibleLines < CODE_LINES.length && (
          <div className="flex gap-4">
            <span className="select-none text-text-tertiary w-5 text-right shrink-0">{visibleLines + 1}</span>
            <span className="inline-block w-2 h-4 bg-accent animate-pulse mt-1" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full px-6 py-12 lg:py-16"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-accent-alt mb-4">
            // about.me
          </p>
          <h2 id="about-heading" className="font-display text-h1 font-semibold leading-[1.05] tracking-[-0.02em] text-text-primary mb-6">
            The Journey
          </h2>
          <blockquote className="max-w-2xl text-body-lg text-text-secondary border-l-2 border-accent pl-6 italic">
            &ldquo;{IDENTITY}&rdquo;
          </blockquote>
        </motion.div>

        {/* Asymmetric 2-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Timeline (7 cols) */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Vertical glow line */}
              <div
                className="absolute left-4 top-0 bottom-0 w-px"
                style={{ background: "linear-gradient(to bottom, var(--accent), var(--accent-alt), transparent)" }}
                aria-hidden="true"
              />

              <div className="space-y-8 pl-12">
                {TIMELINE.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.07 }}
                    className="relative group"
                  >
                    {/* Glowing timeline dot */}
                    <div
                      className="absolute -left-[2.25rem] top-1 w-4 h-4 rounded-full z-10 shadow-lg"
                      style={{ background: item.color, boxShadow: `0 0 12px ${item.color}` }}
                      aria-hidden="true"
                    />
                    {/* Card */}
                    <div
                      className="p-5 rounded-2xl transition-all duration-300 group-hover:border-opacity-50"
                      style={{
                        background: "var(--bg-glass)",
                        border: "1px solid var(--border-glass)",
                        backdropFilter: "blur(20px) saturate(140%)",
                        borderRadius: "var(--radius-md)",
                      }}
                    >
                      <p className="font-mono text-xs tracking-widest mb-1" style={{ color: item.color }}>{item.label}</p>
                      <h3 className="font-display text-h3 font-medium text-text-primary mb-1">{item.title}</h3>
                      <p className="text-sm text-text-tertiary mb-2">{item.org}</p>
                      <p className="text-sm text-text-secondary leading-relaxed">{item.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Typed Code Block (5 cols) */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <TypedCode />
          </motion.div>
        </div>
      </div>
    </section>
  );
}