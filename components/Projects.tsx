"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const PROJECTS = [
  {
    title: "CodeQuad",
    tagline: "AI-Powered Code Collaboration Platform with Drawing-to-Code",
    features: [
      "API generation",
      "Project file management",
      "Drawing-based wireframe-to-code conversion",
      "Real-time team collaboration",
      "Syntax highlighting",
    ],
    tech: "TypeScript, React, Node.js, MongoDB, WebSocket",
    github: "https://github.com/Aviraj0714/CodeQuad",
    live: "",
    note: "Patent published based on platform's core innovation",
  },
  {
    title: "Propertease",
    tagline: "Real Estate Listing Platform",
    features: [
      "Dynamic search with filters",
      "Map integration",
      "User authentication",
      "Performance-optimized across devices",
    ],
    tech: "MongoDB, Express.js, React.js, Node.js",
    github: "https://github.com/Aviraj0714/propertease",
    live: "",
  },
  {
    title: "VisionTalk",
    tagline: "Real-Time Secure Video Conferencing",
    features: [
      "Group calling with smart user status",
      "Animated UI with Framer Motion",
      "Next.js App Router + Tailwind CSS",
    ],
    tech: "Next.js, Tailwind CSS, Stream API, Framer Motion",
    github: "https://github.com/Aviraj0714/visiontalk",
    live: "",
  },
  {
    title: "Hotel Website",
    tagline: "Responsive hotel website template",
    features: [
      "Responsive design with CSS Grid & Flexbox",
      "Modern card-based layout",
      "Interactive navigation",
    ],
    tech: "HTML, CSS, JavaScript",
    github: "https://github.com/Aviraj0714/hotel-website",
    live: "",
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="projects"
      className="relative w-full px-6 py-12 lg:py-16"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-4xl" ref={containerRef}>
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="eyebrow mb-6 text-sm uppercase tracking-[0.4em] text-accent-alt">
            Selected Work
          </p>
          <h2 id="projects-heading" className="font-display text-hero font-semibold leading-[0.9] tracking-[-0.04em] text-text-primary mb-8">
            Featured <br/> Projects
          </h2>
        </motion.div>

        {/* Stacked Cards Layout */}
        <div className="relative flex flex-col gap-8 pb-32">
          {PROJECTS.map((project, index) => {
            // Calculate a slight scale down based on index for the 3D depth effect
            const scaleOffset = 1 - index * 0.05;
            // Calculate top offset so they stack nicely
            const topOffset = `calc(15vh + ${index * 30}px)`;

            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-20%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="sticky w-full"
                style={{ top: topOffset }}
              >
                <div
                  className="glass-panel p-8 sm:p-12 shadow-2xl flex flex-col justify-between min-h-[40vh]"
                  style={{
                    background: "var(--bg-elevated)", // Opaque enough to hide cards underneath
                    border: "1px solid var(--border-glass)",
                    borderRadius: "var(--radius-lg)",
                    transformOrigin: "top center",
                  }}
                >
                  <div>
                    <h3 className="font-display text-h2 font-medium text-text-primary mb-4">
                      {project.title}
                    </h3>
                    
                    {project.note && (
                      <div className="inline-block mb-6 px-3 py-1 text-xs font-mono uppercase tracking-widest rounded-full border border-accent text-accent shadow-[0_0_12px_var(--accent-soft)]">
                        {project.note}
                      </div>
                    )}
                    
                    <p className="text-body-lg text-text-secondary mb-6 max-w-2xl">
                      {project.tagline}
                    </p>
                    
                    <ul className="mb-8 flex flex-wrap gap-2 max-w-2xl">
                      {project.features.map(feature => (
                        <li key={feature} className="px-3 py-1 text-sm bg-bg-glass border border-border-glass rounded-full text-text-tertiary">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-8 border-t border-border-glass">
                    <div>
                      <p className="text-micro uppercase tracking-widest text-text-tertiary mb-2">Tech Stack</p>
                      <p className="text-sm font-medium text-accent-alt">{project.tech}</p>
                    </div>
                    
                    <div className="flex gap-4">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--secondary"
                          data-cursor="ring"
                        >
                          Source Code
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--primary"
                          data-cursor="ring"
                        >
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}