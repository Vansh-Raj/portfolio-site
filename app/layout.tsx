import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vansh Rajvanshi | AI/ML & Full-Stack Developer",
  description:
    "Portfolio of Vansh Rajvanshi – AI/ML engineer and full-stack developer specializing in computer vision, agentic systems, and real-time web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-slate-200">
        {children}
      </body>
    </html>
  );
}
