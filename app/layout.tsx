import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl = "https://amnanaveed.dev";

const siteDescription =
  "AI-Powered Full Stack Developer building scalable web applications with React, Next.js, TypeScript, Node.js and MongoDB. Junior Full Stack Developer open to remote opportunities.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Amna Naveed — AI-Powered Full Stack Developer",
    template: "%s — Amna Naveed",
  },
  description: siteDescription,
  keywords: [
    "Amna Naveed",
    "AI-Powered Full Stack Developer",
    "Junior Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Express.js Developer",
    "MongoDB Developer",
    "REST APIs",
    "JWT Authentication",
    "Authorization",
    "MERN Stack Developer",
    "Backend Developer",
    "AI-assisted development",
    "Claude",
    "Cursor",
    "ChatGPT",
    "OpenAI API",
    "GitHub",
    "Git",
    "Deployment",
    "Clean Code",
    "Frontend Developer Lahore",
    "Full Stack Developer Pakistan",
  ],
  authors: [{ name: "Amna Naveed", url: siteUrl }],
  creator: "Amna Naveed",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Amna Naveed — AI-Powered Full Stack Developer",
    description: siteDescription,
    siteName: "Amna Naveed",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amna Naveed — AI-Powered Full Stack Developer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-body bg-base text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
