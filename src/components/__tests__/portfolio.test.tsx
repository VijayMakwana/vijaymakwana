import React from "react";
import { render, screen, fireEvent, act, within } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

const mockPush = vi.fn();
let mockPathname = "/";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({ push: mockPush }),
}));

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    className,
  }: {
    src: string;
    alt: string;
    className?: string;
  }) => React.createElement("img", { src, alt, className }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...rest
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

vi.mock("next/font/google", () => ({
  Outfit: () => ({ variable: "--font-outfit" }),
  Plus_Jakarta_Sans: () => ({ variable: "--font-display" }),
}));

const mockGenerateResumePDF = vi.fn();
vi.mock("@/lib/generate-pdf", () => ({
  generateResumePDF: () => mockGenerateResumePDF(),
}));

import HomePage from "@/app/page";
import SkillsPage from "@/app/skills/page";
import CareerPage from "@/app/career/page";
import PlatformsPage from "@/app/platforms/page";
import ProjectsPage from "@/app/projects/page";
import AboutPage from "@/app/about/page";
import { SiteShell } from "@/components/SiteShell";
import {
  EXPERIENCES,
  FEATURED_PROJECTS,
  MOBILE_PLATFORM_EXPERIENCE,
  SKILL_GROUPS,
  PERSONAL_INFO,
  QUICK_STATS,
} from "@/data/portfolio-data";

describe("Editorial Card-Deck Portfolio Redesign (F-1)", () => {
  beforeEach(() => {
    mockPathname = "/";
    mockPush.mockClear();
    mockGenerateResumePDF.mockClear();
  });

  it("AC-1: Home page renders headline, bio lead, social links, and 5 color-coded cards", () => {
    render(
      <SiteShell>
        <HomePage />
      </SiteShell>
    );

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Vijay Makwana|Mobile/i
    );
    expect(screen.getByText(PERSONAL_INFO.shortBio)).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      PERSONAL_INFO.socialLinks.linkedin
    );
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      PERSONAL_INFO.socialLinks.github
    );
    expect(
      screen.queryByRole("link", { name: /Stack Overflow/i })
    ).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /^Email$/i })).toHaveAttribute(
      "href",
      PERSONAL_INFO.socialLinks.email
    );

    const expectedCards = [
      { route: "/skills", number: "01" },
      { route: "/career", number: "02" },
      { route: "/platforms", number: "03" },
      { route: "/projects", number: "04" },
      { route: "/about", number: "05" },
    ];
    for (const { route, number } of expectedCards) {
      const links = screen
        .getAllByRole("link")
        .filter((el) => el.getAttribute("href") === route);
      expect(links.length).toBeGreaterThan(0);
      expect(screen.getAllByText(number).length).toBeGreaterThan(0);
    }
  });

  it("AC-2: Header renders monogram, 6 primary nav links on sub-pages, Let's Collab CTA, and no dark mode toggle", () => {
    mockPathname = "/career";
    render(
      <SiteShell>
        <CareerPage />
      </SiteShell>
    );

    expect(
      screen.getByRole("link", { name: /Vijay Makwana — Home/i })
    ).toHaveAttribute("href", "/");
    const nav = screen.getByRole("navigation", { name: /Primary/i });
    expect(nav).toBeInTheDocument();
    for (const href of [
      "/",
      "/skills",
      "/career",
      "/platforms",
      "/projects",
      "/about",
    ]) {
      const link = Array.from(nav.querySelectorAll("a")).find(
        (a) => a.getAttribute("href") === href
      );
      expect(link).toBeTruthy();
      if (href === "/career") {
        expect(link).toHaveAttribute("aria-current", "page");
      }
    }
    expect(
      screen.getByRole("button", { name: /Back to Cards/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/02 · Career/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Next: 03 Platforms/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Let’s Collab/i })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Toggle theme/i })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Back to Cards/i }));
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("AC-3: Career page displays all 4 organizations as inline tabs without a drawer", () => {
    mockPathname = "/career";
    render(
      <SiteShell>
        <CareerPage />
      </SiteShell>
    );

    const orgList = screen.getByRole("tablist", { name: /Organisations/i });
    for (const exp of EXPERIENCES) {
      const tab = within(orgList)
        .getAllByRole("tab")
        .find((b) => b.textContent?.includes(exp.company));
      expect(tab).toBeTruthy();
    }

    // Default inline detail panel shows Abhibus - Ixigo without any modal dialog
    expect(
      screen.queryByRole("dialog", { name: /Abhibus - Ixigo/i })
    ).not.toBeInTheDocument();
    const initialPanel = screen.getByRole("tabpanel", {
      name: /Abhibus - Ixigo experience/i,
    });
    expect(initialPanel).toBeInTheDocument();
    expect(initialPanel).toHaveTextContent(
      "Senior Software Engineer II (Mobile)"
    );
    expect(initialPanel).toHaveTextContent("Jan 2026 – Present");
    expect(initialPanel).toHaveTextContent("Hyderabad, India");
    expect(initialPanel).toHaveTextContent("Tap-to-Pay & Dynamic UPI");

    // Switch inline tab to Fynd (which includes previewImage)
    const fyndTab = within(orgList)
      .getAllByRole("tab")
      .find((b) => b.textContent?.includes("Fynd (Jio-Fynd)"))!;
    fireEvent.click(fyndTab);
    expect(fyndTab).toHaveAttribute("aria-selected", "true");

    const fyndPanel = screen.getByRole("tabpanel", {
      name: /Fynd \(Jio-Fynd\) experience/i,
    });
    expect(fyndPanel).toBeInTheDocument();
    expect(
      within(fyndPanel).getByAltText(/Fynd \(Jio-Fynd\) product preview/i)
    ).toBeInTheDocument();
  });

  it("AC-4: Persistent bottom Resume Pill opens ATS Resume Modal for PDF download and copies email with toast", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(
      <SiteShell>
        <HomePage />
      </SiteShell>
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Hey! Take the resume with you/i })
    );
    expect(screen.getByText(/Download CV \(PDF\)/i)).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Download CV \(PDF\)/i })
    );
    expect(mockGenerateResumePDF).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole("button", { name: /Close modal/i }));

    fireEvent.click(
      screen.getByRole("button", { name: /Copy email address/i })
    );
    expect(writeText).toHaveBeenCalledWith(PERSONAL_INFO.email);
    expect(
      await screen.findByText(/Email copied to clipboard/i)
    ).toBeInTheDocument();

    // Clipboard failure falls back gracefully to showing email toast
    writeText.mockRejectedValueOnce(new Error("Clipboard blocked"));
    fireEvent.click(
      screen.getByRole("button", { name: /Copy email address/i })
    );
    expect(
      await screen.findByText(new RegExp(`Email: ${PERSONAL_INFO.email}`, "i"))
    ).toBeInTheDocument();
  });

  it("AC-5: Clicking Let's Collab opens unblurred Contact Modal with direct channels, no fake form, and no Stack Overflow", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(
      <SiteShell>
        <HomePage />
      </SiteShell>
    );

    fireEvent.click(screen.getByRole("button", { name: /Let’s Collab/i }));

    const dialog = screen.getByRole("dialog", { name: /Contact Vijay Makwana/i });
    expect(dialog).toBeInTheDocument();
    expect(dialog.querySelector("form")).not.toBeInTheDocument();
    expect(within(dialog).queryByText(/Stack Overflow/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Let’s Talk/i })
    ).not.toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: PERSONAL_INFO.email })
    ).toHaveAttribute("href", `mailto:${PERSONAL_INFO.email}`);
    expect(
      screen.getByRole("link", { name: /Send Email/i })
    ).toHaveAttribute("href", `mailto:${PERSONAL_INFO.email}`);

    fireEvent.click(within(dialog).getByRole("button", { name: /Copy Email/i }));
    expect(writeText).toHaveBeenCalledWith(PERSONAL_INFO.email);
    expect(
      await screen.findByText(/Email copied to clipboard/i)
    ).toBeInTheDocument();

    writeText.mockRejectedValueOnce(new Error("Clipboard blocked"));
    fireEvent.click(within(dialog).getByRole("button", { name: /Copied/i }));
    expect(
      await screen.findByText(new RegExp(`Email: ${PERSONAL_INFO.email}`, "i"))
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /View & Download ATS CV/i })
    );
    expect(
      screen.queryByRole("dialog", { name: /Contact Vijay Makwana/i })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("dialog", { name: /ATS Resume Preview/i })
    ).toBeInTheDocument();
  });

  it("AC-6: Sub-pages render all skills, education, mobile platforms, projects with screenshots, and about bio", () => {
    mockPathname = "/skills";
    const { unmount: u1 } = render(
      <SiteShell>
        <SkillsPage />
      </SiteShell>
    );
    expect(
      screen.getAllByText(PERSONAL_INFO.education.institution).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByText(PERSONAL_INFO.education.degree).length
    ).toBeGreaterThan(0);
    for (const group of SKILL_GROUPS) {
      expect(screen.getAllByText(group.category).length).toBeGreaterThan(0);
    }
    u1();

    mockPathname = "/platforms";
    const { unmount: u2 } = render(
      <SiteShell>
        <PlatformsPage />
      </SiteShell>
    );
    for (const item of MOBILE_PLATFORM_EXPERIENCE) {
      expect(screen.getByText(item.title)).toBeInTheDocument();
      expect(screen.getByText(item.description)).toBeInTheDocument();
    }
    u2();

    mockPathname = "/projects";
    const { unmount: u3 } = render(
      <SiteShell>
        <ProjectsPage />
      </SiteShell>
    );
    for (const project of FEATURED_PROJECTS) {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    }
    u3();

    mockPathname = "/about";
    render(
      <SiteShell>
        <AboutPage />
      </SiteShell>
    );
    expect(screen.getByText(PERSONAL_INFO.longBio)).toBeInTheDocument();
    for (const stat of QUICK_STATS) {
      expect(screen.getByText(stat.label)).toBeInTheDocument();
    }
    expect(screen.getByText("Namaste!")).toBeInTheDocument();
    expect(screen.getByText("MCP & AI-Agentic Tooling")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Drop me Email/i })
    ).toHaveAttribute("href", `mailto:${PERSONAL_INFO.email}`);
  });

  it("Interactive flows: absent mobile drawer, carousel controls, skills tabs, projects filter & lightbox, and career CV button", () => {
    mockPathname = "/";
    const { unmount } = render(
      <SiteShell>
        <HomePage />
      </SiteShell>
    );

    // Confirm mobile navigation drawer & hamburger trigger have been removed
    expect(
      screen.queryByRole("button", { name: /Open navigation menu/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("navigation", { name: /Mobile navigation/i })
    ).not.toBeInTheDocument();

    // Ctrl-click on monogram logo preserves native link navigation without transition overlay
    fireEvent.click(screen.getByRole("link", { name: /Vijay Makwana — Home/i }), {
      ctrlKey: true,
    });
    expect(document.querySelector(".vm-transition-layer")).not.toBeInTheDocument();

    // Mobile carousel controls & touch swipe
    const carousel = document.querySelector("[data-card-carousel]")!;
    fireEvent.touchStart(carousel, { touches: [{ clientX: 250 }] });
    fireEvent.touchEnd(carousel, { changedTouches: [{ clientX: 120 }] });
    fireEvent.touchStart(carousel, { touches: [{ clientX: 100 }] });
    fireEvent.touchEnd(carousel, { changedTouches: [{ clientX: 220 }] });
    fireEvent.click(screen.getByRole("button", { name: /Next card/i }));
    fireEvent.click(screen.getByRole("button", { name: /Previous card/i }));
    fireEvent.click(screen.getByRole("button", { name: /Focus Projects card/i }));

    // Card click triggers opening loader + route push when motion is enabled
    vi.useFakeTimers();
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: false,
      media: "",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const desktopSkillsLink = screen
      .getAllByRole("link", { name: /Skills\s*01/i })[0];
    fireEvent.click(desktopSkillsLink);
    expect(document.body).toHaveTextContent(/Opening Skills…/i);
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(mockPush).toHaveBeenCalledWith("/skills");
    window.matchMedia = origMatchMedia;
    vi.useRealTimers();
    unmount();

    // Skills nav link uses consistent full-screen card loader & category filtering
    mockPathname = "/skills";
    const { unmount: uSkills, rerender: rerenderSkills } = render(
      <SiteShell>
        <SkillsPage />
      </SiteShell>
    );
    vi.useFakeTimers();
    const origMatchMediaSkills = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: false,
      media: "",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    fireEvent.click(screen.getByRole("link", { name: "Career" }));
    expect(document.querySelector(".vm-transition-layer")).toBeInTheDocument();
    expect(document.body).toHaveTextContent(/Opening Career…/i);
    act(() => {
      vi.advanceTimersByTime(400);
    });
    expect(mockPush).toHaveBeenCalledWith("/career");
    mockPathname = "/career";
    rerenderSkills(
      <SiteShell>
        <CareerPage />
      </SiteShell>
    );
    act(() => {
      vi.advanceTimersByTime(20);
    });
    expect(document.querySelector(".vm-transition-dissolving")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(350);
    });
    expect(document.querySelector(".vm-transition-layer")).not.toBeInTheDocument();
    window.matchMedia = origMatchMediaSkills;
    vi.useRealTimers();
    uSkills();

    mockPathname = "/skills";
    const { unmount: uSkillsFilter } = render(
      <SiteShell>
        <SkillsPage />
      </SiteShell>
    );
    fireEvent.click(screen.getByRole("tab", { name: "Mobile Platforms" }));
    expect(
      screen.queryByRole("heading", { name: "Testing & Quality" })
    ).not.toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("tab", { name: new RegExp(`All \\(${SKILL_GROUPS.length}\\)`) })
    );
    expect(
      screen.getByRole("heading", { name: "Testing & Quality" })
    ).toBeInTheDocument();
    uSkillsFilter();

    // Projects filter & lightbox
    mockPathname = "/projects";
    const { unmount: uProjects } = render(
      <SiteShell>
        <ProjectsPage />
      </SiteShell>
    );
    fireEvent.click(screen.getByRole("tab", { name: "EPOS / Enterprise" }));
    expect(
      screen.getByText("GDS DriverApp & White-Label EPOS Platform")
    ).toBeInTheDocument();
    expect(screen.queryByText("Tira: Online Beauty Shopping")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Android" }));
    expect(
      screen.getByRole("button", {
        name: /Inspect AbhiBus Android App & ixigo Host SDK screenshot 1/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /ixigo Trains \(SDK Host\)/i })
    ).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=com.ixigo.train.ixitrain&hl=en_IN&gl=IN"
    );

    fireEvent.click(screen.getByRole("tab", { name: "Flutter" }));
    expect(screen.getByText("PixelBin: AI Photo Editor")).toBeInTheDocument();
    expect(screen.queryByText("Tira: Online Beauty Shopping")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "AI & Tooling" }));
    expect(
      screen.getByText("MobileGenAI: Agentic Mobile Dev Platform")
    ).toBeInTheDocument();
    expect(
      screen.getByText("MCP Server + Confidence Gates")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "EPOS / Enterprise" }));
    expect(
      screen.getByText("GDS DriverApp & White-Label EPOS Platform")
    ).toBeInTheDocument();
    expect(screen.queryByText("Tira: Online Beauty Shopping")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "Android" }));
    expect(screen.getByText("10M+ Downloads")).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", {
        name: /Scroll AbhiBus Android App & ixigo Host SDK screenshots right/i,
      })
    );

    fireEvent.click(screen.getByRole("tab", { name: "Flutter" }));

    fireEvent.click(
      screen.getByRole("button", { name: /Inspect PixelBin: AI Photo Editor screenshot 1/i })
    );
    expect(
      screen.getByRole("dialog", { name: /Screenshot preview/i })
    ).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: /Screenshot preview/i })
    ).not.toBeInTheDocument();
    uProjects();

    // Career page Preview & Export CV button
    mockPathname = "/career";
    render(
      <SiteShell>
        <CareerPage />
      </SiteShell>
    );
    // Escape closes CollabDrawer and ResumeModal
    fireEvent.click(screen.getByRole("button", { name: /Preview & Export CV/i }));
    expect(screen.getByText(/Download CV \(PDF\)/i)).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByText(/Download CV \(PDF\)/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Let’s Collab/i }));
    expect(screen.getByRole("dialog", { name: /Contact Vijay Makwana/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: /Contact Vijay Makwana/i })
    ).not.toBeInTheDocument();
  });

  it("Preloader animates and exits when reduced motion is disabled", () => {
    vi.useFakeTimers();
    const origMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: false,
      media: "",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    window.sessionStorage.removeItem("vm_preloader_seen");

    const { container } = render(
      <SiteShell>
        <HomePage />
      </SiteShell>
    );
    expect(container.querySelector(".vm-preloader")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(container.querySelector(".vm-preloader-exit")).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(700);
    });
    expect(container.querySelector(".vm-preloader")).not.toBeInTheDocument();
    window.matchMedia = origMatchMedia;
    vi.useRealTimers();
  });

  it("generates ATS PDF resume containing updated AbhiBus SDK, Swift iOS, and MobileGenAI highlights", async () => {
    const jsPdfModule = await import("jspdf");
    const JsPdfCtor = jsPdfModule.default;
    const doc = new JsPdfCtor({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const renderedChunks: string[] = [];
    const origText = doc.text.bind(doc);
    const textSpy = vi.spyOn(doc, "text").mockImplementation(((
      txt: string | string[],
      x: number,
      y: number,
      options?: unknown
    ) => {
      if (typeof txt === "string") renderedChunks.push(txt);
      else if (Array.isArray(txt)) renderedChunks.push(txt.join(" "));
      return origText(txt, x, y, options as never);
    }) as typeof doc.text);
    const saveSpy = vi.spyOn(doc, "save").mockImplementation(() => doc);

    try {
      const { generateResumePDF: realGeneratePDF } = await vi.importActual<
        typeof import("@/lib/generate-pdf")
      >("@/lib/generate-pdf");

      realGeneratePDF(doc);

      expect(saveSpy).toHaveBeenCalledWith(
        "Vijay_Makwana_Senior_Mobile_Engineer_CV.pdf"
      );
      const fullText = renderedChunks.join(" ");
      expect(fullText).toContain("PROFESSIONAL SUMMARY");
      expect(fullText).toContain("TECHNICAL SKILLS");
      expect(fullText).toContain("PROFESSIONAL EXPERIENCE");
      expect(fullText).toContain("KEY PROJECTS");
      expect(fullText).toContain("EDUCATION");
      expect(fullText).toContain("AbhiBus Android App & ixigo Host SDK");
      expect(fullText).toContain("DealerSocket CRM");
      expect(fullText).toContain("Fynd Store OS");
      expect(fullText).toContain("GoFynd Shopping");
      expect(fullText).toContain("MobileGenAI");
      expect(fullText).toContain("ixigo Trains");
      expect(fullText).toContain("Swift");
      expect(fullText).not.toContain("`");
      expect(fullText).not.toContain("~95");
      expect(fullText).not.toContain("885");
      expect(fullText).not.toContain("~63");
      expect(fullText).not.toContain("670");
      expect(doc.getNumberOfPages()).toBe(2);
    } finally {
      textSpy.mockRestore();
      saveSpy.mockRestore();
    }
  });

  it("exports canonical Vercel metadataBase and OpenGraph URL", async () => {
    const { metadata } = await import("@/app/layout");
    expect(metadata.metadataBase?.toString()).toBe("https://vijaymakwana.vercel.app/");
    expect(metadata.openGraph?.url).toBe("https://vijaymakwana.vercel.app/");
  });
});
