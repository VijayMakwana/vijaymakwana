"use client";

import React from "react";
import { ArrowUpRight, Cpu, ShieldCheck, Printer, CreditCard } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/portfolio-data";

function GooglePlayColoredBadge({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-950 text-xs font-medium transition-colors"
    >
      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
        <path
          fill="#4285F4"
          d="M3.609 1.814L13.793 12 3.61 22.186a2.38 2.38 0 0 1-.61-1.636V3.45c0-.623.228-1.2.61-1.636z"
        />
        <path
          fill="#34A853"
          d="M14.849 13.056l2.42 2.42-12.023 6.94a1.868 1.868 0 0 1-.778.204l10.381-9.564z"
        />
        <path
          fill="#EA4335"
          d="M14.849 10.944L4.468 1.38a1.868 1.868 0 0 1 .778.204l12.023 6.94-2.42 2.42z"
        />
        <path
          fill="#FBBC05"
          d="M18.365 13.056l3.882-2.242c1.077-.622 1.077-1.636 0-2.258l-3.882-2.242-2.148 2.148 2.148 2.594z"
        />
      </svg>
      <span>Google Play</span>
      <ArrowUpRight className="w-3 h-3 opacity-75" />
    </a>
  );
}

export function ProjectsSection() {
  return (
    <section id="work" className="py-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Featured Projects & Systems
          </h2>
          <p className="text-sm font-normal text-zinc-600 dark:text-zinc-400 mt-1">
            Production consumer applications, AI tools, and enterprise EPOS hardware systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="p-6 rounded-2xl bg-zinc-50/70 dark:bg-zinc-900/60 border border-zinc-200/90 dark:border-zinc-800 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div>
                {/* Card Header & Platform Pill */}
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg text-zinc-950 dark:text-zinc-50">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-normal text-zinc-600 dark:text-zinc-400 mt-0.5">
                      {project.tagline}
                    </p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-medium bg-zinc-200/80 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 shrink-0">
                    {project.platform}
                  </span>
                </div>

                {/* Special Enterprise EPOS Device Callout for AbhiBus DriverApp */}
                {project.isPrivateEnterprise && (
                  <div className="my-2.5 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-900 dark:text-amber-300 text-xs font-normal space-y-1">
                    <div className="font-medium flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>Private Operator Platform • Payswiff EPOS Smart Hardware</span>
                    </div>
                    <p className="text-[11px] text-zinc-700 dark:text-zinc-300 leading-tight">
                      Shipped via private EPOS store with attached thermal ticket printer, Tap-to-Pay card payments, UPI QR, and AES-GCM/RSA data cryptography.
                    </p>
                  </div>
                )}

                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 font-normal leading-relaxed my-3">
                  {project.description}
                </p>

                {/* Key Highlights */}
                <ul className="space-y-1.5 mb-4 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 font-normal">
                  {project.highlights.slice(0, 3).map((hl, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-zinc-400 select-none">•</span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tech tags - Full list without truncation */}
                <div className="flex flex-wrap gap-1.5 mb-4 pt-3 border-t border-zinc-200/80 dark:border-zinc-800/80">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono font-normal bg-white dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="flex items-center gap-2 flex-wrap pt-1">
                  {project.playStoreUrl && (
                    <GooglePlayColoredBadge url={project.playStoreUrl} />
                  )}
                  {project.isPrivateEnterprise && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-normal border border-zinc-200 dark:border-zinc-700">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Payswiff Store</span>
                    </span>
                  )}
                  {project.webUrl && (
                    <a
                      href={project.webUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs font-medium transition-colors bg-white dark:bg-zinc-900"
                    >
                      <span>Official Site</span>
                      <ArrowUpRight className="w-3 h-3 text-zinc-400" />
                    </a>
                  )}
                  {project.downloads && (
                    <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 ml-auto">
                      {project.downloads}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
