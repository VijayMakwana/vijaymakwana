"use client";

import React, { useRef } from "react";
import { ArrowUpRight, Check, Copy, FileText, Mail, MapPin, Phone, X } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import { usePortfolioUI } from "@/components/TransitionContext";
import { useDialogA11y } from "@/lib/useDialogA11y";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";

export function CollabDrawer() {
  const { isCollabOpen, closeCollab, showToast, openResumeModal } =
    usePortfolioUI();
  const panelRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const [copied, setCopied] = React.useState(false);

  useDialogA11y(isCollabOpen, panelRef, closeCollab);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!isCollabOpen) return null;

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
      setCopied(true);
      showToast("Email copied to clipboard");
    } catch {
      showToast(`Email: ${PERSONAL_INFO.email}`);
    }
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="vm-modal-root">
      <div
        className="vm-modal-overlay"
        onClick={closeCollab}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Contact Vijay Makwana"
        tabIndex={-1}
        className="vm-collab-modal"
      >
        <div className="vm-collab-modal-top">
          <div>
            <span className="vm-collab-kicker">
              <span className="vm-collab-live-dot" aria-hidden="true" />
              Direct Contact
            </span>
            <h2 className="vm-collab-modal-heading">Let’s Connect</h2>
            <p className="vm-collab-modal-lead">
              Reach out directly via email, call, or profile links — no forms,
              straight to my inbox.
            </p>
          </div>
          <button
            type="button"
            onClick={closeCollab}
            className="vm-modal-close-btn"
            aria-label="Close contact modal"
          >
            <X className="w-5 h-5 text-[#001524]" strokeWidth={1.8} />
          </button>
        </div>

        {/* Dark High-Contrast Primary Email Card */}
        <div className="vm-collab-hero-card">
          <div className="vm-collab-hero-info">
            <span className="vm-collab-hero-eyebrow">Primary Inbox</span>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="vm-collab-hero-email"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>

          <div className="vm-collab-hero-actions">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="vm-collab-hero-send"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="vm-collab-hero-copy"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#2bff06]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2x2 Compact Bento Channel Grid */}
        <div className="vm-collab-links">
          <a
            href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
            className="vm-collab-channel"
          >
            <span className="vm-collab-channel-icon">
              <Phone className="w-4 h-4 text-[#001524]" />
            </span>
            <span className="vm-collab-channel-meta">
              <span className="vm-collab-channel-label">Phone</span>
              <span className="vm-collab-channel-value">
                {PERSONAL_INFO.phone}
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4 vm-collab-arrow" />
          </a>

          <a
            href={PERSONAL_INFO.socialLinks.linkedin}
            target="_blank"
            rel="noreferrer"
            className="vm-collab-channel"
          >
            <span className="vm-collab-channel-icon">
              <LinkedInIcon className="w-4 h-4 text-[#001524]" />
            </span>
            <span className="vm-collab-channel-meta">
              <span className="vm-collab-channel-label">LinkedIn</span>
              <span className="vm-collab-channel-value">
                vijay-makwana1511
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4 vm-collab-arrow" />
          </a>

          <a
            href={PERSONAL_INFO.socialLinks.github}
            target="_blank"
            rel="noreferrer"
            className="vm-collab-channel"
          >
            <span className="vm-collab-channel-icon">
              <GitHubIcon className="w-4 h-4 text-[#001524]" />
            </span>
            <span className="vm-collab-channel-meta">
              <span className="vm-collab-channel-label">GitHub</span>
              <span className="vm-collab-channel-value">
                github.com/vijaymakwana
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4 vm-collab-arrow" />
          </a>

          <button
            type="button"
            onClick={() => {
              closeCollab();
              openResumeModal();
            }}
            className="vm-collab-channel vm-collab-channel-resume w-full text-left"
          >
            <span className="vm-collab-channel-icon">
              <FileText className="w-4 h-4 text-[#001524]" />
            </span>
            <span className="vm-collab-channel-meta">
              <span className="vm-collab-channel-label">Resume (PDF)</span>
              <span className="vm-collab-channel-value">
                View &amp; Download ATS CV
              </span>
            </span>
            <ArrowUpRight className="w-4 h-4 vm-collab-arrow" />
          </button>
        </div>

        <p className="vm-collab-footnote">
          <MapPin className="w-3.5 h-3.5 text-[#596e85]" />
          <span>
            {PERSONAL_INFO.location} • Senior Mobile Engineer (
            {PERSONAL_INFO.experienceYears} yrs)
          </span>
        </p>
      </div>
    </div>
  );
}
