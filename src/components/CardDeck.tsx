"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PORTFOLIO_CARDS, type PortfolioCardItem } from "@/data/portfolio-data";
import { CardArtwork } from "@/components/CardArtwork";
import { usePortfolioUI } from "@/components/TransitionContext";

interface FanSlotGeometry {
  dx: number;
  dy: number;
  r: string;
}

// Symmetrical 5-card fanned arc around horizontal center (x=50%)
const FAN_SLOTS: FanSlotGeometry[] = [
  { dx: -472, dy: 44, r: "-11deg" },
  { dx: -240, dy: 14, r: "-5.5deg" },
  { dx: 0, dy: 0, r: "0deg" },
  { dx: 240, dy: 14, r: "5.5deg" },
  { dx: 472, dy: 44, r: "11deg" },
];

export function CardDeck() {
  const { navigateWithCard, transition } = usePortfolioUI();
  const [activeIndex, setActiveIndex] = useState(1); // Career centered initially on mobile like reference
  const touchStartX = useRef<number | null>(null);

  const handleCardClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    card: PortfolioCardItem,
    rotate: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    navigateWithCard(card, {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      rotate,
    });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx < -40) {
      setActiveIndex((prev) => Math.min(PORTFOLIO_CARDS.length - 1, prev + 1));
    } else if (dx > 40) {
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <>
      {/* Subtle pale blue-slate radial horizon arc behind the card fan */}
      <div className="vm-fan-horizon" aria-hidden="true" />

      {/* Desktop Symmetrical 5-Card Fanned Deck */}
      <div className="vm-fan" aria-label="Portfolio sections">
        {PORTFOLIO_CARDS.map((card, idx) => {
          const slot = FAN_SLOTS[idx];
          const isLaunching =
            transition.active && transition.card?.id === card.id;
          return (
            <div
              key={card.id}
              className="vm-fan-slot"
              data-enter="card"
              data-transition-hidden={isLaunching ? "true" : undefined}
              style={
                {
                  "--dx": slot.dx,
                  "--dy": slot.dy,
                  "--r": slot.r,
                  "--enter-delay": `${0.16 + idx * 0.05}s`,
                } as React.CSSProperties
              }
            >
              <Link
                href={card.href}
                onClick={(e) => handleCardClick(e, card, slot.r)}
                className="vm-card vm-fan-link"
                style={{ backgroundColor: card.color }}
              >
                <span className="vm-card-title">{card.title}</span>{" "}
                <span className="vm-card-number">{card.number}</span>
                <span className="sr-only">
                  {" "}
                  — {card.description}. Open section
                </span>
                <span className="vm-card-art">
                  <CardArtwork id={card.id} />
                </span>
                <span className="vm-card-bottom-row" aria-hidden="true">
                  <span className="vm-card-footer">{card.slug}</span>
                  <span className="vm-card-open-pill">
                    <span>Open</span>
                    <ArrowUpRight className="vm-card-open-icon" strokeWidth={2.2} />
                  </span>
                </span>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet Touch-Swipeable Card Carousel */}
      <div
        className="vm-carousel"
        data-card-carousel="true"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label="Portfolio section cards"
      >
        <div className="vm-carousel-track">
          {PORTFOLIO_CARDS.map((card, idx) => {
            const offset = idx - activeIndex;
            const tx = offset * 184;
            const ty = Math.abs(offset) * 14;
            const rot = offset * 8;
            const scale = offset === 0 ? 1 : 0.9;
            const zIndex = 10 - Math.abs(offset);
            const isLaunching =
              transition.active && transition.card?.id === card.id;

            return (
              <div
                key={card.id}
                className="vm-carousel-slot"
                data-transition-hidden={isLaunching ? "true" : undefined}
                style={
                  {
                    "--tx": `${tx}px`,
                    "--ty": `${ty}px`,
                    "--rot": `${rot}deg`,
                    "--sx": scale,
                    zIndex,
                  } as React.CSSProperties
                }
              >
                <Link
                  href={card.href}
                  tabIndex={offset === 0 ? 0 : -1}
                  aria-hidden={offset !== 0 ? true : undefined}
                  onClick={(e) => {
                    if (offset !== 0) {
                      e.preventDefault();
                      setActiveIndex(idx);
                      return;
                    }
                    handleCardClick(e, card, `${rot}deg`);
                  }}
                  className="vm-card vm-carousel-link"
                  style={{ backgroundColor: card.color }}
                >
                  <span className="vm-card-title">{card.title}</span>{" "}
                  <span className="vm-card-number">{card.number}</span>
                  <span className="sr-only">
                    {" "}
                    — {card.description}. Open section
                  </span>
                  <span className="vm-card-art">
                    <CardArtwork id={card.id} />
                  </span>
                  <span className="vm-card-bottom-row" aria-hidden="true">
                    <span className="vm-card-footer">{card.slug}</span>
                    <span className="vm-card-open-pill">
                      <span>Open</span>
                      <ArrowUpRight className="vm-card-open-icon" strokeWidth={2.2} />
                    </span>
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Carousel controls for keyboard & tap navigation */}
        <div className="vm-carousel-controls">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
            disabled={activeIndex === 0}
            className="vm-carousel-arrow"
            aria-label="Previous card"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="vm-carousel-dots">
            {PORTFOLIO_CARDS.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="vm-carousel-dot-btn"
                aria-label={`Focus ${card.title} card`}
              >
                <span
                  className={`vm-carousel-dot ${
                    idx === activeIndex ? "vm-carousel-dot-active" : ""
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) =>
                Math.min(PORTFOLIO_CARDS.length - 1, prev + 1)
              )
            }
            disabled={activeIndex === PORTFOLIO_CARDS.length - 1}
            className="vm-carousel-arrow"
            aria-label="Next card"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}
