"use client";

import React from "react";
import Image from "next/image";
import { Send } from "lucide-react";
import { PERSONAL_INFO, QUICK_STATS } from "@/data/portfolio-data";
import { GmailIcon } from "@/components/BrandIcons";

const CURRENT_FOCUS_TAGS = [
  "Multi-Module Android SDKs",
  "Native Swift iOS & Flutter",
  "Offline-First EPOS Systems",
  "MCP & AI-Agentic Tooling",
  "Maestro & Automated Testing",
  "Next.js & Spring Boot",
];

export default function AboutPage() {
  return (
    <div className="vm-subpage-scroll vm-about-viewport">
      <section className="vm-about-page">
        <div className="vm-about-grid">
          {/* Left / Center Editorial Story matching reference /about */}
          <div className="vm-about-story">
            <h1 className="vm-page-h1-center" data-enter="heading">
              More curious than certain — built for scale.
            </h1>

            <p
              className="vm-about-bio"
              data-enter="text"
              style={{ "--enter-delay": "0.08s" } as React.CSSProperties}
            >
              {PERSONAL_INFO.longBio}
            </p>

            {/* Quick Stats */}
            <div
              className="vm-about-stats"
              data-enter="item"
              style={{ "--enter-delay": "0.12s" } as React.CSSProperties}
            >
              {QUICK_STATS.map((stat) => (
                <div key={stat.label} className="vm-stat-card">
                  <div className="text-base font-medium text-[#001524]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#596e85] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Focus Pills matching reference "Things I'm Currently into" */}
            <div
              className="mt-5 text-center"
              data-enter="item"
              style={{ "--enter-delay": "0.16s" } as React.CSSProperties}
            >
              <div className="text-xs font-light text-[#596e85] mb-2">
                Core focus &amp; craft
              </div>
              <div className="flex flex-wrap justify-center gap-1.5 max-w-xl mx-auto">
                {CURRENT_FOCUS_TAGS.map((tag) => (
                  <span key={tag} className="vm-tag-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Drop me Email Pill matching reference /about */}
            <div className="mt-5 flex justify-center">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="vm-action-pill"
              >
                <span className="vm-action-pill-icon">
                  <GmailIcon className="w-5 h-5 text-[#ea4335]" />
                </span>
                <span className="vm-divider-v vm-action-pill-divider" />
                <span className="vm-action-pill-text">
                  <span className="vm-action-pill-label">CONNECT</span>
                  <span className="vm-action-pill-title">Drop me Email</span>
                </span>
                <Send className="w-4 h-4 text-[#596e85] ml-auto" />
              </a>
            </div>
          </div>

          {/* Right Portrait Card with Neon Greeting Bubble matching reference /about */}
          <div
            className="vm-about-portrait-wrap"
            data-enter="image"
            style={{ "--enter-delay": "0.14s" } as React.CSSProperties}
          >
            <div className="vm-about-greeting-badge">Namaste!</div>
            <div className="vm-about-portrait-card relative">
              <Image
                src={PERSONAL_INFO.avatarUrl}
                alt={PERSONAL_INFO.name}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
