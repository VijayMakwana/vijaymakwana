"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Download, Copy, Check } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { usePortfolioUI } from "@/components/TransitionContext";

/**
 * Persistent bottom pill bar inspired by the reference site's resume/email bar:
 * - Hovering the resume CTA triggers a subtle page-wide grayscale backdrop.
 * - Clicking opens Vijay's ATS Resume modal (with PDF download).
 * - Clicking the copy icon copies Vijay's email address & triggers a dark toast.
 */
export function ResumePill() {
  const { openResumeModal, showToast } = usePortfolioUI();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PERSONAL_INFO.email);
      } else {
        const input = document.createElement("input");
        input.value = PERSONAL_INFO.email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setCopyState("copied");
      showToast("Email copied to clipboard");
    } catch {
      setCopyState("failed");
      showToast(`Email: ${PERSONAL_INFO.email}`);
    }
    window.setTimeout(() => setCopyState("idle"), 2000);
  };

  return (
    <>
      {/* Page-wide subtle grayscale backdrop on resume pill hover/focus */}
      <div className="vm-resume-grayscale" aria-hidden="true" />

      <div
        className="vm-resume-pill"
        data-resume-bar="true"
      >
        <button
          type="button"
          onClick={openResumeModal}
          data-resume-cta="true"
          className="vm-resume-cta"
          aria-label="Hey! Take the resume with you"
        >
          <span className="vm-resume-avatar-wrap relative">
            <Image
              src={PERSONAL_INFO.avatarUrl}
              alt={PERSONAL_INFO.name}
              fill
              className="vm-resume-avatar-img"
            />
          </span>

          <span className="vm-resume-labels">
            <span className="vm-resume-label vm-label-default">
              Hey! Take the resume with you
            </span>
            <span className="vm-resume-label vm-label-hover">
              View &amp; download ATS CV
            </span>
            <span className="vm-resume-label vm-label-copy">
              Copy {PERSONAL_INFO.email}
            </span>
            <span className="vm-resume-label vm-label-copied">
              Copied to clipboard!
            </span>
          </span>

          <Download className="vm-resume-download-icon" aria-hidden="true" />
        </button>

        <span className="vm-resume-divider" aria-hidden="true" />

        <button
          type="button"
          onClick={handleCopyEmail}
          data-copy-email="true"
          data-copy-state={copyState !== "idle" ? copyState : undefined}
          className="vm-resume-copy-btn"
          aria-label="Copy email address"
          title={`Copy ${PERSONAL_INFO.email}`}
        >
          {copyState === "copied" ? (
            <Check className="vm-resume-copy-icon text-[#2bff06]" />
          ) : (
            <Copy className="vm-resume-copy-icon" />
          )}
        </button>
      </div>
    </>
  );
}
