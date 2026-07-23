"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useIntro } from "@/components/IntroContext";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Technical Trainer",
  "React Developer",
  "Content Creator",
];

const BOOT_LINES = [
  { text: "$ ./init-portfolio.sh", delay: 0 },
  { text: "> Connecting to Aviraj's universe...", delay: 400 },
  { text: "> npm install skills --save", delay: 900 },
  { text: "  ✓ javascript@latest", delay: 1300 },
  { text: "  ✓ react@19.2.4", delay: 1600 },
  { text: "  ✓ node@latest", delay: 1900 },
  { text: "> process.env.MODE = 'creative'", delay: 2300 },
  { text: "> Portfolio ready. Press ↓ to explore.", delay: 2800 },
];

const RESUME_URL = "/resume/Aviraj_Bhaliya_CV.pdf";
const GITHUB_URL = "https://github.com/Aviraj0714";

function TerminalBoot({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);

  useEffect(() => {
    BOOT_LINES.forEach((line, i) => {
      setTimeout(() => {
        setVisibleLines((prev) => [...prev, i]);
        if (i === BOOT_LINES.length - 1) {
          setTimeout(onComplete, 400);
        }
      }, line.delay + 300); // offset after loader fades
    });
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
      className="w-full max-w-xl rounded-lg overflow-hidden"
      style={{
        background: "rgba(11,12,15,0.9)",
        border: "1px solid var(--border-glass)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* macOS window chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border-glass">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28CA41]" />
        <span className="ml-auto font-mono text-xs text-text-tertiary">~/portfolio — bash</span>
      </div>
      {/* Terminal output */}
      <div className="px-5 py-4 font-mono text-sm leading-7 min-h-[160px]">
        {BOOT_LINES.map((line, i) => (
          <AnimatePresence key={i}>
            {visibleLines.includes(i) && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className={
                  line.text.startsWith("$")
                    ? "text-accent-alt"
                    : line.text.startsWith(">")
                    ? "text-text-secondary"
                    : line.text.startsWith("  ✓")
                    ? "text-[#28CA41]"
                    : "text-text-tertiary"
                }
              >
                {line.text}
              </motion.div>
            )}
          </AnimatePresence>
        ))}
        {/* Blinking cursor */}
        <span className="inline-block w-2 h-4 bg-accent ml-1 animate-pulse" />
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [showHero, setShowHero] = useState(false);
  const [bootDone, setBootDone] = useState(false);
  const [flash, setFlash] = useState(false);
  const { loaderDone } = useIntro();

  // ── 3D mouse parallax for the hero content ──
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-1, 1], [8, -8]), {
    stiffness: 80,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-10, 10]), {
    stiffness: 80,
    damping: 18,
  });
  const px = useSpring(useTransform(mx, [-1, 1], [-18, 18]), {
    stiffness: 60,
    damping: 20,
  });
  const py = useSpring(useTransform(my, [-1, 1], [-14, 14]), {
    stiffness: 60,
    damping: 20,
  });

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  // When the bash boot finishes: flash, unmount the bash, then reveal hero.
  const handleBootComplete = () => {
    setBootDone(true);
    setFlash(true);
    window.setTimeout(() => {
      setFlash(false);
      setShowHero(true);
    }, 520);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      {/* Transition flash between boot and hero reveal */}
      <AnimatePresence>
        {flash && (
          <motion.div
            key="flash"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none fixed inset-0 z-40"
            style={{
              background:
                "radial-gradient(circle at center, var(--accent) 0%, transparent 60%)",
              mixBlendMode: "screen",
            }}
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col items-center w-full max-w-4xl">
        {/* Boot sequence — only while loading is done and bash not finished */}
        <AnimatePresence>
          {!bootDone && loaderDone && (
            <TerminalBoot onComplete={handleBootComplete} />
          )}
        </AnimatePresence>

        {/* Hero content — appears after the boot + flash, hidden until then */}
        <AnimatePresence>
          {showHero && (
            /* Outer wrapper = 3D mouse parallax (perspective tilt + drift) */
            <motion.div
              key="hero-parallax"
              className="flex flex-col items-center"
              style={{
                rotateX,
                rotateY,
                x: px,
                y: py,
                transformPerspective: 1000,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Inner wrapper = entrance reveal animation */}
              <motion.div
                key="hero-content"
                initial={{ opacity: 0, y: 30, filter: "blur(16px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                <motion.p
                  className="eyebrow mb-6 text-sm uppercase tracking-[0.4em] text-accent-alt font-mono"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  Hello, World. I&apos;m
                </motion.p>

                <motion.h1
                  className="font-display text-hero font-bold leading-[0.9] tracking-[-0.04em] text-text-primary"
                  initial={{ opacity: 0, scale: 1.08, filter: "blur(16px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                  Aviraj
                  <br />
                  Bhaliya
                </motion.h1>

                {/* Rotating role */}
                <div className="mt-8 h-[1.5em] overflow-hidden text-h2 font-medium text-text-primary">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLES[roleIndex]}
                      initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                      className="inline-block text-accent"
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <motion.p
                  className="mt-6 max-w-xl text-body-lg text-text-secondary"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.4 }}
                >
                  I build full-stack MERN applications and train the next generation of developers at{" "}
                  <span className="text-accent">Iamneo.ai</span>.
                </motion.p>

                <motion.div
                  className="mt-12 flex flex-wrap items-center justify-center gap-6"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <a href="#about" className="btn btn--primary px-8 py-4 text-lg" data-cursor="ring">
                    Explore Journey <span aria-hidden="true">↓</span>
                  </a>
                  <a href={RESUME_URL} className="btn btn--secondary px-8 py-4 text-lg" data-cursor="ring" target="_blank" rel="noopener noreferrer">
                    Resume
                  </a>
                  <a href={GITHUB_URL} className="btn btn--secondary px-8 py-4 text-lg" data-cursor="ring" target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
