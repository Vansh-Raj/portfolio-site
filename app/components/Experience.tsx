"use client";

const experiences = [
  {
    company: "IntoAEC Chennai",
    role: "Deep Learning Research Intern",
    period: "June 2025 – May 2026",
    duration: "12 months · Ongoing",
    color: "from-indigo-500 to-purple-500",
    dotColor: "bg-indigo-500 ring-indigo-500/20",
    accentColor: "text-indigo-400",
    tagColor: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
    borderHover: "hover:border-indigo-500/30",
    side: "left" as const,
    concurrentNote: null,
    points: [
      "Designed and developed an agentic AI system for automated cost estimation, enabling autonomous analysis and quote generation for construction projects.",
      "Researched and implemented CNN-based architectures for automatic 2D floor plan segmentation, achieving accurate detection of structural elements (walls, doors, windows).",
      "Developed preprocessing pipelines and model optimization strategies to enhance semantic segmentation accuracy across diverse architectural layouts.",
      "Conducted benchmark comparisons and performance analysis of multiple deep learning architectures for computer vision tasks.",
    ],
    tech: ["Python", "OpenCV", "PyTorch", "TensorFlow", "CNNs", "Semantic Segmentation", "NumPy", "Matplotlib"],
  },
  {
    company: "Intel Unnati Industrial Training",
    role: "AI Video Analytics Intern",
    period: "June 2025",
    duration: "1 month",
    color: "from-blue-500 to-cyan-500",
    dotColor: "bg-blue-500 ring-blue-500/20",
    accentColor: "text-blue-400",
    tagColor: "bg-blue-500/10 text-blue-300 border-blue-500/20",
    borderHover: "hover:border-blue-500/30",
    side: "right" as const,
    concurrentNote: "Ran concurrently with IntoAEC",
    points: [
      "Architected real-time video analytics pipeline using DL Streamer and OpenVINO for intelligent media processing with object detection and classification.",
      "Developed Python-based automation framework to dynamically control GStreamer pipelines and orchestrate concurrent processing workflows.",
      "Optimized deep learning inference for Intel hardware (Xeon CPU + iGPU acceleration), achieving scalable batch processing and improved accuracy through model tuning.",
    ],
    tech: ["DL Streamer", "OpenVINO", "GStreamer", "Python", "Intel Xeon", "Docker", "Bash"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader title="Experience" subtitle="Where I've worked" />

        <div className="relative mt-16">
          {/* Center timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-indigo-500/60 via-blue-500/30 to-transparent" />

          {/* Both experiences start at the same time — render side by side */}
          <div className="relative">
            {/* Shared date marker */}
            <div className="hidden md:flex absolute left-1/2 -top-8 -translate-x-1/2 flex-col items-center gap-1 z-10">
              <span className="text-xs font-mono text-slate-400 bg-[#0a0a0f] px-2">June 2025</span>
            </div>

            {/* Dot on the line */}
            <div className="hidden md:block absolute left-1/2 top-6 -translate-x-1/2 z-10">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 ring-4 ring-indigo-500/20" />
            </div>

            <div className="flex flex-col md:flex-row gap-6 md:gap-10">
              {experiences.map((exp) => (
                <ExperienceCard key={exp.company} exp={exp} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ exp }: { exp: typeof experiences[number] }) {
  return (
    <div
      className={`flex-1 bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden transition-colors ${exp.borderHover}`}
    >
      {/* Top gradient accent bar */}
      <div className={`h-0.5 w-full bg-gradient-to-r ${exp.color}`} />

      {/* Company / meta section */}
      <div className="p-5 border-b border-white/[0.06]">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <h3 className="text-white font-bold text-base leading-snug">{exp.company}</h3>
            <p className={`text-sm mt-0.5 ${exp.accentColor}`}>{exp.role}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-white text-xs font-mono">{exp.period}</p>
            <p className={`text-xs mt-0.5 ${exp.accentColor} font-mono`}>{exp.duration}</p>
          </div>
        </div>
        {exp.concurrentNote && (
          <p className="mt-2 text-[11px] text-slate-500 font-mono italic">{exp.concurrentNote}</p>
        )}
      </div>

      {/* Work bullets */}
      <div className="p-5">
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-mono mb-3">Responsibilities</p>
        <ul className="space-y-2.5">
          {exp.points.map((point, i) => (
            <li key={i} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
              <span className={`mt-1 shrink-0 text-xs ${exp.accentColor}`}>▸</span>
              {point}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/[0.05]">
          {exp.tech.map((t) => (
            <span
              key={t}
              className={`text-[10px] px-2 py-0.5 rounded-full border ${exp.tagColor}`}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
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
