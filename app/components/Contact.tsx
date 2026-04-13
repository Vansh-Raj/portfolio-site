"use client";

import { useState } from "react";

const EMAIL = "vanshraj50@gmail.com";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleSayHello = async () => {
    // Try mailto first; also copy email as fallback
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // clipboard not available, do nothing extra
    }
    window.location.href = `mailto:${EMAIL}`;
  };

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-indigo-400 text-sm font-mono tracking-widest uppercase mb-2">
          Get in touch
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Let&apos;s work together
        </h2>
        <p className="text-slate-400 leading-relaxed mb-10">
          I&apos;m open to internships, research collaborations, and freelance
          projects. Whether you have a question or just want to say hi, my inbox
          is always open.
        </p>

        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 text-left space-y-4">
          {[
            {
              label: "Email",
              value: EMAIL,
              href: `mailto:${EMAIL}`,
            },
            {
              label: "Phone",
              value: "+91-9821528961",
              href: "tel:+919821528961",
            },
            {
              label: "GitHub",
              value: "github.com/Vansh-Raj",
              href: "https://github.com/Vansh-Raj",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 py-3 border-b border-white/[0.05] last:border-0"
            >
              <span className="text-xs text-slate-500 uppercase tracking-wider w-16 shrink-0">
                {item.label}
              </span>
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-indigo-400 transition-colors text-sm"
              >
                {item.value}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            onClick={handleSayHello}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-medium transition-colors"
          >
            Say Hello ↗
          </button>
          {copied && (
            <p className="text-xs text-indigo-400 font-mono animate-pulse">
              Email copied to clipboard!
            </p>
          )}
          <p className="text-xs text-slate-600">
            Opens your mail app · email also copied to clipboard
          </p>
        </div>
      </div>
    </section>
  );
}
