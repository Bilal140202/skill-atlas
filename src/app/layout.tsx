import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/* Self-hosted OFL fonts (asset-strategy.md A-01/A-02) */
const grotesk = localFont({
  src: [
    { path: "../../public/fonts/space-grotesk-latin-wght-normal.woff2", style: "normal", type: "font/woff2" },
  ],
  variable: "--font-grotesk",
  display: "swap",
  preload: true,
  fallback: ["Arial", "Helvetica Neue", "sans-serif"],
});

const groteskExt = localFont({
  src: [
    { path: "../../public/fonts/space-grotesk-latin-ext-wght-normal.woff2", style: "normal", type: "font/woff2" },
  ],
  variable: "--font-grotesk-ext",
  display: "swap",
  preload: false,
});

const jbmono = localFont({
  src: [
    { path: "../../public/fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal", type: "font/woff2" },
    { path: "../../public/fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal", type: "font/woff2" },
  ],
  variable: "--font-jbmono",
  display: "swap",
  preload: true,
});

const serifit = localFont({
  src: [
    { path: "../../public/fonts/instrument-serif-italic-latin-400.woff2", weight: "400", style: "italic", type: "font/woff2" },
    { path: "../../public/fonts/instrument-serif-italic-latin-ext-400.woff2", weight: "400", style: "italic", type: "font/woff2" },
  ],
  variable: "--font-serifit",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bilal140202.github.io/skill-atlas";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Skill Atlas — a field guide to the machines that teach machines",
    template: "%s — The Skill Atlas",
  },
  description:
    "Seven specimens from the agent-skills ecosystem — SkillSpector, Reticle, Chisle, ui-skills, anti-slop, plus two authored in this house — catalogued, mapped, and dissected. Compiled by Bilal Ansari from API-verified data.",
  keywords: [
    "agent skills",
    "SkillSpector",
    "Reticle",
    "Chisle",
    "ui-skills",
    "anti-slop",
    "ytagent",
    "xthread-agent",
    "field guide",
    "Bilal Ansari",
  ],
  authors: [{ name: "Ansari Mohammad Bilal" }],
  creator: "Ansari Mohammad Bilal",
  applicationName: "The Skill Atlas",
  openGraph: {
    title: "The Skill Atlas — a field guide to the machines that teach machines",
    description:
      "Seven specimens from the agent-skills ecosystem, catalogued, mapped, and dissected. API-verified, dated, honest.",
    url: SITE_URL,
    siteName: "The Skill Atlas",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "The Skill Atlas — cover plate" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Skill Atlas",
    description: "A field guide to the machines that teach machines.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-512.png", sizes: "512x512" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#eae7de",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning style={{ background: "#eae7de", color: "#131311" }}>
      <body
        className={`${grotesk.variable} ${groteskExt.variable} ${jbmono.variable} ${serifit.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
