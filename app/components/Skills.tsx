const skillGroups = [
  {
    category: "Agentic AI",
    color: "violet",
    skills: [
      "Agentic AI", "LLMs", "RAG", "LangChain", "Vector Databases",
      "Prompt Engineering", "OpenAI API", "Embeddings", "AI Pipelines",
    ],
  },
  {
    category: "ML & Computer Vision",
    color: "indigo",
    skills: [
      "Deep Learning", "CNNs", "YOLO", "DeepSORT", "Computer Vision",
      "OpenCV", "InsightFace", "Model Optimization", "OpenVINO",
      "Semantic Segmentation", "PyTorch", "TensorFlow",
    ],
  },
  {
    category: "Web Development",
    color: "blue",
    skills: [
      "React", "Next.js", "Node.js", "Express", "TypeScript",
      "JavaScript", "HTML5", "CSS3", "Socket.IO", "WebSockets", "REST APIs",
    ],
  },
  {
    category: "Backend & Databases",
    color: "emerald",
    skills: [
      "MongoDB", "PostgreSQL", "SQLite", "Firebase", "MERN Stack",
      "Real-time Systems",
    ],
  },
  {
    category: "DevOps & Tools",
    color: "orange",
    skills: [
      "Docker", "Git", "GitHub", "GStreamer", "DL Streamer",
      "Python", "C++", "Java", "Bash",
    ],
  },
  {
    category: "Embedded & IoT",
    color: "pink",
    skills: ["Arduino", "AIoT Integration", "Intel Xeon"],
  },
];

const colorMap: Record<string, string> = {
  violet: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  indigo: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  blue: "bg-blue-500/10 text-blue-300 border-blue-500/20",
  emerald: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  orange: "bg-orange-500/10 text-orange-300 border-orange-500/20",
  pink: "bg-pink-500/10 text-pink-300 border-pink-500/20",
};

const dotColorMap: Record<string, string> = {
  violet: "bg-violet-400",
  indigo: "bg-indigo-400",
  blue: "bg-blue-400",
  emerald: "bg-emerald-400",
  orange: "bg-orange-400",
  pink: "bg-pink-400",
};

const headerColorMap: Record<string, string> = {
  violet: "text-violet-400",
  indigo: "text-indigo-400",
  blue: "text-blue-400",
  emerald: "text-emerald-400",
  orange: "text-orange-400",
  pink: "text-pink-400",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader title="Skills" subtitle="What I work with" />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 hover:border-white/[0.12] transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <span className={`w-1.5 h-1.5 rounded-full ${dotColorMap[group.color]}`} />
                <h3
                  className={`font-semibold text-sm uppercase tracking-wider ${headerColorMap[group.color]}`}
                >
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs px-2.5 py-1 rounded-full border ${colorMap[group.color]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12">
          <h3 className="text-center text-slate-400 text-sm uppercase tracking-widest mb-6 font-mono">
            Certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Intel Unnati Industrial Training 2025",
                desc: "Pipeline Creation using DL Streamer & System Scalability for Intel Hardware",
              },
              {
                title: "Google Android Developer Virtual Internship",
                desc: "EduSkill – 10-week program",
              },
              {
                title: "IntoAEC Chennai",
                desc: "Deep Learning Research Internship Certificate",
              },
            ].map((cert) => (
              <div
                key={cert.title}
                className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-4"
              >
                <p className="text-white text-sm font-medium mb-1">{cert.title}</p>
                <p className="text-slate-500 text-xs">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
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
