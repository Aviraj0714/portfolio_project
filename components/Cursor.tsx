"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only enable on fine pointer devices (desktops)
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    const dot = cursorRef.current;
    if (!dot) return;

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    
    // Set initial position immediately to avoid flashing at top-left
    dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    dot.style.opacity = "1";

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      });
    };

    const overInteractive = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      // Triggers ring expansion on links, buttons, or custom cursor rings
      if (t.closest("a, button, [data-cursor='ring']")) {
        dot.classList.add("is-ring");
      }
    };
    
    const outInteractive = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [data-cursor='ring']")) {
        dot.classList.remove("is-ring");
      }
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", overInteractive);
    document.addEventListener("mouseout", outInteractive);
    document.documentElement.classList.add("has-custom-cursor");

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", overInteractive);
      document.removeEventListener("mouseout", outInteractive);
      document.documentElement.classList.remove("has-custom-cursor");
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={cursorRef} className="cursor-dot" style={{ opacity: 0 }} aria-hidden="true" />;
}
