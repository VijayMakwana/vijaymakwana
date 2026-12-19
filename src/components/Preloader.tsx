"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { MonogramLogo } from "@/components/MonogramLogo";

const PRELOADER_WORDS = ["Hello", "Namaste", "Mobile Craft"];
const emptySubscribe = () => () => {};

function getClientPreloaderEligible(): boolean {
  if (typeof window === "undefined") return false;
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const seen = window.sessionStorage?.getItem("vm_preloader_seen");
  return !reduced && !seen;
}

/**
 * First-visit editorial preloader curtain inspired by the reference site:
 * dark #000 curtain, neon-green dot + greeting swap, inverted monogram reveal,
 * elliptical clip-path wipe, and synchronized [data-preloader] entrance gating.
 */
export function Preloader() {
  const initialEligible = useSyncExternalStore(
    emptySubscribe,
    getClientPreloaderEligible,
    () => false
  );
  const [phase, setPhase] = useState<"run" | "exit" | "hidden">("run");
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!initialEligible) {
      document.documentElement.removeAttribute("data-preloader");
      return;
    }

    const html = document.documentElement;
    html.setAttribute("data-preloader", "run");

    const wordInterval = window.setInterval(() => {
      setWordIndex((prev) =>
        prev < PRELOADER_WORDS.length ? prev + 1 : prev
      );
    }, 260);

    const exitTimer = window.setTimeout(() => {
      html.setAttribute("data-preloader", "reveal");
      setPhase("exit");
    }, 1050);

    const hideTimer = window.setTimeout(() => {
      html.removeAttribute("data-preloader");
      window.sessionStorage?.setItem("vm_preloader_seen", "1");
      setPhase("hidden");
    }, 1680);

    return () => {
      html.removeAttribute("data-preloader");
      window.sessionStorage?.setItem("vm_preloader_seen", "1");
      window.clearInterval(wordInterval);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, [initialEligible]);

  if (!initialEligible || phase === "hidden") return null;

  return (
    <div
      className={`vm-preloader ${phase === "exit" ? "vm-preloader-exit" : ""}`}
      data-preloader-root="true"
      aria-hidden="true"
    >
      <div className="vm-preloader-curtain">
        <div className="vm-preloader-slot">
          {wordIndex < PRELOADER_WORDS.length ? (
            <div className="vm-preloader-word" key={PRELOADER_WORDS[wordIndex]}>
              <span className="vm-preloader-dot" />
              <span>{PRELOADER_WORDS[wordIndex]}</span>
            </div>
          ) : (
            <div className="vm-preloader-logo">
              <MonogramLogo className="w-[140px] h-[84px]" inverted />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
