import jsPDF from "jspdf";
import { PERSONAL_INFO } from "@/data/portfolio-data";

interface RichToken {
  text: string;
  isBold: boolean;
  isLink: boolean;
  url?: string;
}

// Robust parser for **bold**, [link](url), and **[bold link](url)**
function parseFormattedText(input: string): RichToken[] {
  const tokens: RichToken[] = [];
  let i = 0;

  while (i < input.length) {
    // 1. Bold Link: **[text](url)**
    if (input.startsWith("**[", i)) {
      const closeBracket = input.indexOf("](", i + 3);
      if (closeBracket !== -1) {
        const closeParen = input.indexOf(")**", closeBracket + 2);
        if (closeParen !== -1) {
          const text = input.slice(i + 3, closeBracket);
          const url = input.slice(closeBracket + 2, closeParen);
          tokens.push({ text, isBold: true, isLink: true, url });
          i = closeParen + 3;
          continue;
        }
      }
    }

    // 2. Bold with inner link or plain bold: **...**
    if (input.startsWith("**", i)) {
      const closeBold = input.indexOf("**", i + 2);
      if (closeBold !== -1) {
        const inner = input.slice(i + 2, closeBold);
        if (inner.startsWith("[") && inner.includes("](") && inner.endsWith(")")) {
          const closeBracket = inner.indexOf("](");
          const text = inner.slice(1, closeBracket);
          const url = inner.slice(closeBracket + 2, -1);
          tokens.push({ text, isBold: true, isLink: true, url });
        } else {
          tokens.push({ text: inner, isBold: true, isLink: false });
        }
        i = closeBold + 2;
        continue;
      }
    }

    // 3. Regular Link: [text](url)
    if (input[i] === "[" && i + 1 < input.length) {
      const closeBracket = input.indexOf("](", i + 1);
      if (closeBracket !== -1) {
        const closeParen = input.indexOf(")", closeBracket + 2);
        if (closeParen !== -1) {
          const text = input.slice(i + 1, closeBracket);
          const url = input.slice(closeBracket + 2, closeParen);
          tokens.push({ text, isBold: false, isLink: true, url });
          i = closeParen + 1;
          continue;
        }
      }
    }

    // 4. Plain text up to the next special syntax marker
    let nextSpecial = input.length;
    const nextStar = input.indexOf("**", i);
    const nextBracket = input.indexOf("[", i);

    if (nextStar !== -1 && nextStar < nextSpecial) nextSpecial = nextStar;
    if (nextBracket !== -1 && nextBracket < nextSpecial) nextSpecial = nextBracket;

    const plain = input.slice(i, nextSpecial);
    if (plain.length > 0) {
      tokens.push({ text: plain, isBold: false, isLink: false });
      i = nextSpecial;
    } else {
      tokens.push({ text: input[i], isBold: false, isLink: false });
      i++;
    }
  }

  return tokens;
}

// Split tokens into individual words while preserving formatting metadata
function tokenizeWords(
  tokens: RichToken[]
): Array<{ word: string; isBold: boolean; isLink: boolean; url?: string }> {
  const result: Array<{
    word: string;
    isBold: boolean;
    isLink: boolean;
    url?: string;
  }> = [];

  for (const token of tokens) {
    const words = token.text.split(/(\s+)/);
    for (const w of words) {
      if (w.length > 0) {
        result.push({
          word: w,
          isBold: token.isBold,
          isLink: token.isLink,
          url: token.url,
        });
      }
    }
  }

  return result;
}

