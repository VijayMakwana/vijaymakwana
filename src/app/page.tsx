"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolio-data";
import {
  GitHubIcon,
  GmailIcon,
  LinkedInIcon,
} from "@/components/BrandIcons";
import { CardDeck } from "@/components/CardDeck";

export default function HomePage() {
  const socials = [
    {
      label: "LinkedIn",
      href: PERSONAL_INFO.socialLinks.linkedin,
      icon: <LinkedInIcon className="w-full h-full" />,
    },
    {
      label: "GitHub",
      href: PERSONAL_INFO.socialLinks.github,
      icon: <GitHubIcon className="w-full h-full" />,
    },
    {
      label: "Email",
      href: PERSONAL_INFO.socialLinks.email,
      icon: <GmailIcon className="w-full h-full" />,
    },
  ];

  return (
    <div className="vm-home-stage">
      <section aria-label={PERSONAL_INFO.heroHeadline} className="vm-hero">
        <h1 className="vm-hero-title" data-enter="heading">
          {PERSONAL_INFO.name} — {PERSONAL_INFO.title}.
        </h1>

        <p
          className="vm-hero-lead"
          data-enter="text"
          style={{ "--enter-delay": "0.08s" } as React.CSSProperties}
        >
          {PERSONAL_INFO.shortBio}
        </p>

        <ul
          aria-label="Social profiles"
          className="vm-social-row"
          data-enter="item"
          style={{ "--enter-delay": "0.14s" } as React.CSSProperties}
        >
          {socials.map((item, idx) => (
            <React.Fragment key={item.label}>
              {idx > 0 && (
                <li aria-hidden="true" className="vm-social-divider-item">
                  <span className="vm-divider-v vm-social-divider" />
                </li>
              )}
              <li className="vm-social-item">
                <a
                  href={item.href}
                  target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={item.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  aria-label={item.label}
                  title={item.label}
                  className="vm-social-link"
                >
                  <span className="vm-social-icon">{item.icon}</span>
                </a>
              </li>
            </React.Fragment>
          ))}
        </ul>
      </section>

      <CardDeck />
    </div>
  );
}
