"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  ArrowUpRight,
  FileText,
  Mail,
  Bot,
} from "lucide-react";
import { PERSONAL_INFO, QUICK_STATS } from "@/data/portfolio-data";

function LinkedInColoredIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28z" />
    </svg>
  );
}

function GitHubColoredIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function StackOverflowColoredIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="#F58025">
      <path d="M18.986 21.865v-6.408h2.134V24H2.88v-8.543h2.134v6.408h13.972zM6.079 17.596l11.458 2.404.494-2.079-11.458-2.404-.494 2.079zm1.332-5.467l10.74 5.093.908-1.936-10.74-5.093-.908 1.936zm2.846-5.111l9.406 7.288 1.304-1.696-9.406-7.288-1.304 1.696zm4.84-4.524l7.26 9.428 1.693-1.307-7.26-9.428-1.693 1.307zM18.026 0l-1.954 1.018 5.674 10.457 1.954-1.018L18.026 0z" />
    </svg>
  );
}

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section id="about" className="pt-28 sm:pt-32 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-6">
            {/* Clean Circular Profile Picture */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 shrink-0">
              <Image
                src={PERSONAL_INFO.avatarUrl}
                alt={PERSONAL_INFO.name}
                fill
                priority
                className="object-cover object-top scale-105"
                sizes="(max-width: 768px) 112px, 144px"
              />
            </div>

            {/* Name, Title & Location Badges */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {PERSONAL_INFO.name}
                </h1>
                <span
                  className="w-2 h-2 rounded-full bg-emerald-500 inline-block"
                  title="Available for opportunities"
                />
              </div>

              <p className="text-sm sm:text-base font-normal text-zinc-700 dark:text-zinc-300">
                {PERSONAL_INFO.title}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-normal bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700/80">
                  <MapPin className="w-3 h-3 text-zinc-500" />
                  <span>{PERSONAL_INFO.location}</span>
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-normal bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80">
                  <span>10+ Years Experience</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-normal bg-purple-50 dark:bg-purple-950/40 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800/80">
                  <Bot className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                  <span>AI Agentic Engineering</span>
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5 self-stretch sm:self-auto justify-start">
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-950 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-950 text-xs font-medium transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
            <a
              href={PERSONAL_INFO.socialLinks.email}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs font-medium transition-colors bg-white dark:bg-zinc-900"
            >
              <Mail className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" />
              <span>Email Me</span>
            </a>
          </div>
        </div>

        {/* Narrative / About with Clean Thin Typography and Highlighted Metrics */}
        <div className="pt-8 pb-8 space-y-4 text-zinc-900 dark:text-zinc-100 text-sm sm:text-base font-normal leading-relaxed">
          {/* Core Hook */}
          <p className="text-base sm:text-lg font-medium text-zinc-950 dark:text-zinc-50 leading-snug">
            Building high-scale, offline-first Android platforms and cross-platform Flutter applications reaching{" "}
            <span className="font-semibold text-zinc-950 dark:text-white underline decoration-emerald-500/50 decoration-2 underline-offset-4">
              10M+ downloads
            </span>
            , augmented with modern AI agentic workflows.
          </p>

          <p className="text-zinc-800 dark:text-zinc-200">
            Currently at <strong className="font-semibold text-zinc-950 dark:text-white">AbhiBus</strong>, leading mobile architecture for an enterprise DriverApp deployed directly on <strong className="font-semibold text-zinc-950 dark:text-white">Payswiff EPOS smart devices</strong>. The system operates as an offline-first distributed engine supporting ticket sales, built-in thermal receipt printing, Tap-to-Pay EMV/UPI payments, and AES-GCM/RSA data security across zero-connectivity highway corridors.
          </p>

          <p className="text-zinc-800 dark:text-zinc-200">
            Previously at <strong className="font-semibold text-zinc-950 dark:text-white">Jio-Fynd</strong>, architected Reliance Retail&apos;s flagship Tira beauty shopping app (
            <span className="font-semibold text-zinc-950 dark:text-white">10M+ downloads</span>,{" "}
            <span className="font-semibold text-zinc-950 dark:text-white">99.8% crash-free</span>
            ), built PixelBin (an AI photo editor with Flutter Isolates & Custom Canvas achieving{" "}
            <span className="font-semibold text-emerald-700 dark:text-emerald-400">40% latency reduction</span>
            ), and modernized Fynd Store OS with Jetpack Compose.
          </p>

          <p className="text-zinc-800 dark:text-zinc-200">
            I actively integrate <strong className="font-semibold text-zinc-950 dark:text-white">AI agentic environments</strong> (Claude Code, Antigravity, Cursor, and custom coding agents) into production workflows—accelerating automated test authoring, architectural refactoring, and CI/CD quality guardrails.
          </p>
        </div>

        {/* Highlighted Career Impact Stats Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-5 border-y border-zinc-200 dark:border-zinc-800">
          {QUICK_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-3.5 rounded-xl bg-zinc-50/80 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 text-center"
            >
              <div className="text-xl sm:text-2xl font-semibold text-zinc-950 dark:text-zinc-50 tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-600 dark:text-zinc-400 font-normal mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Social Links Row with Official Brand Colors */}
        <div className="flex flex-wrap items-center gap-3 pt-5 text-xs font-normal">
          <span className="font-mono uppercase text-[11px] text-zinc-500 mr-1">
            Connect:
          </span>
          <a
            href={PERSONAL_INFO.socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 transition-colors"
          >
            <LinkedInColoredIcon className="w-3.5 h-3.5" />
            <span className="font-medium">LinkedIn</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-400" />
          </a>
          <a
            href={PERSONAL_INFO.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 transition-colors"
          >
            <GitHubColoredIcon className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100" />
            <span className="font-medium">GitHub</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-400" />
          </a>
          <a
            href={PERSONAL_INFO.socialLinks.stackoverflow}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 transition-colors"
          >
            <StackOverflowColoredIcon className="w-3.5 h-3.5" />
            <span className="font-medium">Stack Overflow</span>
            <ArrowUpRight className="w-3 h-3 text-zinc-400" />
          </a>
        </div>
      </div>
    </section>
  );
}
