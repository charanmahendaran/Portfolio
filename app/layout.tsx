import type { Metadata } from "next";
import SmoothScroll from "@/components/layout/SmoothScroll";
import "./globals.css";

const siteUrl = "https://charanm-portfolio.web.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Charan M — Software Developer",
  description:
    "Portfolio of Charan M — software developer building full-stack applications, AI-powered systems, and connected engineering projects.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Charan Mahendaran",
    "Charan M",
    "Software Developer",
    "Full Stack Developer",
    "Java Developer",
    "React Developer",
    "AI",
    "IoT",
  ],
  authors: [{ name: "Charan Mahendaran" }],
  openGraph: {
    title: "Charan M — Software Developer",
    description: "Software, AI, automation and connected systems.",
    url: siteUrl,
    siteName: "Charan M — Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Charan M — Software Developer",
    description:
      "Portfolio of Charan M — software, AI, automation and connected systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
