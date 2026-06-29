import type { Metadata } from "next";
import "./globals.css";
import StructuredData from "@/components/StructuredData";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "https://ibrahim-elrobaa.dev");

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: "Ibrahim Mohamed Elrobaa — Full Stack Developer", template: "%s | Ibrahim Elrobaa" },
  description: "Full Stack Developer building modern, fast, and scalable web applications with React, Node.js, and clean code. Open to freelance projects and collaborations.",
  keywords: ["Ibrahim Elrobaa", "Full Stack Developer", "React", "Node.js", "Web Development", "Freelance Developer", "Egypt"],
  authors: [{ name: "Ibrahim Mohamed Elrobaa" }],
  openGraph: {
    type: "website", url: BASE_URL,
    title: "Ibrahim Mohamed Elrobaa — Full Stack Developer",
    description: "Full Stack Developer building modern web applications with React, Node.js and clean design.",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.svg"] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <StructuredData />
      </head>
      <body>{children}</body>
    </html>
  );
}
