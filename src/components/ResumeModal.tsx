"use client";

import React, { useRef, useState } from "react";
import { X, Download, Check, ArrowLeft } from "lucide-react";
import {
  PERSONAL_INFO,
  EXPERIENCES,
  FEATURED_PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio-data";
import { generateResumePDF } from "@/lib/generate-pdf";
import { FormattedText } from "@/components/FormattedText";
import { useDialogA11y } from "@/lib/useDialogA11y";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [downloading, setDownloading] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogA11y(isOpen, dialogRef, onClose);

  if (!isOpen) return null;

  const cvProjects = FEATURED_PROJECTS;

  const handleDownloadPDF = () => {
    try {
      setDownloading(true);
      generateResumePDF();
      window.setTimeout(() => {
        setDownloading(false);
      }, 1500);
    } catch (err) {
      console.error("Failed to generate PDF:", err);
      setDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[1200] bg-[#fdfefd] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="ATS Resume Preview"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="min-h-screen w-full bg-[#fdfefd] text-[#001524] flex flex-col outline-none"
      >
        {/* Flat blended sticky action bar */}
        <div className="sticky top-0 z-10 w-full bg-[#fdfefd] border-b border-[#edf0f2] no-print">
          <div className="max-w-4xl mx-auto px-5 sm:px-10 py-3.5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black text-white text-xs font-medium hover:bg-[#001524] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>

            <div className="hidden sm:block text-xs font-medium text-[#596e85] truncate">
              {PERSONAL_INFO.name} — {PERSONAL_INFO.title} (CV)
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadPDF}
                disabled={downloading}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black hover:bg-[#001524] active:scale-95 text-white text-xs font-medium transition-all disabled:opacity-75 cursor-pointer"
                title="Download clean ATS PDF CV"
              >
                {downloading ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2bff06]" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-[#2bff06]" />
                    <span>Download CV (PDF)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full text-[#343a40] hover:text-[#001524] hover:bg-[#f2f4f7] transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Blended Times New Roman ATS Editorial CV Body (no elevated card/shadow) */}
        <div
          className="resume-print-content w-full max-w-4xl mx-auto px-5 sm:px-10 py-8 sm:py-10 bg-[#fdfefd] text-black font-serif text-[13.5px] leading-[1.58] select-text"
          style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
        >
          {/* Header (clean left-aligned sans-serif style) */}
          <header className="pb-4 border-b border-[#e2e6ea]">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black leading-tight">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-[13.5px] font-medium text-[#222831] mt-1">
              {PERSONAL_INFO.title} | {PERSONAL_INFO.headline}
            </p>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11.5px] text-[#374151] mt-2">
              <span>{PERSONAL_INFO.location}</span>
              <span className="text-[#9ca3af]">|</span>
              <span>{PERSONAL_INFO.phone}</span>
              <span className="text-[#9ca3af]">|</span>
              <a
                href={PERSONAL_INFO.socialLinks.email}
                className="text-[#0a58ca] hover:underline"
              >
                {PERSONAL_INFO.email}
              </a>
              <span className="text-[#9ca3af]">|</span>
              <a
                href={PERSONAL_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#0a58ca] hover:underline"
              >
                linkedin.com/in/vijay-makwana1511
              </a>
              <span className="text-[#9ca3af]">|</span>
              <a
                href={PERSONAL_INFO.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#0a58ca] hover:underline"
              >
                github.com/vijaymakwana
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="pt-4">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-black border-b border-black pb-0.5 mb-2">
              Professional Summary
            </h2>
            <p className="text-[13px] text-black leading-[1.58]">
              {PERSONAL_INFO.longBio}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="pt-4">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-black border-b border-black pb-0.5 mb-2">
              Technical Skills
            </h2>
            <div className="space-y-1 text-[12.5px] text-black">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category} className="leading-[1.5]">
                  <strong className="font-bold text-black">
                    {group.category}:
                  </strong>{" "}
                  <span>{group.skills.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="pt-4">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-black border-b border-black pb-0.5 mb-2.5">
              Professional Experience
            </h2>

            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div className="font-bold text-[13px] text-black">
                      <span>{exp.role}, </span>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[#0a58ca] hover:underline"
                      >
                        {exp.company}
                      </a>
                    </div>
                    <span className="text-[12.5px] text-black">
                      {exp.period}
                    </span>
                  </div>

                  <div className="italic text-[12px] text-[#222]">
                    {exp.location}
                  </div>

                  <ul className="list-disc list-outside pl-4 space-y-1 text-[12.5px] text-black pt-0.5">
                    {exp.highlights.map((hl, i) => (
                      <li key={i}>
                        <FormattedText text={hl} />
                      </li>
                    ))}
                  </ul>
                  <div className="text-[11.5px] text-[#222] pt-0.5">
                    <strong className="font-bold text-black">Technologies:</strong>{" "}
                    {exp.technologies.join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="pt-4">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-black border-b border-black pb-0.5 mb-2.5">
              Key Projects
            </h2>

            <div className="space-y-3">
              {cvProjects.map((project) => (
                <div key={project.id} className="space-y-0.5">
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <div className="font-bold text-[13px] text-black">
                      {project.playStoreUrl ? (
                        <a
                          href={project.playStoreUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#0a58ca] hover:underline"
                        >
                          {project.title}
                        </a>
                      ) : (
                        project.title
                      )}
                      <span className="font-normal text-[#222]">
                        {" "}
                        — {project.platform}
                      </span>
                    </div>
                    {project.downloads && (
                      <span className="text-[12px] font-medium text-black">
                        {project.downloads}
                      </span>
                    )}
                  </div>
                  <p className="text-[12.5px] text-black leading-[1.5]">
                    {project.description}
                  </p>
                  <div className="text-[11.5px] text-[#222]">
                    <strong className="font-bold text-black">Stack:</strong>{" "}
                    {project.technologies.slice(0, 7).join(", ")}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="pt-4 pb-4">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.06em] text-black border-b border-black pb-0.5 mb-2">
              Education
            </h2>
            <div className="flex flex-wrap justify-between items-baseline gap-2 text-[13px]">
              <div>
                <strong className="font-bold text-black">
                  {PERSONAL_INFO.education.degree}
                </strong>
                <span className="text-black">
                  , {PERSONAL_INFO.education.institution}
                </span>
              </div>
              <span className="text-[12.5px] text-black">
                {PERSONAL_INFO.education.period}
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
