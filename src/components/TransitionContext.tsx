"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { PortfolioCardItem } from "@/data/portfolio-data";

export interface CardLaunchRect {
  left: number;
  top: number;
  width: number;
  height: number;
  rotate?: string;
}

export type TransitionCardTarget =
  | PortfolioCardItem
  | {
      id: "home";
      number: string;
      title: string;
      href: string;
      color: string;
    };

export const HOME_TRANSITION_CARD: TransitionCardTarget = {
  id: "home",
  number: "00",
  title: "Home",
  href: "/",
  color: "#001524",
};

export interface TransitionState {
  active: boolean;
  phase: "idle" | "launching" | "dissolving";
  card: TransitionCardTarget | null;
  originRect: CardLaunchRect | null;
}

interface PortfolioUIContextValue {
  isCollabOpen: boolean;
  openCollab: () => void;
  closeCollab: () => void;
  isMobileNavOpen: boolean;
  toggleMobileNav: () => void;
  closeMobileNav: () => void;
  isResumeModalOpen: boolean;
  openResumeModal: () => void;
  closeResumeModal: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  transition: TransitionState;
  navigateWithCard: (card: TransitionCardTarget, originRect?: CardLaunchRect) => void;
  navigateBack: () => void;
}

const PortfolioUIContext = createContext<PortfolioUIContextValue | null>(null);

export function PortfolioUIProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const prevPathnameRef = useRef<string>(pathname);
  const navTimerRef = useRef<number | null>(null);
  const startDissolveTimerRef = useRef<number | null>(null);
  const dissolveTimerRef = useRef<number | null>(null);
  const transitionActiveRef = useRef<boolean>(false);

  const [isCollabOpen, setIsCollabOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [transition, setTransition] = useState<TransitionState>({
    active: false,
    phase: "idle",
    card: null,
    originRect: null,
  });

  // Sync HTML attributes for global stage shift & scroll locking
  useEffect(() => {
    const html = document.documentElement;
    if (isMobileNavOpen) {
      html.setAttribute("data-mobile-nav-open", "true");
    } else {
      html.removeAttribute("data-mobile-nav-open");
    }
  }, [isMobileNavOpen]);

  useEffect(() => {
    const html = document.documentElement;
    if (isCollabOpen) {
      html.setAttribute("data-drawer-open", "true");
    } else {
      html.removeAttribute("data-drawer-open");
    }
  }, [isCollabOpen]);

  // Orchestrate route dissolve + fast subsequent entrance
  useEffect(() => {
    const html = document.documentElement;

    if (prevPathnameRef.current !== pathname) {
      html.setAttribute("data-navigated", "true");
      html.setAttribute("data-entrance", "fast");
      prevPathnameRef.current = pathname;
    }

    if (startDissolveTimerRef.current !== null) {
      window.clearTimeout(startDissolveTimerRef.current);
      startDissolveTimerRef.current = null;
    }
    if (dissolveTimerRef.current !== null) {
      window.clearTimeout(dissolveTimerRef.current);
      dissolveTimerRef.current = null;
    }

    if (!transitionActiveRef.current) {
      html.removeAttribute("data-transition-phase");
      html.removeAttribute("data-transition-reveal");
      return;
    }

    startDissolveTimerRef.current = window.setTimeout(() => {
      html.setAttribute("data-transition-reveal", "true");
      setTransition((prev) =>
        prev.active ? { ...prev, phase: "dissolving" } : prev
      );
    }, 16);

    dissolveTimerRef.current = window.setTimeout(() => {
      transitionActiveRef.current = false;
      html.removeAttribute("data-transition-phase");
      html.removeAttribute("data-transition-reveal");
      setTransition({
        active: false,
        phase: "idle",
        card: null,
        originRect: null,
      });
    }, 340);

    return () => {
      if (startDissolveTimerRef.current !== null) {
        window.clearTimeout(startDissolveTimerRef.current);
        startDissolveTimerRef.current = null;
      }
      if (dissolveTimerRef.current !== null) {
        window.clearTimeout(dissolveTimerRef.current);
        dissolveTimerRef.current = null;
      }
    };
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
      if (dissolveTimerRef.current !== null)
        window.clearTimeout(dissolveTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openCollab = useCallback(() => {
    setIsMobileNavOpen(false);
    setIsCollabOpen(true);
  }, []);

  const closeCollab = useCallback(() => setIsCollabOpen(false), []);
  const toggleMobileNav = useCallback(
    () => setIsMobileNavOpen((prev) => !prev),
    []
  );
  const closeMobileNav = useCallback(() => setIsMobileNavOpen(false), []);
  const openResumeModal = useCallback(() => setIsResumeModalOpen(true), []);
  const closeResumeModal = useCallback(() => setIsResumeModalOpen(false), []);

  const navigateWithCard = useCallback(
    (card: TransitionCardTarget, originRect?: CardLaunchRect) => {
      setIsCollabOpen(false);
      setIsMobileNavOpen(false);
      if (card.href === pathname) return;

      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        router.push(card.href);
        return;
      }

      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }

      const html = document.documentElement;
      html.setAttribute("data-transition-phase", "running");
      html.removeAttribute("data-transition-reveal");

      transitionActiveRef.current = true;
      setTransition({
        active: true,
        phase: "launching",
        card,
        originRect: originRect ?? null,
      });

      navTimerRef.current = window.setTimeout(() => {
        router.push(card.href);
      }, 360);
    },
    [pathname, router]
  );

  const navigateBack = useCallback(() => {
    navigateWithCard(HOME_TRANSITION_CARD);
  }, [navigateWithCard]);

  return (
    <PortfolioUIContext.Provider
      value={{
        isCollabOpen,
        openCollab,
        closeCollab,
        isMobileNavOpen,
        toggleMobileNav,
        closeMobileNav,
        isResumeModalOpen,
        openResumeModal,
        closeResumeModal,
        toastMessage,
        showToast,
        transition,
        navigateWithCard,
        navigateBack,
      }}
    >
      {children}
    </PortfolioUIContext.Provider>
  );
}

export function usePortfolioUI() {
  const ctx = useContext(PortfolioUIContext);
  if (!ctx) {
    throw new Error("usePortfolioUI must be used inside PortfolioUIProvider");
  }
  return ctx;
}
