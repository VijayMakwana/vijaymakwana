"use client";

import React from "react";
import { Smartphone, Layers, Apple, Cpu, Rocket, GitBranch, Wrench } from "lucide-react";
import { MOBILE_PLATFORM_EXPERIENCE } from "@/data/portfolio-data";

const iconMap: Record<string, React.ReactNode> = {
  Android: <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
  Flutter: <Layers className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />,
  iOS: <Apple className="w-4 h-4 text-zinc-800 dark:text-zinc-200" />,
  MethodChannel: <Cpu className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
  "Application Release": <Rocket className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
  "CI/CD": <GitBranch className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
  "Production Engineering": <Wrench className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
};

export function PlatformExperienceSection() {
  return (
    <section id="platform-experience" className="py-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-10">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Mobile Platform & Release Experience
          </h2>
          <p className="text-sm font-normal text-zinc-600 dark:text-zinc-400 mt-1">
            End-to-end expertise spanning native Android, cross-platform Flutter, native iOS integration, and release operations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MOBILE_PLATFORM_EXPERIENCE.map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-xl bg-zinc-50/70 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors flex flex-col justify-start"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs">
                  {iconMap[item.title] || <Smartphone className="w-4 h-4 text-blue-500" />}
                </div>
                <h3 className="font-semibold text-sm text-zinc-950 dark:text-zinc-100">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
