"use client";

import React, { useState } from "react";
import { X, Download, Check } from "lucide-react";
import {
  PERSONAL_INFO,
  EXPERIENCES,
  SKILL_GROUPS,
  MOBILE_PLATFORM_EXPERIENCE,
} from "@/data/portfolio-data";
import { generateResumePDF } from "@/lib/generate-pdf";
import { FormattedText } from "@/components/FormattedText";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPDF = () => {
    try {
      setDownloading(true);
      generateResumePDF();
      setTimeout(() => {
        setDownloading(false);
      }, 1500);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      setDownloading(false);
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
        {/* Top Control Bar with ONLY the Download Button and Close Button */}
        <div className="flex items-center justify-between px-6 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900">
          <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
            Vijay Makwana — Senior Mobile Engineer (CV)
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold shadow-sm transition-all disabled:opacity-75 cursor-pointer"
              title="Download clean ATS PDF CV"
            >
              {downloading ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV (PDF)</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable ATS CV Body in Times New Roman Serif */}
        <div
          className="resume-print-content p-8 sm:p-12 overflow-y-auto bg-white text-zinc-950 font-serif text-[13px] leading-relaxed select-text"
        >
          {/* Header */}
          <div className="text-center pb-3">
            <h1 className="text-3xl font-bold tracking-tight text-black font-serif">
              {PERSONAL_INFO.name}
            </h1>
            <h2 className="text-sm font-bold mt-1 text-zinc-900 font-serif">
              Senior Mobile Engineer | Android • Flutter • iOS • Kotlin • Dart • TypeScript
            </h2>
            <div className="text-xs text-zinc-700 mt-2 space-y-0.5 font-serif">
              <div>
                <span>Phone: +91 76008 47698</span>
                <span className="mx-2 text-zinc-400">|</span>
                <span>Email: </span>
                <a href={PERSONAL_INFO.socialLinks.email} className="text-blue-600 hover:underline">
                  {PERSONAL_INFO.email}
                </a>
                <span className="mx-2 text-zinc-400">|</span>
                <span>Portfolio: </span>
                <a href="https://vijaymakwana.vercel.app" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                  https://vijaymakwana.vercel.app
                </a>
              </div>
              <div>
                <span>LinkedIn: </span>
                <a href={PERSONAL_INFO.socialLinks.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                  linkedin.com/in/vijay-makwana1511
                </a>
                <span className="mx-2 text-zinc-400">|</span>
                <span>GitHub: </span>
                <a href={PERSONAL_INFO.socialLinks.github} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
                  github.com/vijaymakwana
                </a>
                <span className="mx-2 text-zinc-400">|</span>
                <span>India</span>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="pt-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-black border-b border-zinc-900 pb-0.5 mb-1.5 font-serif">
              Professional Summary
            </h3>
            <p className="text-xs text-zinc-900 leading-relaxed font-serif">
              Senior Mobile Engineer with <strong>10+ years</strong> of experience building, shipping and maintaining production mobile applications across Android, Flutter and iOS. Strong background in <strong>Kotlin, Dart, Flutter and TypeScript</strong>, with hands-on experience in scalable mobile architecture, REST/API integration, automated testing, CI/CD, offline-first systems, payments, native platform integrations and production support. Delivered consumer applications at <strong>10M+ download scale</strong> with a <strong>99.8% crash-free rate</strong>, and developed and published Flutter applications for both Android and iOS. Experienced in integrating native platform capabilities through <strong>Flutter MethodChannel, including native iOS code</strong>, and in building <strong>AI-agentic engineering workflows</strong> and automated development/release flows using <strong>Claude Code, Codex</strong> and engineering-tool integrations.
            </p>
          </div>

          {/* Skills & Tech Stack */}
          <div className="pt-3.5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-black border-b border-zinc-900 pb-0.5 mb-2 font-serif">
              Skills & Tech Stack
            </h3>
            <div className="space-y-1 text-xs text-zinc-900 font-serif">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category}>
                  <strong className="font-bold text-black">{group.category}:</strong>{" "}
                  <span>{group.skills.join(", ")}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience */}
          <div className="pt-3.5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-black border-b border-zinc-900 pb-0.5 mb-2 font-serif">
              Work Experience
            </h3>

            <div className="space-y-3.5">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  {/* Row 1: Company (Left) | Location (Right) */}
                  <div className="flex justify-between items-baseline font-serif">
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-xs text-blue-600 hover:underline"
                    >
                      {exp.company}
                    </a>
                    <span className="font-bold text-xs text-black">
                      {exp.location}
                    </span>
                  </div>

                  {/* Row 2: Role (Left) | Dates (Right) */}
                  <div className="flex justify-between items-baseline italic text-xs text-zinc-800 font-serif">
                    <span>{exp.role}</span>
                    <span>{exp.period}</span>
                  </div>

                  {/* Bullets */}
                  <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-zinc-900 font-serif">
                    {exp.highlights.map((hl, i) => (
                      <li key={i}>
                        <FormattedText text={hl} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Platform & Release Experience */}
          <div className="pt-3.5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-black border-b border-zinc-900 pb-0.5 mb-2 font-serif">
              Mobile Platform & Release Experience
            </h3>
            <div className="space-y-1.5 text-xs text-zinc-900 font-serif">
              {MOBILE_PLATFORM_EXPERIENCE.map((item) => (
                <div key={item.title}>
                  <strong className="font-bold text-black">{item.title}:</strong>{" "}
                  <span>{item.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="pt-3.5">
            <h3 className="text-sm font-bold uppercase tracking-wide text-black border-b border-zinc-900 pb-0.5 mb-1.5 font-serif">
              Education
            </h3>
            <div className="space-y-0.5 text-xs font-serif">
              <div className="flex justify-between items-baseline">
                <strong className="font-bold text-black">
                  {PERSONAL_INFO.education.institution}
                </strong>
                <span className="font-bold text-black">Ahmedabad, India</span>
              </div>
              <div className="flex justify-between items-baseline italic text-zinc-800">
                <span>{PERSONAL_INFO.education.degree}</span>
                <span>{PERSONAL_INFO.education.period}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
