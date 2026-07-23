"use client";

export default function Footer() {
  return (
    <footer id="footer"
            className="relative w-full px-6 py-6 sm:py-8 text-center">
      <div className="mx-auto max-w-4xl">
        {/* Footer content */}
        <p className="mb-3 text-xs text-text-tertiary">
          © 2026 Aviraj Bhaliya. Built with intent.
        </p>
        {/* Micro tagline from plane.md */}
        <p className="text-xs text-text-tertiary italic">
          Crafting digital experiences with precision and purpose
        </p>
      </div>
    </footer>
  );
}