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
  const pageHeight = 297;
  const leftMargin = 13;
  const rightMargin = 13;
  const topMargin = 11;
  const bottomLimit = 282;
  const contentWidth = pageWidth - leftMargin - rightMargin; // 184mm

  // Vibrant medium blue for links
  const linkColor = { r: 10, g: 88, b: 202 };

  let y = topMargin;

  function ensureSpace(needed: number) {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = topMargin;
    }
  }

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
      if (y + lineSpacing > bottomLimit) {
        doc.addPage();
        y = topMargin;
      }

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
    ensureSpace(14);
    y += 2.8;
    doc.setFont("times", "bold");
    doc.setFontSize(11.5);
    doc.setTextColor(0, 0, 0);
    doc.text(title.toUpperCase(), leftMargin, y);
    y += 1.2;

    doc.setDrawColor(30, 30, 30);
    doc.setLineWidth(0.45);
    doc.line(leftMargin, y, leftMargin + contentWidth, y);
    y += 3.2;
  }

  // Helper for 2-row job header
  function drawJobHeader(
    company: string,
    companyUrl: string | undefined,
    role: string,
    location: string,
    period: string
  ) {
    ensureSpace(16);
    // Line 1: Company (Left) | Location (Right)
    doc.setFont("times", "bold");
    doc.setFontSize(10.8);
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
    y += 4.0;

    // Line 2: Role (Left, Italic) | Period (Right, Italic)
    doc.setFont("times", "italic");
    doc.setFontSize(10.0);
    doc.setTextColor(30, 30, 30);
    doc.text(role, leftMargin, y);
    doc.text(period, leftMargin + contentWidth, y, { align: "right" });
    y += 3.6;
  }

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

  // ==========================================
  // 1. HEADER
  // ==========================================
  doc.setFont("times", "bold");
  doc.setFontSize(22);
  doc.setTextColor(0, 0, 0);
  doc.text(PERSONAL_INFO.name, pageWidth / 2, y, { align: "center" });
  y += 5.5;

  // Subtitle
  doc.setFont("times", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(40, 40, 40);
  doc.text(
    "Senior Mobile Engineer | Android • Flutter • iOS • Kotlin • Dart • TypeScript",
    pageWidth / 2,
    y,
    { align: "center" }
  );
  y += 4.5;

  // Contact Row 1: Phone, Email, Portfolio
  renderCenteredSegments(
    [
      { text: "India  |  Phone: +91 76008 47698  |  Email: " },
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
    9.5
  );
  y += 4.0;

  // Contact Row 2: LinkedIn, GitHub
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
    ],
    9.5
  );
  y += 4.0;

  // ==========================================
  // 2. PROFESSIONAL SUMMARY
  // ==========================================
  drawSectionHeader("Professional Summary");

  const summaryText =
    "Senior Mobile Engineer with **10+ years** of experience building, shipping and maintaining production mobile applications across **Android, Flutter and iOS**. Strong background in **Kotlin, Dart, Flutter and TypeScript**, with hands-on experience in scalable mobile architecture, REST/API integration, automated testing, CI/CD, offline-first systems, payments, native platform integrations and production support. Delivered consumer applications at **10M+ download scale** with a **99.8% crash-free rate**, and developed and published Flutter applications for both Android and iOS. Experienced in integrating native platform capabilities through **Flutter MethodChannel, including native iOS code**, and in building **AI-agentic engineering workflows** and automated development/release flows using **Claude Code, Codex** and engineering-tool integrations.";

  renderRichLine(summaryText, leftMargin, contentWidth, 9.4, 3.9);
  y += 1.0;

  // ==========================================
  // 3. TECHNICAL SKILLS
  // ==========================================
  drawSectionHeader("Technical Skills");

  const skillEntries = [
    {
      label: "Mobile",
      skills: "**Android**, **Flutter**, **iOS**, Cross-Platform Mobile Development, Android SDK, Flutter SDK",
    },
    {
      label: "Languages",
      skills: "**Kotlin**, **Dart**, **Java**, **TypeScript**, JavaScript",
    },
    {
      label: "Android & UI",
      skills: "**Jetpack Compose**, Coroutines, Flow, StateFlow, Room, WorkManager, CameraX, ML Kit",
    },
    {
      label: "Flutter & Native Integration",
      skills: "**BLoC**, **Dart Isolates**, **MethodChannel**, Native Platform Integration, Android/iOS Build & Release",
    },
    {
      label: "Architecture",
      skills: "**MVVM**, **MVI**, **Clean Architecture**, Modular Architecture, **Offline-First Systems**, SOLID, Hilt / Dagger 2",
    },
    {
      label: "API & Data",
      skills: "**REST APIs**, JSON, Retrofit, Local Data Persistence, Offline Caching",
    },
    {
      label: "Testing & Quality",
      skills: "**Unit Testing**, Instrumentation Testing, **JUnit**, Mockito, Turbine, Robolectric, MockWebServer",
    },
    {
      label: "CI/CD & Release",
      skills: "**Git**, **GitLab CI/CD**, Automated Release Builds, Firebase App Distribution, **Google Play Release**, **Apple App Store Release**",
    },
    {
      label: "Payments & Device Integration",
      skills: "**Juspay SDK**, NFC/EMV, Tap-to-Pay, UPI, Dynamic QR, **EPOS Devices**, Thermal Printer SDK",
    },
    {
      label: "AI-Agentic Engineering",
      skills: "**Claude Code**, **Codex**, **Jira MCP**, **GitLab MCP**, Task Decomposition, Branch Isolation, Automated Development & CI/CD Flows",
    },
  ];

  for (const entry of skillEntries) {
    const fullLine = `**${entry.label}:** ${entry.skills}`;
    renderRichLine(fullLine, leftMargin, contentWidth, 9.0, 3.6);
  }

  y += 1.0;

  // ==========================================
  // 4. WORK EXPERIENCE
  // ==========================================
  drawSectionHeader("Professional Experience");

  // --- 1. Abhibus - Ixigo ---
  drawJobHeader(
    "Abhibus - Ixigo",
    "https://www.abhibus.com/",
    "Senior Software Engineer II (Mobile)",
    "Hyderabad, India",
    "Jan 2026 – Present"
  );

  const abhibusBullets = [
    "Architected and developed a modular Android application for bus operators and drivers using **Kotlin, Jetpack Compose, MVI and Hilt**, with automated unit testing.",
    "Developed mobile workflows for **EPOS handheld smart terminals**, integrating thermal printer SDKs, NFC/EMV Tap-to-Pay, Dynamic UPI and cash collection.",
    "Designed and implemented an **offline-first trip execution engine** using Room and WorkManager for zero-connectivity highway environments, with ordered replay and durable synchronization.",
    "Implemented secure offline data durability using **AES-GCM/RSA cryptographic mechanisms**.",
    "Built automated **GitLab CI/CD flows** covering test execution, coverage reporting, linting, release builds and **Firebase App Distribution**.",
    "Implemented **Android CLI simulator testing** to automate and standardize mobile validation workflows.",
    "Designed and applied **AI-agentic engineering workflows using Claude Code and Codex**, including feature decomposition into modular subtasks, implementation planning, specification review and branch-isolated execution.",
    "Integrated **Jira MCP and GitLab MCP** workflows into development processes to automate task context retrieval, implementation workflows and engineering operations.",
    "Established automated engineering flows that connect planning, implementation, validation and release activities, reducing repetitive manual development operations.",
  ];

  for (const b of abhibusBullets) {
    ensureSpace(7);
    doc.setFont("times", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.2, 3.6);
    y += 0.3;
  }
  y += 1.2;

  // --- 2. Fynd (Jio-Fynd) ---
  drawJobHeader(
    "Fynd (Jio-Fynd)",
    "https://www.fynd.com/",
    "SDE II",
    "Mumbai, India",
    "Apr 2021 – May 2025"
  );

  const fyndBullets = [
    "Architected and developed **[Tira](https://www.tirabeauty.com/)** from scratch, delivering a production consumer application with **10M+ downloads** and a **99.8% crash-free rate**.",
    "Developed Tira using **Kotlin, MVVM and Dagger 2**, integrating the **Juspay SDK** for payment functionality and **ModiFace AR Virtual Try-On**.",
    "Built and shipped **[PixelBin](https://play.google.com/store/apps/details?id=io.pixelbin.app)**, a cross-platform Flutter application using **BLoC and Dart Isolates**, reducing CPU image-processing latency by approximately **40%** while maintaining <16 ms frame times.",
    "Developed and published **Flutter applications for Android and iOS**, owning cross-platform implementation, platform integration, debugging and release activities.",
    "Implemented **Flutter MethodChannel integrations** to bridge Dart code with platform-specific native functionality, including writing and integrating **native iOS code** where required.",
    "Worked across the complete Flutter application lifecycle, including feature implementation, native platform integration, testing, release preparation and production support.",
    "Modernized **[Fynd Store OS](https://play.google.com/store/apps/details?id=com.fynd.pos&hl=en-IN)** using **Jetpack Compose and multi-module architecture**, improving rendering performance by approximately 25% across tablet and mobile.",
    "Integrated the **Fynd Development Kit (FDK)** into **[GoFynd](https://play.google.com/store/apps/details?id=co.go.fynd&hl=en-IN)**, enabling live catalog synchronization, cart persistence and checkout functionality.",
    "Worked on production mobile systems involving API integrations, payments, platform capabilities, performance optimization and reliability at consumer scale.",
  ];

  for (const b of fyndBullets) {
    ensureSpace(7);
    doc.setFont("times", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.2, 3.6);
    y += 0.3;
  }
  y += 1.2;

  // --- 3. Recro / Recrosoft ---
  drawJobHeader(
    "Recro / Recrosoft",
    "https://recro.io/",
    "Senior Android Engineer",
    "Bengaluru, India",
    "Aug 2020 – Mar 2021"
  );

  const recroBullets = [
    "Implemented Chat and Appointment modules for **[DealerSocket CRM](https://play.google.com/store/apps/details?id=com.dealersocket.crm&hl=en-IN)** using **Kotlin, MVVM and Coroutines**, supporting **10,000+ daily active users**.",
    "Built Udaan's Checklist Management application using **Kotlin, Jetpack Compose and Algolia search**.",
    "Developed production mobile features while focusing on maintainability, stability and application-level performance.",
    "Authored unit and instrumentation test suites using **JUnit, Koin and Mockito**, improving regression coverage and release confidence.",
    "Investigated and resolved application issues across functionality and device environments as part of production development and maintenance.",
  ];

  for (const b of recroBullets) {
    ensureSpace(7);
    doc.setFont("times", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.2, 3.6);
    y += 0.3;
  }
  y += 1.2;

  // --- 4. Inexture Solutions ---
  drawJobHeader(
    "Inexture Solutions",
    "https://www.inexture.com/",
    "Senior Android Engineer",
    "Ahmedabad, India",
    "Aug 2016 – Jul 2020"
  );

  const inextureBullets = [
    "Developed and maintained multiple production Android applications, including Helpr, GTPL Buzz, Peoplenect and ProTeen.",
    "Implemented offline data caching using **Room** and network integration using **Retrofit**.",
    "Developed location-based functionality using **Google Maps**, including map clustering and mobile location workflows.",
    "Integrated **ExoPlayer** for video streaming and media playback functionality.",
    "Worked across multiple production codebases and client requirements, contributing to feature development, debugging, maintenance and release delivery.",
  ];

  for (const b of inextureBullets) {
    ensureSpace(7);
    doc.setFont("times", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(b, leftMargin + 5.2, contentWidth - 5.2, 9.2, 3.6);
    y += 0.3;
  }
  y += 1.2;

  // ==========================================
  // 5. MOBILE PLATFORM & RELEASE EXPERIENCE
  // ==========================================
  drawSectionHeader("Mobile Platform & Release Experience");

  const platformBullets = [
    {
      title: "Android",
      desc: "10+ years of production Android application development across consumer, enterprise and device-integrated applications.",
    },
    {
      title: "Flutter",
      desc: "Production cross-platform application development using Flutter and Dart, including state management, performance optimization and platform integration.",
    },
    {
      title: "iOS",
      desc: "Developed and published Flutter applications for iOS, including integration of native iOS functionality where Flutter platform capabilities required native implementation.",
    },
    {
      title: "MethodChannel",
      desc: "Implemented Dart-to-native bridges for platform-specific features and integrated native iOS code with Flutter applications.",
    },
    {
      title: "Application Release",
      desc: "Experience across mobile release workflows for Google Play and Apple App Store.",
    },
    {
      title: "CI/CD",
      desc: "Automated mobile validation, linting, testing, build and distribution flows through GitLab CI/CD and Firebase App Distribution.",
    },
    {
      title: "Production Engineering",
      desc: "Debugging, performance optimization, crash/reliability improvements, device integration and production issue resolution.",
    },
  ];

  for (const item of platformBullets) {
    ensureSpace(7);
    const line = `**${item.title}:** ${item.desc}`;
    doc.setFont("times", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(50, 50, 50);
    doc.text("•", leftMargin + 2.0, y);

    renderRichLine(line, leftMargin + 5.2, contentWidth - 5.2, 9.2, 3.6);
    y += 0.3;
  }
  y += 1.2;

  // ==========================================
  // 6. EDUCATION
  // ==========================================
  drawSectionHeader("Education");

  ensureSpace(12);
  // Line 1: Institution (Left) | Location (Right)
  doc.setFont("times", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(0, 0, 0);
  doc.text(PERSONAL_INFO.education.institution, leftMargin, y);
  doc.text("Ahmedabad, India", leftMargin + contentWidth, y, {
    align: "right",
  });
  y += 4.0;

  // Line 2: Degree (Left, Italic) | Period (Right, Italic)
  doc.setFont("times", "italic");
  doc.setFontSize(9.8);
  doc.setTextColor(30, 30, 30);
  doc.text(PERSONAL_INFO.education.degree, leftMargin, y);
  doc.text(PERSONAL_INFO.education.period, leftMargin + contentWidth, y, {
    align: "right",
  });

  // Add clean page numbers / footers
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont("times", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(120, 120, 120);
    doc.text(
      `Vijay Makwana — Senior Mobile Engineer  |  ${p} of ${totalPages}`,
      pageWidth / 2,
      291,
      { align: "center" }
    );
  }

  // Trigger immediate file download
  doc.save("Vijay_Makwana_Senior_Mobile_Engineer_CV.pdf");
}
