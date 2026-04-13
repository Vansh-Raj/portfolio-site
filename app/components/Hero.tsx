"use client";
import { useEffect, useRef } from "react";

const roles = [
  "Applied AI Engineer",
  "Full-Stack Developer",
  "ML Engineer",
];

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let i = 0;
    let charIdx = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = roles[i];
      const el = roleRef.current;
      if (!el) return;

      if (!deleting) {
        el.textContent = current.slice(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          deleting = true;
          timeout = setTimeout(tick, 1800);
          return;
        }
      } else {
        el.textContent = current.slice(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          i = (i + 1) % roles.length;
        }
      }
      timeout = setTimeout(tick, deleting ? 50 : 80);
    };

    timeout = setTimeout(tick, 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-3xl" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-4xl">
        <p className="text-indigo-400 text-sm font-mono tracking-widest uppercase mb-4">
          Hello, I&apos;m
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
          Vansh{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            Rajvanshi
          </span>
        </h1>
        <div className="h-10 flex items-center justify-center mb-6">
          <span className="text-xl md:text-2xl text-slate-300 font-mono">
            <span ref={roleRef} />
            <span className="animate-pulse text-indigo-400">|</span>
          </span>
        </div>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
          B.Tech CSE student at SRMIST specializing in AI/ML and full-stack
          development. I build real-time systems, computer vision pipelines, and
          agentic AI applications.
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-colors"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-white/10 hover:border-indigo-500/50 text-slate-300 hover:text-indigo-400 rounded-full font-medium transition-colors"
          >
            Get in touch
          </a>
          <a
            href="https://github.com/Vansh-Raj"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-white/10 hover:border-indigo-500/50 text-slate-300 hover:text-indigo-400 rounded-full font-medium transition-colors"
          >
            GitHub
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-md mx-auto">
          {[
            { label: "CGPA", value: "8.49" },
            { label: "Projects", value: "5+" },
            { label: "Internships", value: "2" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-bold text-indigo-400">{s.value}</p>
              <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <span className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent" />
      </div>
    </section>
  );
}
