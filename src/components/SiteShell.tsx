"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  PortfolioUIProvider,
  usePortfolioUI,
} from "@/components/TransitionContext";
import { Preloader } from "@/components/Preloader";
import { SiteHeader } from "@/components/SiteHeader";
import { ResumePill } from "@/components/ResumePill";
import { CollabDrawer } from "@/components/CollabDrawer";
import { ResumeModal } from "@/components/ResumeModal";
import { PORTFOLIO_CARDS } from "@/data/portfolio-data";
import { BackToHomeLink } from "@/components/BackToHomeLink";
import { CardArtwork } from "@/components/CardArtwork";
import { MonogramLogo } from "@/components/MonogramLogo";

function SiteShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeCard = PORTFOLIO_CARDS.find((c) => c.href === pathname);
  const themeVars = activeCard
    ? ({
        "--vm-card-accent": activeCard.color,
        "--vm-card-accent-soft": `${activeCard.color}12`,
        "--vm-card-accent-tint": `${activeCard.color}20`,
        "--vm-card-accent-border": `${activeCard.color}42`,
      } as React.CSSProperties)
    : undefined;
  const {
    isResumeModalOpen,
    closeResumeModal,
    toastMessage,
    transition,
  } = usePortfolioUI();

  const origin = transition.originRect;
  const cloneVars = origin
    ? ({
        "--from-left": `${origin.left}px`,
        "--from-top": `${origin.top}px`,
        "--from-w": `${origin.width}px`,
        "--from-h": `${origin.height}px`,
        "--from-rot": origin.rotate ?? "0deg",
      } as React.CSSProperties)
    : undefined;

  return (
    <>
      <Preloader />

      <div
        className={`vm-viewport ${isHome ? "vm-viewport-home" : ""}`}
        data-adaptive="true"
        data-card-theme={activeCard?.id}
        style={themeVars}
      >
        <div className="vm-stage">
          <SiteHeader />

          <main
            className={isHome ? "vm-main vm-main-home" : "vm-main vm-main-scroll"}
          >
            {!isHome && (
              <div className="vm-detail-nav-shell">
                <BackToHomeLink />
              </div>
            )}
            {children}
          </main>

          <footer className="vm-resume-dock" aria-label="Quick resume and contact">
            <ResumePill />
          </footer>

          {/* Floating Toast Notification */}
          {toastMessage && (
            <div role="status" aria-live="polite" className="vm-toast">
              <CheckCircle2 className="w-5 h-5 text-[#2bff06] shrink-0" />
              <span className="vm-toast-text">{toastMessage}</span>
            </div>
          )}

          {/* Color-matched Card Lift + Flood Route Transition Loader */}
          {transition.active && transition.card && (
            <div
              className={`vm-transition-layer ${
                transition.phase === "dissolving" ? "vm-transition-dissolving" : ""
              }`}
              data-active="true"
              aria-hidden="true"
            >
              <div
                className="vm-transition-flood"
                style={{ backgroundColor: transition.card.color }}
              />
              <div
                className={`vm-transition-clone ${
                  origin ? "vm-transition-clone-from-rect" : ""
                }`}
                style={cloneVars}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className="text-xl font-medium"
                    style={{ color: transition.card.color }}
                  >
                    {transition.card.title}
                  </span>
                  <span
                    className="text-xl font-normal"
                    style={{ color: transition.card.color }}
                  >
                    {transition.card.number}
                  </span>
                </div>
                <div
                  className="w-24 h-24 rounded-2xl flex items-center justify-center p-3"
                  style={{
                    backgroundColor:
                      transition.card.id === "home"
                        ? "#fdfefd"
                        : transition.card.color,
                  }}
                >
                  {transition.card.id === "home" ? (
                    <MonogramLogo className="w-full h-full" />
                  ) : (
                    <CardArtwork id={transition.card.id} />
                  )}
                </div>
                <div className="flex flex-col items-center gap-2 w-full">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[#001524]">
                    <Loader2
                      className="w-3.5 h-3.5 animate-spin"
                      style={{ color: transition.card.color }}
                    />
                    <span>Opening {transition.card.title}…</span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-[#f0f2f5] overflow-hidden">
                    <div
                      className="h-full vm-transition-bar"
                      style={{ backgroundColor: transition.card.color }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <CollabDrawer />
      <ResumeModal isOpen={isResumeModalOpen} onClose={closeResumeModal} />
    </>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <PortfolioUIProvider>
      <SiteShellInner>{children}</SiteShellInner>
    </PortfolioUIProvider>
  );
}
