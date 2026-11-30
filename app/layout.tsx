import type { Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { defaultMetadata, jsonLd } from "@/lib/seo";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--inter",
});
const serif = localFont({
  src: "./fonts/source-serif-4.woff2",
  weight: "400 600",
  display: "swap",
  variable: "--source-serif",
});
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  weight: "500",
  display: "swap",
  variable: "--jetbrains-mono",
  preload: false,
});

export const metadata = defaultMetadata;
export const viewport: Viewport = { colorScheme: "light dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      id="top"
      className={`${inter.variable} ${serif.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
