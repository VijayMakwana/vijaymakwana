"use client";

import React, { useRef } from "react";
import { X, Printer, Copy, Check } from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES, SKILL_GROUPS } from "@/data/portfolio-data";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = React.useState(false);
  const resumeRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    if (resumeRef.current) {
      navigator.clipboard.writeText(resumeRef.current.innerText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-3xl bg-white dark:bg-zinc-950 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Vijay Makwana — Senior Mobile Engineer (ATS Resume)
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-medium hover:bg-zinc-50 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy Text</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-semibold hover:bg-zinc-800 transition-colors"
            >
              <Printer className="w-3 h-3" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Body */}
        <div
          ref={resumeRef}
          className="p-8 sm:p-10 overflow-y-auto bg-white text-black font-sans text-xs leading-relaxed"
        >
          {/* Header */}
          <div className="text-center pb-4 border-b border-zinc-300">
            <h1 className="text-2xl font-bold tracking-tight uppercase">
              {PERSONAL_INFO.name}
            </h1>
            <h2 className="text-xs font-semibold mt-0.5">
              Senior Mobile Engineer | Android • Kotlin • Jetpack Compose • Flutter
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-zinc-600 mt-1.5 font-mono">
              <span>{PERSONAL_INFO.location}</span>
              <span>•</span>
              <span>{PERSONAL_INFO.email}</span>
              <span>•</span>
              <a href={PERSONAL_INFO.socialLinks.linkedin} className="underline">
                LinkedIn
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.socialLinks.github} className="underline">
                GitHub
              </a>
            </div>
          </div>

          {/* Summary */}
          <div className="py-4 border-b border-zinc-300">
            <h3 className="text-xs font-bold uppercase tracking-wider mb-1.5">
              Professional Summary
            </h3>
            <p className="text-[11px] text-zinc-800 leading-normal">
              {PERSONAL_INFO.shortBio} {PERSONAL_INFO.longBio}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="py-4 border-b border-zinc-300 space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider mb-2">
              Technical Skills
            </h3>
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="text-[11px]">
                <strong className="font-semibold">{group.category}:</strong>{" "}
                <span className="text-zinc-800">{group.skills.join(", ")}</span>
              </div>
            ))}
          </div>

          {/* Work Experience */}
          <div className="py-4 border-b border-zinc-300 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-wider mb-3">
              Professional Experience
            </h3>

            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-bold text-xs">{exp.company}</span> —{" "}
                    <span className="font-semibold">{exp.role}</span>
                  </div>
                  <div className="text-[11px] font-mono text-zinc-600">
                    {exp.period} | {exp.location}
                  </div>
                </div>

                <ul className="list-disc list-outside pl-4 space-y-1 text-[11px] text-zinc-800">
                  {exp.highlights.map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider mb-1.5">
              Education
            </h3>
            <div className="flex justify-between items-baseline text-[11px]">
              <div>
                <strong className="font-semibold">{PERSONAL_INFO.education.degree}</strong>{" "}
                — {PERSONAL_INFO.education.institution}
              </div>
              <div className="font-mono text-zinc-600">
                {PERSONAL_INFO.education.period}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
