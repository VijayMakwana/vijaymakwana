"use client";

import React, { useState } from "react";
import {
  FOUNDATION_MILESTONES,
  PERSONAL_INFO,
  SKILL_GROUPS,
} from "@/data/portfolio-data";

export default function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const visibleGroups =
    selectedCategory === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === selectedCategory);

  return (
    <div className="vm-subpage-scroll">
      {/* Top Editorial Split: Foundation Intro (Left) + Education & Career Timeline (Right) */}
      <section className="vm-skills-top">
        <div className="vm-skills-intro" data-enter="heading">
          <h1 className="vm-page-h1-left">
            The foundation behind 10+ years of mobile craft.
          </h1>
          <p className="vm-page-lead-left">
            From computer engineering fundamentals at{" "}
            <strong className="font-medium text-[#001524]">
              {PERSONAL_INFO.education.institution}
            </strong>{" "}
            ({PERSONAL_INFO.education.degree}, {PERSONAL_INFO.education.period}) to
            shipping 10M+ download consumer platforms and offline-first EPOS
            hardware systems.
          </p>
        </div>

        {/* Vertical Milestone Timeline matching reference /education */}
        <div
          className="vm-timeline"
          data-enter="item"
          style={{ "--enter-delay": "0.1s" } as React.CSSProperties}
          aria-label="Academic and career timeline"
        >
          <div className="vm-timeline-line" aria-hidden="true" />
          <ul className="vm-timeline-list">
            {FOUNDATION_MILESTONES.map((m) => (
              <li
                key={m.year}
                className={`vm-timeline-item ${
                  m.active ? "vm-timeline-item-active" : ""
                }`}
              >
                <div className="vm-timeline-year">{m.year}</div>
                <div className="vm-timeline-body">
                  <div className="vm-timeline-label">{m.label}</div>
                  <div className="vm-timeline-title">{m.title}</div>
                  <div className="vm-timeline-subtitle">{m.subtitle}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hairline gradient divider */}
      <div className="vm-section-divider" aria-hidden="true" />

      {/* Technical Skills Matrix (all 10 groups) */}
      <section className="vm-skills-matrix-section" aria-label="Technical Skills">
        <div className="vm-skills-header" data-enter="text">
          <div>
            <h2 className="vm-section-h2">Skills &amp; Technologies</h2>
            <p className="vm-section-sub">
              Core languages, mobile frameworks, hardware SDKs, and AI-agentic
              workflows used in production.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="vm-filter-chips" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              className={`vm-chip ${
                selectedCategory === "All" ? "vm-chip-active" : ""
              }`}
            >
              All ({SKILL_GROUPS.length})
            </button>
            {SKILL_GROUPS.map((group) => (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === group.category}
                onClick={() => setSelectedCategory(group.category)}
                className={`vm-chip ${
                  selectedCategory === group.category ? "vm-chip-active" : ""
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        <div className="vm-skills-grid">
          {visibleGroups.map((group, idx) => (
            <article
              key={group.category}
              className="vm-skill-card"
              data-enter="card"
              style={
                {
                  "--enter-delay": `${0.05 + idx * 0.03}s`,
                } as React.CSSProperties
              }
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="vm-skill-card-title">{group.category}</h3>
                <span className="text-xs font-medium text-[#596e85]">
                  {group.skills.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="vm-tag-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