export function generateResumePDF() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const leftMargin = 13;
  const rightMargin = 13;
  const topMargin = 10;
  const contentWidth = pageWidth - leftMargin - rightMargin; // 184mm

  // Vibrant medium blue for links
  const linkColor = { r: 10, g: 88, b: 202 };

  let y = topMargin;

  // Render Rich Text Paragraph with automatic line wrapping, bolding, and clickable links
  function renderRichLine(
    text: string,
    startX: number,
    maxWidth: number,
    fontSize: number,
    lineSpacing: number
  ): number {
    const tokens = parseFormattedText(text);
    const words = tokenizeWords(tokens);

    doc.setFontSize(fontSize);

    interface LineItem {
      text: string;
      isBold: boolean;
      isLink: boolean;
      url?: string;
      width: number;
    }

    const lines: LineItem[][] = [[]];
    let currentLineWidth = 0;

    for (const item of words) {
      doc.setFont("times", item.isBold ? "bold" : "normal");
      const wordWidth = doc.getTextWidth(item.word);

      if (
        currentLineWidth + wordWidth > maxWidth &&
        lines[lines.length - 1].length > 0 &&
        item.word.trim().length > 0
      ) {
        lines.push([]);
        currentLineWidth = 0;
      }

      // If leading whitespace on a new line, skip it
      if (currentLineWidth === 0 && item.word.trim().length === 0) {
        continue;
      }

      lines[lines.length - 1].push({
        text: item.word,
        isBold: item.isBold,
        isLink: item.isLink,
        url: item.url,
        width: wordWidth,
      });
      currentLineWidth += wordWidth;
    }

    // Merge consecutive words sharing identical formatting into crisp, continuous text runs
    const mergedLines: LineItem[][] = [];
    for (const rawLine of lines) {
      const merged: LineItem[] = [];
      for (const item of rawLine) {
        const last = merged[merged.length - 1];
        if (
          last &&
          last.isBold === item.isBold &&
          last.isLink === item.isLink &&
          last.url === item.url
        ) {
          last.text += item.text;
          last.width += item.width;
        } else {
          merged.push({ ...item });
        }
      }
      mergedLines.push(merged);
    }

    // Draw lines with native continuous text glyph runs
    for (let i = 0; i < mergedLines.length; i++) {
      let curX = startX;
      for (const seg of mergedLines[i]) {
        doc.setFont("times", seg.isBold ? "bold" : "normal");
        if (seg.isLink) {
          doc.setTextColor(linkColor.r, linkColor.g, linkColor.b);
        } else {
          doc.setTextColor(0, 0, 0); // 100% pure crisp vector black
        }

        doc.text(seg.text, curX, y);

        if (seg.isLink && seg.url) {
          const charHeight = fontSize * 0.35;
          doc.link(curX, y - charHeight, seg.width, charHeight + 0.8, {
            url: seg.url,
          });
        }

        curX += seg.width;
      }
      y += lineSpacing;
    }

    return mergedLines.length;
  }

  // Consistent Section Header with Divider
  function drawSectionHeader(title: string) {
    y += 3.2;
    doc.setFont("times", "bold");
    doc.setFontSize(11.8);
    doc.setTextColor(0, 0, 0);
    doc.text(title.toUpperCase(), leftMargin, y);
    y += 1.3;

    doc.setDrawColor(30, 30, 30);
    doc.setLineWidth(0.45);
    doc.line(leftMargin, y, leftMargin + contentWidth, y);
    y += 3.4;
  }

  // ==========================================
  // 1. HEADER (+1pt scale)
  // ==========================================
  doc.setFont("times", "bold");
  doc.setFontSize(23);
  doc.setTextColor(0, 0, 0);
  doc.text(PERSONAL_INFO.name, pageWidth / 2, y, { align: "center" });
  y += 5.8;

  // Subtitle
  doc.setFont("times", "bold");
  doc.setFontSize(10.8);
  doc.setTextColor(40, 40, 40);
  doc.text(
    "Senior Mobile Engineer | Android • Kotlin • Jetpack Compose • Flutter • AI Agentic Engineering",
    pageWidth / 2,
    y,
    { align: "center" }
  );
  y += 4.8;

  // Helper to render a centered line of styled text segments
  function renderCenteredSegments(
    segments: Array<{ text: string; isLink?: boolean; url?: string }>,
    fontSize: number
  ) {
    doc.setFontSize(fontSize);
    doc.setFont("times", "normal");

    let totalW = 0;
    const measured = segments.map((s) => {
      const w = doc.getTextWidth(s.text);
      totalW += w;
      return { ...s, width: w };
    });

    let curX = (pageWidth - totalW) / 2;

    for (const seg of measured) {
      if (seg.isLink) {
        doc.setTextColor(linkColor.r, linkColor.g, linkColor.b);
      } else {
        doc.setTextColor(50, 50, 50);
      }

      doc.text(seg.text, curX, y);

      if (seg.isLink && seg.url) {
        doc.link(curX, y - 2.8, seg.width, 4.0, { url: seg.url });
      }

      curX += seg.width;
    }
  }

  // Contact Row 1: Phone, Email, Portfolio
  renderCenteredSegments(
    [
      { text: "Phone: +91 76008 47698  |  Email: " },
      {
        text: "makwanavijay153@gmail.com",
        isLink: true,
        url: `mailto:${PERSONAL_INFO.email}`,
      },
      { text: "  |  Portfolio: " },
      {
        text: "https://vijaymakwana.vercel.app",
        isLink: true,
        url: "https://vijaymakwana.vercel.app",
      },
    ],
    10.0
  );
  y += 4.2;

  // Contact Row 2: LinkedIn, GitHub, Location
  renderCenteredSegments(
    [
      { text: "LinkedIn: " },
      {
        text: "linkedin.com/in/vijay-makwana1511",
        isLink: true,
        url: PERSONAL_INFO.socialLinks.linkedin,
      },
      { text: "  |  GitHub: " },
      {
        text: "github.com/vijaymakwana",
        isLink: true,
        url: PERSONAL_INFO.socialLinks.github,
      },
      { text: "  |  India" },
    ],
    10.0
  );
  y += 4.5;

  // ==========================================
  // 2. PROFESSIONAL SUMMARY (+1pt scale: 9.8pt)
  // ==========================================
  drawSectionHeader("Professional Summary");

  const summaryText =
    "Senior Mobile Engineer with **10+ years** of experience architecting high-scale Android applications, cross-platform Flutter products, and AI agentic developer workflows. Specialized in **Jetpack Compose**, modular architecture, offline-first distributed systems, and enterprise POS hardware integration. Designed and delivered mission-critical apps ranging from consumer platforms with **10M+ downloads** (**[Tira](https://www.tirabeauty.com/)**, **[GoFynd](https://play.google.com/store/apps/details?id=co.go.fynd&hl=en-IN)**) to offline-first distributed systems on **EPOS** smart devices across zero-connectivity highways (**AbhiBus DriverApp**). Combines deep mobile platform fundamentals with modern AI agentic developer environments (**Claude Code & Codex** across CLI & desktop, **Jira & GitLab MCPs**, branch-isolated task planning, autonomous CI/CD pipelines, and Android CLI simulator testing).";

  renderRichLine(summaryText, leftMargin, contentWidth, 9.8, 4.1);
  y += 1.0;

  // ==========================================
  // 3. SKILLS & TECH STACK (+1pt scale: 9.6pt)
  // ==========================================
  drawSectionHeader("Skills & Tech Stack");

  const skillEntries = [
    {
      label: "Languages & Mobile Platforms",
      skills: "**Kotlin**, **Dart**, **Java**, TypeScript, JavaScript, **Android SDK**, **Flutter SDK**",
    },
    {
      label: "Android & UI Development",
      skills: "**Jetpack Compose**, Coroutines & Flow, StateFlow, Room Database, WorkManager, CameraX, ML Kit",
    },
    {
      label: "Architecture & Systems",
      skills: "**MVI Architecture**, **Clean Architecture**, Modular Architecture, **Offline-First Systems**, Hilt / Dagger 2, SOLID Principles",
    },
    {
      label: "AI Agentic Workflows",
      skills: "**Claude Code (CLI & Desktop)**, **Codex (CLI & Desktop)**, **Jira MCP & GitLab MCP**, Subtask Decomposition, Branch Isolation",
    },
    {
      label: "Autonomous CI/CD & DevOps",
      skills: "**Autonomous GitLab CI/CD**, **Firebase App Distribution**, Automated Release Builds, Lint Gates, Code Coverage Reporting",
    },
    {
      label: "EPOS Hardware & Payments",
      skills: "**EPOS Devices & Smart Terminals**, Thermal Printer SDK, Tap-to-Pay / NFC / EMV, UPI & Dynamic QR",
    },
    {
      label: "Testing & Quality Assurance",
      skills: "**Automated Unit Tests**, **Turbine (Flow Testing)**, Robolectric, MockWebServer, **Android CLI Simulator Testing**, Sentry",
    },
  ];

  for (const entry of skillEntries) {
    const fullLine = `**${entry.label}:** ${entry.skills}`;
    renderRichLine(fullLine, leftMargin, contentWidth, 9.3, 3.8);
  }

  y += 1.4;

  // ==========================================
  // 4. WORK EXPERIENCE (+1pt scale)
  // ==========================================
  drawSectionHeader("Work Experience");

  // Helper for 2-row job header
  function drawJobHeader(
    company: string,
    companyUrl: string | undefined,
    role: string,
    location: string,
    period: string
  ) {
    // Line 1: Company (Left) | Location (Right)
    doc.setFont("times", "bold");
    doc.setFontSize(11.0);
    doc.setTextColor(0, 0, 0);

    if (companyUrl) {
      doc.setTextColor(linkColor.r, linkColor.g, linkColor.b);
      doc.text(company, leftMargin, y);
      const cW = doc.getTextWidth(company);
      doc.link(leftMargin, y - 3.5, cW, 4.2, { url: companyUrl });
    } else {
      doc.text(company, leftMargin, y);
    }

    doc.setTextColor(0, 0, 0);
    doc.text(location, leftMargin + contentWidth, y, { align: "right" });
    y += 4.2;

    // Line 2: Role (Left, Italic) | Period (Right, Italic)
    doc.setFont("times", "italic");
    doc.setFontSize(10.2);
    doc.setTextColor(30, 30, 30);
    doc.text(role, leftMargin, y);
    doc.text(period, leftMargin + contentWidth, y, { align: "right" });
    y += 3.8;
  }

  // --- 1. AbhiBus ---
  drawJobHeader(
    "AbhiBus",
    "https://www.abhibus.com/",
    "Senior Software Engineer II (Mobile)",
    "Hyderabad, India",
    "Jan 2026 – Present"
  );

  const abhibusBullets = [
    "Architected and developed a modular Android application for intercity bus operators and drivers using **Kotlin, Jetpack Compose, MVI, and Hilt** (automated unit tests).",
    "Targeted and deployed to **EPOS handheld smart terminals**, integrating built-in thermal printer SDK, NFC/EMV Tap-to-Pay card payments, dynamic UPI, and cash collection.",
    "Designed an **offline-first trip execution engine** with Room and WorkManager for zero-connectivity highway corridors with ordered replay and **AES-GCM/RSA cryptographic durability**.",
    "Employed **AI agentic workflows (Claude Code & Codex CLI/Desktop)**: decomposed features into modular subtasks, planned and reviewed implementation specs, and executed in branch-isolated environments.",
    "Built **autonomous GitLab CI/CD pipelines** (test matrix, coverage, lints, release builds, **Firebase App Distribution**) and **Android CLI simulator testing** with **Jira & GitLab MCPs**.",
  ];

  for (const b of abhibusBullets) {
    doc.setFont("times", "bold");
    doc.setFontSize(9.6);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.6, 3.8);
    y += 0.4;
  }
  y += 1.4;

  // --- 2. Fynd ---
  drawJobHeader(
    "Fynd (Jio-Fynd)",
    "https://www.fynd.com/",
    "SDE II",
    "Mumbai, India",
    "Apr 2021 – May 2025"
  );

  const fyndBullets = [
    "Architected and developed the **[Tira beauty app](https://play.google.com/store/apps/details?id=com.ril.tira&hl=en-IN)** from scratch (**10M+ downloads**, **99.8% crash-free rate**) using Kotlin, MVVM, Dagger 2, Juspay SDK, and ModiFace AR Virtual Try-On.",
    "Built and shipped **[PixelBin](https://play.google.com/store/apps/details?id=io.pixelbin.app)** (AI photo editor) using **Flutter, BLoC, and Dart Isolates**—reducing CPU image processing latency by **40%** (<16ms frame times).",
    "Modernized **[Fynd Store OS](https://play.google.com/store/apps/details?id=com.fynd.pos&hl=en-IN)** retail platform using **Jetpack Compose & multi-module architecture**, boosting rendering performance by **~25%** across tablet and mobile.",
    "Integrated Fynd Development Kit (FDK) into **[GoFynd](https://play.google.com/store/apps/details?id=co.go.fynd&hl=en-IN)** (**10M+ user retail ecosystem**), powering live catalog sync, cart persistence, and checkout.",
  ];

  for (const b of fyndBullets) {
    doc.setFont("times", "bold");
    doc.setFontSize(9.6);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.6, 3.8);
    y += 0.4;
  }
  y += 1.4;

  // --- 3. Recro ---
  drawJobHeader(
    "Recro / Recrosoft",
    "https://recro.io/",
    "Senior Android Engineer",
    "Bengaluru, India",
    "Aug 2020 – Mar 2021"
  );

  const recroBullets = [
    "Implemented Chat and Appointment modules for **[DealerSocket CRM](https://play.google.com/store/apps/details?id=com.dealersocket.crm&hl=en-IN)** using Kotlin, MVVM, and Coroutines, supporting **10,000+ daily active users**.",
    "Built Udaan's Checklist Management application using Kotlin, Jetpack Compose, and Algolia search indexing.",
    "Authored comprehensive unit and instrumentation test suites with **JUnit, Koin, and Mockito** achieving high regression confidence.",
  ];

  for (const b of recroBullets) {
    doc.setFont("times", "bold");
    doc.setFontSize(9.6);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.6, 3.8);
    y += 0.4;
  }
  y += 1.4;

  // --- 4. Inexture ---
  drawJobHeader(
    "Inexture Solutions",
    "https://www.inexture.com/",
    "Senior Android Engineer",
    "Ahmedabad, India",
    "Aug 2016 – Jul 2020"
  );

  const inextureBullets = [
    "Developed multiple production Android applications including Helpr, GTPL Buzz, Peoplenect, and ProTeen with offline Room caching, Retrofit networking, Google Maps clustering, and ExoPlayer streaming.",
  ];

  for (const b of inextureBullets) {
    doc.setFont("times", "bold");
    doc.setFontSize(9.6);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.6, 3.8);
    y += 0.4;
  }
  y += 1.4;

  // ==========================================
  // 5. EDUCATION (+1pt scale)
  // ==========================================
  drawSectionHeader("Education");

  // Line 1: Institution (Left) | Location (Right)
  doc.setFont("times", "bold");
  doc.setFontSize(10.8);
  doc.setTextColor(0, 0, 0);
  doc.text(PERSONAL_INFO.education.institution, leftMargin, y);
  doc.text("Ahmedabad, India", leftMargin + contentWidth, y, {
    align: "right",
  });
  y += 4.2;

  // Line 2: Degree (Left, Italic) | Period (Right, Italic)
  doc.setFont("times", "italic");
  doc.setFontSize(10.0);
  doc.setTextColor(30, 30, 30);
  doc.text(PERSONAL_INFO.education.degree, leftMargin, y);
  doc.text(PERSONAL_INFO.education.period, leftMargin + contentWidth, y, {
    align: "right",
  });

  // Strict 1-page output guarantee
  while (doc.getNumberOfPages() > 1) {
    doc.deletePage(doc.getNumberOfPages());
  }

  // Trigger immediate file download
  doc.save("Vijay_Makwana_Senior_Mobile_Engineer_CV.pdf");
}
