"use client";

import { motion } from "framer-motion";

const EXPERIENCE = [
  {
    role: "Junior Associate Technical Trainer",
    org: "Iamneo.ai",
    period: "Aug 2025 – Present",
    highlight: "Conducting JavaScript/React training sessions, debugging student code, content development for technical modules, corporate training for LTIMindtree professionals.",
    tech: "JavaScript, React, problem-solving/DSA fundamentals",
  },
  {
    role: "MERN Stack Trainee",
    org: "Grow Tech Training (Dr. Reddy's Foundation)",
    period: "May 2025 – Jul 2025",
    highlight: "Intensive hands-on MongoDB, Express.js, React.js, Node.js. Built full-stack CRUD apps with real-time features using WebSockets.",
    tech: "MongoDB, Express.js, React.js, Node.js, WebSockets",
  },
  {
    role: "Full Stack Development Intern",
    org: "Edunet Foundation — TechSaksham (Microsoft & SAP)",
    period: "Feb 2025 – Apr 2025",
    highlight: "Developed full-stack web apps using MERN stack with real-world use cases. RESTful API integration, UI design, deployment, agile team collaboration.",
    tech: "MongoDB, Express.js, React.js, Node.js, REST APIs",
  },
  {
    role: "Content Creator",
    org: "BrightChamps Tech (EdTech Platform)",
    period: "Jan 2025 – Aug 2025",
    highlight: "Created interactive coding content and tutorials on web development for diverse age groups. HTML, CSS, JavaScript, React fundamentals. Collaborated on curriculum quality.",
    tech: "HTML, CSS, JavaScript, React",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full px-6 py-10 sm:py-16 lg:py-20"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow mb-4 text-micro uppercase tracking-[0.3em] text-text-tertiary">
            Professional Experience
          </p>
          <h2 id="experience-heading" className="font-display text-h1 font-semibold leading-[1.05] tracking-[-0.02em] text-text-primary">
            Cinematic Timeline
          </h2>
        </motion.div>

        {/* Experience timeline */}
        <motion.div
          className="mt-14 relative"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border-glass" aria-hidden="true" />

          <div className="space-y-10 pl-12 sm:pl-16">
            {EXPERIENCE.map((exp, index) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-[-12px] top-1 w-6 h-6 rounded-full bg-accent border-4 border-bg-void z-10"
                  aria-hidden="true"
                />
                {/* Date label */}
                <p className="text-micro font-medium text-accent mb-1">{exp.period}</p>
                {/* Card */}
                <div className="glass-panel p-5 sm:p-6">
                  <h3 className="font-display text-h3 font-medium text-text-primary mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-body text-text-secondary mb-1">{exp.org}</p>
                  <p className="text-body text-text-secondary mb-2">{exp.highlight}</p>
                  <p className="text-sm font-medium text-accent">{exp.tech}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .glass-panel {
          background: var(--bg-glass);
          border: 1px solid var(--border-glass);
          backdrop-filter: blur(20px) saturate(140%);
          border-radius: var(--radius-lg);
        }
        .eyebrow {
          font-family: var(--font-mono);
        }
      `}</style>
    </section>
  );
}