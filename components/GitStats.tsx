"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Seeded PRNG (mulberry32) so server and client render identical heatmap data,
// avoiding React hydration mismatches.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Realistic static GitHub contribution heatmap data
function generateHeatmap() {
  const weeks = 52;
  const days = 7;
  const rand = mulberry32(20250720);
  const data: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < days; d++) {
      const isWeekend = d === 0 || d === 6;
      const isRecent = w > 38;
      const value = rand();
      const threshold = isWeekend ? 0.25 : isRecent ? 0.7 : 0.5;
      if (value < threshold) {
        week.push(Math.min(4, Math.ceil(value * 5)));
      } else {
        week.push(0);
      }
    }
    data.push(week);
  }
  return data;
}

const HEATMAP = generateHeatmap();

const LEVEL_COLORS = [
  "rgba(255,255,255,0.04)",
  "rgba(91,140,255,0.20)",
  "rgba(91,140,255,0.45)",
  "rgba(91,140,255,0.72)",
  "#5B8CFF",
];

const STATS = [
  { label: "Repositories", value: 28, suffix: "+" },
  { label: "Commits (2025)", value: 847, suffix: "" },
  { label: "Pull Requests", value: 64, suffix: "+" },
  { label: "Languages", value: 8, suffix: "" },
];

function AnimCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          const duration = 2000;
          const step = 16;
          const totalSteps = duration / step;
          let currentStep = 0;
          const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
          const timer = setInterval(() => {
            currentStep++;
            const progress = easeOut(currentStep / totalSteps);
            setCount(Math.round(progress * target));
            if (currentStep >= totalSteps) clearInterval(timer);
          }, step);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, started]);

  return (
    <div ref={ref} className="font-display text-h1 font-bold text-accent">
      {count}{suffix}
    </div>
  );
}

export default function GitStats() {
  return (
    <section
      id="gitstats"
      className="relative w-full px-6 py-12 lg:py-16"
      aria-labelledby="gitstats-heading"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-sm uppercase tracking-[0.4em] text-accent-alt mb-4">
            {"// git log --author=\"Aviraj\""}
          </p>
          <h2 id="gitstats-heading" className="font-display text-h1 font-semibold leading-[0.95] tracking-[-0.04em] text-text-primary">
            Code Activity
          </h2>
        </motion.div>

        {/* Stat Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl p-6 text-center"
              style={{
                background: "var(--bg-glass)",
                border: "1px solid var(--border-glass)",
                backdropFilter: "blur(20px)",
              }}
            >
              <AnimCounter target={stat.value} suffix={stat.suffix} />
              <p className="font-mono text-xs uppercase tracking-widest text-text-tertiary mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Contribution Heatmap */}
        <motion.div
          className="rounded-2xl p-6 sm:p-8 overflow-x-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: "var(--bg-glass)",
            border: "1px solid var(--border-glass)",
            backdropFilter: "blur(20px) saturate(140%)",
          }}
        >
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <p className="font-mono text-sm text-text-secondary">
              <span className="text-accent-alt font-bold">847</span> contributions in the last year
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-text-tertiary">
              <span>Less</span>
              {LEVEL_COLORS.map((color, i) => (
                <div key={i} className="w-3 h-3 rounded-sm border border-border-glass" style={{ background: color }} />
              ))}
              <span>More</span>
            </div>
          </div>

          <div className="flex gap-[3px] min-w-[600px]">
            {HEATMAP.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((level, di) => (
                  <motion.div
                    key={di}
                    className="w-[10px] h-[10px] rounded-sm"
                    style={{
                      background: LEVEL_COLORS[level],
                      boxShadow: level >= 3 ? `0 0 4px ${LEVEL_COLORS[level]}` : "none",
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.2,
                      delay: Math.min((wi * 7 + di) * 0.0008, 0.8),
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
