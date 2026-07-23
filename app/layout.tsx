import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroller from "@/components/SmoothScroller";
import Scene from "@/components/canvas/Scene";
import Loader from "@/components/Loader";
import Cursor from "@/components/Cursor";
import { IntroProvider } from "@/components/IntroContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aviraj Bhaliya — Full Stack Developer & Technical Trainer",
  description:
    "MERN stack developer and technical trainer building full-stack web applications and teaching JavaScript, React, and modern development practices.",
  // [PLACEHOLDER] add open-graph image once designed
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        {/* Cabinet Grotesk (display) — Fontshare CDN. Graceful fallback
            to system display fonts if offline. */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,600,700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-transparent text-text-primary">
        <IntroProvider>
          <Loader />
          <Cursor />
          <Scene />
          <SmoothScroller>
            <div className="relative z-10">
              {children}
            </div>
          </SmoothScroller>
        </IntroProvider>
      </body>
    </html>
  );
}
