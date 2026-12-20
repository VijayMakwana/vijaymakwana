"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { MonogramLogo } from "@/components/MonogramLogo";
import { CardArtwork } from "@/components/CardArtwork";
import { PORTFOLIO_CARDS, type PortfolioCardItem } from "@/data/portfolio-data";
import {
  HOME_TRANSITION_CARD,
  type TransitionCardTarget,
  usePortfolioUI,
} from "@/components/TransitionContext";

interface NavEntry {
  label: string;
  href: string;
  card?: PortfolioCardItem;
}

const NAV_ITEMS: NavEntry[] = [
  { label: "Home", href: "/" },
  ...PORTFOLIO_CARDS.map((card) => ({
    label: card.title,
    href: card.href,
    card,
  })),
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { openCollab, navigateWithCard } = usePortfolioUI();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: TransitionCardTarget
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateWithCard(target);
  };

  return (
    <header className="vm-header">
      {/* Monogram Logo */}
      <Link
        href="/"
        onClick={(e) => handleNavClick(e, HOME_TRANSITION_CARD)}
        aria-label="Vijay Makwana — Home"
        className="vm-logo-link"
      >
        <MonogramLogo className="w-full h-full" />
      </Link>

      {/* Desktop Primary Nav (visible on sub-pages >= 1024x580) */}
      {!isHome && (
        <nav aria-label="Primary" className="vm-desktop-nav">
          <ul className="vm-desktop-nav-list">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href} className="vm-desktop-nav-item">
                  {item.card && (
                    <div className="vm-nav-mini" aria-hidden="true">
                      <div className="vm-mini-back" />
                      <div
                        className="vm-mini-front"
                        style={{ backgroundColor: item.card.color }}
                      >
                        <div className="vm-mini-art">
                          <CardArtwork id={item.card.id} />
                        </div>
                      </div>
                    </div>
                  )}
                  <Link
                    href={item.href}
                    onClick={(e) =>
                      handleNavClick(e, item.card ?? HOME_TRANSITION_CARD)
                    }
                    aria-current={isActive ? "page" : undefined}
                    className={`vm-desktop-nav-link ${
                      isActive ? "vm-desktop-nav-link-active" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                  {isActive && <span className="vm-nav-dots" aria-hidden="true" />}
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {/* Right CTA: Let's Collab */}
      <button
        type="button"
        onClick={openCollab}
        className="vm-collab-btn"
        aria-label="Let’s Collab"
      >
        <span className="vm-collab-label">Let’s Collab</span>
        <span className="vm-collab-icon" aria-hidden="true">
          <ArrowUpRight className="w-5 h-5 text-[#2bff06]" strokeWidth={2.2} />
        </span>
      </button>
    </header>
  );
}
