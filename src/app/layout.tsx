import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammed Qadeer — AI/ML Engineer & Full-Stack Developer",
  description:
    "AI/ML Engineer and Backend-Focused Full-Stack Developer specializing in production AI systems, backend infrastructure, and scalable applications.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "Full-Stack Developer",
    "Backend Developer",
    "Machine Learning",
    "Artificial Intelligence",
    "RAG",
    "NLP",
    "Python",
    "TypeScript",
  ],
  authors: [{ name: "Mohammed Qadeer" }],
  openGraph: {
    type: "website",
    title: "Mohammed Qadeer — AI/ML Engineer & Full-Stack Developer",
    description:
      "AI/ML Engineer and Backend-Focused Full-Stack Developer specializing in production AI systems, backend infrastructure, and scalable applications.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
