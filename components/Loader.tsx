"use client";

import { useProgress } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { useIntro } from "@/components/IntroContext";

export default function Loader() {
  const { progress } = useProgress();
  const [loading, setLoading] = useState(true);
  const { setLoaderDone } = useIntro();

  // Mouse parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  // Grid parallax (defined unconditionally)
  const gridInitialX = useMotionValue(0);
  const gridInitialY = useMotionValue(0);
  const gridX = useSpring(gridInitialX, { stiffness: 20, damping: 15 });
  const gridY = useSpring(gridInitialY, { stiffness: 20, damping: 15 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) / cx); // -1 to 1
      mouseY.set((e.clientY - cy) / cy); // -1 to 1
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const minLoadTime = new Promise<void>((resolve) => setTimeout(resolve, 2800));
    let done = false;
    const check = async () => {
      await minLoadTime;
      done = true;
      if (progress >= 100) setLoading(false);
    };
    check();
    return () => { done = true; };
  }, [progress]);

  useEffect(() => {
    if (progress >= 100) {
      // Extra guard: if minLoadTime already passed
      const t = setTimeout(() => setLoading(false), 100);
      return () => clearTimeout(t);
    }
  }, [progress]);

  return (
    <AnimatePresence onExitComplete={() => setLoaderDone(true)}>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06, filter: "blur(24px)" }}
          transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
          style={{ background: "var(--bg-void)" }}
        >
          {/* ── Parallax Layer 1: far grid (slow) ── */}
          <motion.div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              x: gridX,
              backgroundImage:
                "linear-gradient(to right, var(--border-glass) 1px, transparent 1px), linear-gradient(to bottom, var(--border-glass) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              translateX: springX.get() ? `${springX.get() * -15}px` : 0,
              translateY: springY.get() ? `${springY.get() * -15}px` : 0,
            }}
          />

          {/* ── Parallax Layer 2: mid glow orbs ── */}
          <motion.div
            className="pointer-events-none absolute rounded-full"
            style={{
              width: 400,
              height: 400,
              background: "radial-gradient(circle, rgba(91,140,255,0.12) 0%, transparent 70%)",
              x: springX,
              y: springY,
              translateX: `calc(-50% + ${springX.get() * -30}px)`,
              translateY: `calc(-50% + ${springY.get() * -30}px)`,
              left: "50%",
              top: "50%",
            }}
          />
          <motion.div
            className="pointer-events-none absolute rounded-full"
            style={{
              width: 300,
              height: 300,
              background: "radial-gradient(circle, rgba(124,245,208,0.08) 0%, transparent 70%)",
              left: "30%",
              top: "60%",
            }}
            animate={{
              x: [0, 20, 0],
              y: [0, -15, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* ── Parallax Layer 3: rings (mid speed) ── */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-10"
            style={{
              translateX: `${springX.get() * -20}px`,
              translateY: `${springY.get() * -20}px`,
            }}
          >
            <div className="relative flex items-center justify-center">
              {/* Outer ring */}
              <motion.div
                className="absolute rounded-full border border-border-glass"
                style={{ width: 180, height: 180 }}
                animate={{ rotate: 360, scale: [1, 1.04, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
              />
              {/* Mid ring — accent-alt */}
              <motion.div
                className="absolute rounded-full border-b-2 border-l-2"
                style={{ width: 136, height: 136, borderColor: "var(--accent-alt)", opacity: 0.8 }}
                animate={{ rotate: -360 }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              />
              {/* Inner ring — accent */}
              <motion.div
                className="absolute rounded-full border-t-2 border-r-2"
                style={{
                  width: 96,
                  height: 96,
                  borderColor: "var(--accent)",
                  boxShadow: "0 0 24px var(--accent-soft)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Progress number — plain accent color, no gradient */}
              <motion.div
                className="font-display text-h3 font-semibold text-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {Math.floor(progress)}<span className="text-text-tertiary text-sm">%</span>
              </motion.div>
            </div>

            {/* Text block */}
            <div className="flex flex-col items-center gap-2">
              <motion.p
                className="font-mono text-xs uppercase tracking-[0.4em] text-accent-alt"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.7 }}
              >
                System Boot
              </motion.p>
              <motion.p
                className="font-mono text-sm text-text-secondary"
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.7 }}
              >
                Initializing WebGL Environment…
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
