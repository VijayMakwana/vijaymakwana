"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, FileText, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio-data";
import { usePortfolioUI } from "@/components/TransitionContext";
import { FormattedText } from "@/components/FormattedText";

export default function CareerPage() {
  const { openResumeModal } = usePortfolioUI();
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCES[0].id);

  const activeExp =
    EXPERIENCES.find((e) => e.id === selectedId) ?? EXPERIENCES[0];

  return (
    <div className="vm-subpage-scroll">
      <section className="vm-career-page">
        {/* Centered Editorial Intro */}
        <div className="vm-centered-intro">
          <h1 className="vm-page-h1-center" data-enter="heading">
            10+ years of turning mobile complexity into clarity.
          </h1>
          <p
            className="vm-page-lead-center"
            data-enter="text"
            style={{ "--enter-delay": "0.08s" } as React.CSSProperties}
          >
            From consumer commerce platforms reaching 10M+ downloads to
            offline-first distributed EPOS hardware systems—select any
            organization below to view role highlights inline.
          </p>
        </div>

        {/* Inline Organization Tabs (no drawer needed) */}
        <div
          className="vm-org-tabs-wrap"
          data-enter="item"
          style={{ "--enter-delay": "0.14s" } as React.CSSProperties}
        >
          <div
            className="vm-org-tabs"
            role="tablist"
            aria-label="Organisations"
          >
            {EXPERIENCES.map((exp) => {
              const isSelected = exp.id === activeExp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(exp.id)}
                  className={`vm-org-tab ${isSelected ? "vm-org-tab-active" : ""}`}
                >
                  <span className="vm-org-tab-top">
                    <span className="vm-org-tab-name">{exp.company}</span>
                    {exp.current && (
                      <span className="vm-org-current">Current</span>
                    )}
                  </span>
                  <span className="vm-org-tab-period">{exp.period}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Role Details Panel (replaces ExperienceDrawer cleanly) */}
        <article
          key={activeExp.id}
          role="tabpanel"
          aria-label={`${activeExp.company} experience`}
          className="vm-career-detail-card"
          data-enter="card"
        >
          <div className="vm-career-detail-head">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={activeExp.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="vm-exp-company-link"
                >
                  <span>{activeExp.company}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </a>
                {activeExp.current && (
                  <span className="vm-exp-present">Current Role</span>
                )}
              </div>

              <h2 className="vm-career-detail-role">{activeExp.role}</h2>

              <div className="vm-career-detail-meta">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#596e85]" />
                  <span>{activeExp.period}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#596e85]" />
                  <span>{activeExp.location}</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={openResumeModal}
              className="vm-career-cv-btn"
            >
              <FileText className="w-4 h-4 text-[#2bff06]" />
              <span>Preview &amp; Export CV</span>
              <ArrowUpRight className="w-4 h-4 text-white/80" />
            </button>
          </div>

          <div className="vm-career-detail-body">
            <ul className="vm-career-bullets">
              {activeExp.highlights.map((hl, i) => (
                <li key={i}>
                  <FormattedText text={hl} />
                </li>
              ))}
            </ul>

            {activeExp.previewImage && (
              <div className="vm-career-preview-img relative">
                <Image
                  src={activeExp.previewImage}
                  alt={`${activeExp.company} product preview`}
                  fill
                  className="object-cover object-top"
                />
              </div>
            )}
          </div>

          <div className="vm-career-detail-techs">
            {activeExp.technologies.map((tech) => (
              <span key={tech} className="vm-tag-pill">
                {tech}
              </span>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
