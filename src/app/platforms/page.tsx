"use client";

import React from "react";
import {
  MOBILE_PLATFORM_EXPERIENCE,
  PERSONAL_INFO,
} from "@/data/portfolio-data";
import { CardArtwork } from "@/components/CardArtwork";

const THUMB_COLORS = [
  "#5c8bd7",
  "#d1757d",
  "#c087ea",
  "#79dc75",
  "#e5c442",
  "#263348",
  "#5c8bd7",
];

export default function PlatformsPage() {
  return (
    <div className="vm-subpage-scroll">
      {/* Split layout matching reference /publication */}
      <section className="vm-platforms-layout">
        <div className="vm-platforms-left" data-enter="heading">
          <h1 className="vm-page-h1-left">
            From native Android &amp; iOS bridges to autonomous CI/CD.
          </h1>
          <p className="vm-page-lead-left">
            End-to-end mobile platform engineering across Android, Flutter, and
            iOS—spanning MethodChannel native code, Play Store &amp; App Store
            releases, automated validation, and production reliability.
          </p>

          {/* Education summary block */}
          <div className="vm-education-box">
            <div className="text-xs uppercase tracking-wider text-[#55595e]">
              Academic Foundation
            </div>
            <div className="text-base font-medium text-[#001524] mt-1">
              {PERSONAL_INFO.education.degree}
            </div>
            <div className="text-sm text-[#343a40] mt-0.5">
              {PERSONAL_INFO.education.institution}
            </div>
            <div className="text-xs text-[#596e85] mt-1">
              {PERSONAL_INFO.education.period} · Ahmedabad, India
            </div>
          </div>
        </div>

        <ul
          className="vm-platforms-list"
          aria-label="Mobile platform and release capabilities"
        >
          {MOBILE_PLATFORM_EXPERIENCE.map((item, idx) => (
            <React.Fragment key={item.title}>
              {idx > 0 && (
                <li aria-hidden="true">
                  <span className="vm-divider-h vm-platforms-divider" />
                </li>
              )}
              <li
                className="vm-platform-item"
                data-enter="item"
                style={
                  {
                    "--enter-delay": `${0.06 + idx * 0.04}s`,
                  } as React.CSSProperties
                }
              >
                <div className="vm-platform-thumb" aria-hidden="true">
                  <div className="vm-platform-thumb-back" />
                  <div
                    className="vm-platform-thumb-front"
                    style={{
                      backgroundColor: THUMB_COLORS[idx % THUMB_COLORS.length],
                    }}
                  >
                    <div className="w-8 h-8 opacity-90">
                      <CardArtwork id="platforms" />
                    </div>
                  </div>
                </div>

                <div className="vm-platform-text">
                  <div className="vm-platform-meta">
                    Capability 0{idx + 1} · Production Mobile
                  </div>
                  <h2 className="vm-platform-title">{item.title}</h2>
                  <p className="vm-platform-desc">{item.description}</p>
                </div>
              </li>
            </React.Fragment>
          ))}
        </ul>
      </section>
    </div>
  );
}
