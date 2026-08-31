"use client";

import React, { useState } from "react";
import { Copy, Check, ArrowUpRight, Send } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";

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

function GmailColoredIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22 5.5v13a1.5 1.5 0 0 1-1.5 1.5H18V9.75L12 14.25 6 9.75V20H3.5A1.5 1.5 0 0 1 2 18.5v-13C2 4.12 3.58 3.25 4.7 4.1L12 9.58l7.3-5.48C20.42 3.25 22 4.12 22 5.5z"
      />
      <path
        fill="#EA4335"
        d="M18 20V9.75L12 14.25 6 9.75V20h3.5v-6.5l2.5 1.88 2.5-1.88V20z"
      />
      <path
        fill="#FBBC05"
        d="M2 5.5C2 4.12 3.58 3.25 4.7 4.1L12 9.58V14.25L6 9.75V20H3.5A1.5 1.5 0 0 1 2 18.5z"
      />
      <path
        fill="#34A853"
        d="M22 5.5c0-1.38-1.58-2.25-2.7-1.4L12 9.58v4.67l6-4.5V20h2.5a1.5 1.5 0 0 0 1.5-1.5z"
      />
    </svg>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-16 border-t border-zinc-200 dark:border-zinc-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="p-8 sm:p-12 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center flex flex-col items-center shadow-xs">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50">
            Let&apos;s build something high-impact together.
          </h2>
          <p className="text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300 mt-2 max-w-lg leading-relaxed">
            I&apos;m available for Senior / Staff Mobile Engineering, Android Architecture, and Lead opportunities across India and remote.
          </p>

          {/* Email Action Box */}
          <div className="flex flex-col sm:flex-row items-center gap-2.5 mt-6">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-950 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-950 text-xs sm:text-sm font-semibold transition-colors shadow-sm"
            >
              <GmailColoredIcon className="w-4 h-4" />
              <span>{PERSONAL_INFO.email}</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm font-medium transition-colors bg-white dark:bg-zinc-900 shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          {/* Social Profiles Row */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-medium">
            <a
              href={PERSONAL_INFO.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 transition-colors"
            >
              <LinkedInColoredIcon className="w-4 h-4" />
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400" />
            </a>
            <a
              href={PERSONAL_INFO.socialLinks.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 transition-colors"
            >
              <GitHubColoredIcon className="w-4 h-4 text-zinc-900 dark:text-zinc-100" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400" />
            </a>
            <a
              href={PERSONAL_INFO.socialLinks.stackoverflow}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 transition-colors"
            >
              <StackOverflowColoredIcon className="w-4 h-4" />
              <span>Stack Overflow</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
