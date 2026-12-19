"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PORTFOLIO_CARDS } from "@/data/portfolio-data";
import { CardArtwork } from "@/components/CardArtwork";
import { usePortfolioUI } from "@/components/TransitionContext";

interface BackToHomeLinkProps {
  label?: string;
}

export function BackToHomeLink({
  label = "Back to Cards",
}: BackToHomeLinkProps) {
  const pathname = usePathname();
  const { navigateBack, navigateWithCard } = usePortfolioUI();

  const currentIdx = PORTFOLIO_CARDS.findIndex((c) => c.href === pathname);
  const currentCard = currentIdx >= 0 ? PORTFOLIO_CARDS[currentIdx] : null;
  const nextCard =
    currentIdx >= 0
      ? PORTFOLIO_CARDS[(currentIdx + 1) % PORTFOLIO_CARDS.length]
      : null;

  return (
    <div className="vm-detail-nav" data-enter="item">
      <button
        type="button"
        onClick={navigateBack}
        className="vm-back-link"
        aria-label={label}
      >
        <ArrowLeft className="vm-back-link-icon w-4 h-4" strokeWidth={2.2} />
        <span>{label}</span>
      </button>

      {currentCard && (
        <div className="vm-detail-meta-group">
          <span
            className="vm-detail-card-badge"
            style={{
              backgroundColor: currentCard.color,
            }}
          >
            <span className="vm-detail-card-mini" aria-hidden="true">
              <CardArtwork id={currentCard.id} />
            </span>
            <span>
              {currentCard.number} · {currentCard.title}
            </span>
          </span>

          {nextCard && (
            <Link
              href={nextCard.href}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                navigateWithCard(nextCard);
              }}
              className="vm-next-card-link"
            >
              <span
                className="vm-detail-card-dot"
                style={{ backgroundColor: nextCard.color }}
                aria-hidden="true"
              />
              <span>
                Next: {nextCard.number} {nextCard.title}
              </span>
              <ArrowRight className="w-3.5 h-3.5 vm-next-card-icon" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
