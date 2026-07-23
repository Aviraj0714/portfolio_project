"use client";

import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import GitStats from "@/components/GitStats";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative w-full">
      {/* Chapter 1: Hero */}
      <Hero />

      {/* Chapter 2: About */}
      <About />

      {/* Chapter 3: Experience */}
      <Experience />

      {/* Chapter 4: Skills */}
      <Skills />

      {/* Chapter 5: Code Activity */}
      <GitStats />

      {/* Chapter 6: Projects */}
      <Projects />

      {/* Chapter 7: Contact */}
      <Contact />

      <Footer />
    </main>
  );
}
