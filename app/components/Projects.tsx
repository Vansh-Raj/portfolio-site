"use client";

import { useState } from "react";

const projects = [
  {
    title: "AI-Powered Crowd Management System",
    type: "Research Project",
    description:
      "End-to-end AI system combining deep learning with full-stack web development for real-time people tracking and analytics. Features a live dashboard with WebSocket integration for crowd statistics and alerts.",
    demo: "https://youtu.be/wOnyPJMHGlI",
    github: null,
    tech: ["YOLOv8", "DeepSORT", "Python", "OpenCV", "MERN Stack", "WebSockets", "PostgreSQL", "InsightFace"],
    gradient: "from-indigo-600/20 to-purple-600/20",
    border: "hover:border-indigo-500/40",
    badge: "AI / Computer Vision",
    badgeColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
    featured: true,
  },
  {
    title: "HeadBall – Real-time Multiplayer Game",
    type: "Web Game",
    description:
      "Physics-driven multiplayer soccer game with real-time synchronization using Socket.IO. Implements WebSocket-based matchmaking, game state management, and smooth canvas animation rendering.",
    demo: "https://game-taupe-five-37.vercel.app",
    github: null,
    tech: ["Node.js", "Express", "Socket.IO", "HTML5 Canvas", "JavaScript"],
    gradient: "from-blue-600/20 to-cyan-600/20",
    border: "hover:border-blue-500/40",
    badge: "Real-time / Game",
    badgeColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    featured: false,
  },
  {
    title: "Expense Tracker",
    type: "Personal Finance Web App",
    description:
      "Responsive React-based finance management application with real-time balance updates, transaction categorization, and spending trend visualization using Chart.js.",
    demo: "https://expense-tracker-three-silk-73.vercel.app",
    github: null,
    tech: ["React", "JavaScript", "HTML5", "CSS3", "Chart.js", "LocalStorage"],
    gradient: "from-emerald-600/20 to-teal-600/20",
    border: "hover:border-emerald-500/40",
    badge: "Web App",
    badgeColor: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
    featured: false,
  },
];

function getYouTubeEmbedUrl(url: string): string | null {
  const patterns = [
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return `https://www.youtube.com/embed/${match[1]}?autoplay=1`;
  }
  return null;
}

function isYouTubeUrl(url: string): boolean {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Projects" subtitle="Things I've built" />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`relative group bg-gradient-to-br ${p.gradient} border border-white/[0.07] ${p.border} rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1`}
            >
              {p.featured && (
                <span className="absolute top-4 right-4 text-xs bg-indigo-500 text-white px-2 py-0.5 rounded-full font-medium">
                  Featured
                </span>
              )}

              <div className="mb-4">
                <span className={`text-xs font-mono px-2 py-0.5 rounded border ${p.badgeColor}`}>
                  {p.badge}
                </span>
              </div>

              <h3 className="text-base font-bold text-white mb-2">{p.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-4">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 bg-white/5 text-slate-400 rounded border border-white/[0.07]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-auto">
                {p.demo && isYouTubeUrl(p.demo) ? (
                  <button
                    onClick={() => setActiveVideo(p.demo!)}
                    className="flex-1 text-center text-xs py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                  >
                    ▶ Watch Demo
                  </button>
                ) : p.demo ? (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center text-xs py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                  >
                    Live Demo ↗
                  </a>
                ) : null}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center text-xs py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://github.com/Vansh-Raj"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors border border-indigo-500/30 px-6 py-2.5 rounded-full hover:border-indigo-500/60"
          >
            View all on GitHub ↗
          </a>
        </div>
      </div>

      {/* YouTube dialog */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={getYouTubeEmbedUrl(activeVideo) ?? ""}
              title="Demo video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors text-sm"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center">
      <p className="text-indigo-400 text-sm font-mono tracking-widest uppercase mb-2">
        {subtitle}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
      <div className="mt-4 mx-auto w-12 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
    </div>
  );
}
