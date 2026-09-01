"use client";

import React from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio-data";
import { FormattedText } from "@/components/FormattedText";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Work Experience
          </h2>
          <p className="text-sm font-normal text-zinc-600 dark:text-zinc-400 mt-1">
            10-year track record building scalable mobile applications and distributed architectures.
          </p>
        </div>

        <div className="space-y-12">
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="group relative">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-base sm:text-lg text-zinc-950 dark:text-zinc-50 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors"
                  >
                    <span>{exp.company}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                  </a>
                  <span className="text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="text-sm sm:text-base font-medium text-zinc-800 dark:text-zinc-200">
                    {exp.role}
                  </span>
                  {exp.current && (
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-medium bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                      Current
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <span className="font-mono font-medium text-zinc-700 dark:text-zinc-300">
                    {exp.period}
                  </span>
                  <span className="text-zinc-300 dark:text-zinc-700 select-none">•</span>
                  <span className="font-sans font-normal text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-zinc-400" />
                    {exp.location}
                  </span>
                </div>
              </div>

              {/* Bullet Points with rich formatting */}
              <ul className="space-y-2.5 my-3.5 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 font-normal leading-relaxed">
                {exp.highlights.map((hl, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-zinc-400 select-none mt-0.5">—</span>
                    <FormattedText text={hl} />
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[11px] font-mono font-normal bg-zinc-100 dark:bg-zinc-800/70 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
