import jsPDF from "jspdf";
import {
  EXPERIENCES,
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  SKILL_GROUPS,
} from "@/data/portfolio-data";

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

export function generateResumePDF(docOverride?: jsPDF): jsPDF {
  const doc =
    docOverride ??
    new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

  const pageWidth = 210;
  const leftMargin = 13;
  const rightMargin = 13;
  const topMargin = 12;
  const bottomLimit = 284;
  const contentWidth = pageWidth - leftMargin - rightMargin; // 184mm
  const fontFamily = "times"; // Times New Roman (PDF Base-14 universal ATS serif)
  const linkColor = { r: 10, g: 88, b: 202 };

  let y = topMargin;

  function ensureSpace(needed: number) {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = topMargin;
    }
  }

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
    const wrapLimit = maxWidth - 2.0;

    for (const item of words) {
      doc.setFont(fontFamily, item.isBold ? "bold" : "normal");
      const wordWidth = doc.getTextWidth(item.word);

      if (
        currentLineWidth + wordWidth > wrapLimit &&
        lines[lines.length - 1].length > 0 &&
        item.word.trim().length > 0
      ) {
        lines.push([]);
        currentLineWidth = 0;
      }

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

    for (let i = 0; i < mergedLines.length; i++) {
      if (y + lineSpacing > bottomLimit) {
        doc.addPage();
        y = topMargin;
      }

      let curX = startX;
      const row = mergedLines[i];
      for (let sIdx = 0; sIdx < row.length; sIdx++) {
        const seg = row[sIdx];
        doc.setFont(fontFamily, seg.isBold ? "bold" : "normal");
        if (seg.isLink) {
          doc.setTextColor(linkColor.r, linkColor.g, linkColor.b);
        } else {
          doc.setTextColor(0, 0, 0);
        }

        doc.text(seg.text, curX, y);

        if (seg.isLink && seg.url) {
          const charHeight = fontSize * 0.35;
          doc.link(curX, y - charHeight, seg.width, charHeight + 0.8, {
            url: seg.url,
          });
        }

        const nextSeg = sIdx < row.length - 1 ? row[sIdx + 1] : null;
        const nextStartsPunct =
          nextSeg !== null && /^[.,;:)!?\]]/.test(nextSeg.text);
        const hasSpaceBoundary =
          seg.text.endsWith(" ") ||
          (nextSeg !== null && nextSeg.text.startsWith(" "));
        const transitionPad =
          nextSeg !== null && !nextStartsPunct && hasSpaceBoundary ? 0.25 : 0;

        curX += seg.width + transitionPad;
      }
      y += lineSpacing;
    }

    return mergedLines.length;
  }

  function drawSectionHeader(title: string, minFollowingMm = 16) {
    ensureSpace(12 + minFollowingMm);
    y += 2.4;
    doc.setFont(fontFamily, "bold");
    doc.setFontSize(10.4);
    doc.setTextColor(0, 0, 0);
    doc.text(title.toUpperCase(), leftMargin, y);
    y += 1.1;

    doc.setDrawColor(20, 20, 20);
    doc.setLineWidth(0.4);
    doc.line(leftMargin, y, leftMargin + contentWidth, y);
    y += 3.4;
  }

  function drawJobHeader(
    company: string,
    companyUrl: string | undefined,
    role: string,
    location: string,
    period: string
  ) {
    ensureSpace(18);
    doc.setFont(fontFamily, "bold");
    doc.setFontSize(10.2);
    doc.setTextColor(0, 0, 0);

    const rolePrefix = `${role}, `;
    doc.text(rolePrefix, leftMargin, y);
    const prefixW = doc.getTextWidth(rolePrefix) + 0.35;

    if (companyUrl) {
      doc.setTextColor(linkColor.r, linkColor.g, linkColor.b);
      doc.text(company, leftMargin + prefixW, y);
      const compW = doc.getTextWidth(company);
      doc.link(leftMargin + prefixW, y - 3.3, compW, 4.1, { url: companyUrl });
    } else {
      doc.text(company, leftMargin + prefixW, y);
    }

    doc.setFont(fontFamily, "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(30, 30, 30);
    doc.text(period, leftMargin + contentWidth, y, { align: "right" });
    y += 3.8;

    doc.setFont(fontFamily, "italic");
    doc.setFontSize(9.0);
    doc.setTextColor(55, 55, 55);
    doc.text(location, leftMargin, y);
    y += 3.7;
  }

  function renderLeftSegments(
    segments: Array<{ text: string; isLink?: boolean; url?: string }>,
    fontSize: number
  ) {
    doc.setFontSize(fontSize);
    doc.setFont(fontFamily, "normal");

    let curX = leftMargin;
    for (const seg of segments) {
      const w = doc.getTextWidth(seg.text);
      if (seg.isLink) {
        doc.setTextColor(linkColor.r, linkColor.g, linkColor.b);
      } else {
        doc.setTextColor(35, 35, 35);
      }

      doc.text(seg.text, curX, y);

      if (seg.isLink && seg.url) {
        doc.link(curX, y - 2.8, w, 3.8, { url: seg.url });
      }

      curX += w;
    }
  }

  // ==========================================
  // 1. HEADER (ATS Classic Times New Roman)
  // ==========================================
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(22);
  doc.setTextColor(0, 0, 0);
  doc.text(PERSONAL_INFO.name, leftMargin, y);
  y += 5.5;

  doc.setFont(fontFamily, "normal");
  doc.setFontSize(10.5);
  doc.setTextColor(30, 30, 30);
  doc.text(
    `${PERSONAL_INFO.title} | ${PERSONAL_INFO.headline}`,
    leftMargin,
    y
  );
  y += 4.9;

  renderLeftSegments(
    [
      { text: `${PERSONAL_INFO.location}  |  ${PERSONAL_INFO.phone}  |  ` },
      {
        text: PERSONAL_INFO.email,
        isLink: true,
        url: `mailto:${PERSONAL_INFO.email}`,
      },
      { text: "  |  " },
      {
        text: "linkedin.com/in/vijay-makwana1511",
        isLink: true,
        url: PERSONAL_INFO.socialLinks.linkedin,
      },
      { text: "  |  " },
      {
        text: "github.com/vijaymakwana",
        isLink: true,
        url: PERSONAL_INFO.socialLinks.github,
      },
    ],
    9.4
  );
  y += 4.6;

  // ==========================================
  // 2. PROFESSIONAL SUMMARY
  // ==========================================
  drawSectionHeader("Professional Summary", 14);
  renderRichLine(PERSONAL_INFO.longBio, leftMargin, contentWidth, 9.3, 3.85);
  y += 1.2;

  // ==========================================
  // 3. TECHNICAL SKILLS
  // ==========================================
  drawSectionHeader("Technical Skills", 16);
  for (const group of SKILL_GROUPS) {
    const fullLine = `**${group.category}:** ${group.skills.join(", ")}`;
    renderRichLine(fullLine, leftMargin, contentWidth, 8.9, 3.65);
    y += 0.35;
  }
  y += 1.2;

  // ==========================================
  // 4. PROFESSIONAL EXPERIENCE
  // ==========================================
  drawSectionHeader("Professional Experience", 20);
  for (const exp of EXPERIENCES) {
    drawJobHeader(
      exp.company,
      exp.companyUrl,
      exp.role,
      exp.location,
      exp.period
    );

    for (const bullet of exp.highlights) {
      ensureSpace(7);
      doc.setFont(fontFamily, "bold");
      doc.setFontSize(9.0);
      doc.setTextColor(35, 35, 35);
      doc.text("•", leftMargin + 1.8, y);

      renderRichLine(bullet, leftMargin + 5.0, contentWidth - 5.0, 9.0, 3.7);
      y += 0.45;
    }

    const techLine = `**Technologies:** ${exp.technologies.join(", ")}`;
    ensureSpace(7);
    renderRichLine(techLine, leftMargin + 5.0, contentWidth - 5.0, 8.6, 3.5);
    y += 1.5;
  }

  // ==========================================
  // 5. KEY PROJECTS
  // ==========================================
  drawSectionHeader("Key Projects", 16);
  for (const project of FEATURED_PROJECTS) {
    ensureSpace(14);
    doc.setFont(fontFamily, "bold");
    doc.setFontSize(9.5);

    const projectUrl = project.playStoreUrl ?? project.webUrl;
    if (projectUrl) {
      doc.setTextColor(linkColor.r, linkColor.g, linkColor.b);
      doc.text(project.title, leftMargin, y);
      const tW = doc.getTextWidth(project.title);
      doc.link(leftMargin, y - 3.1, tW, 3.9, { url: projectUrl });
      doc.setFont(fontFamily, "normal");
      doc.setTextColor(55, 55, 55);
      doc.text(` — ${project.platform}`, leftMargin + tW + 0.35, y);
    } else {
      doc.setTextColor(0, 0, 0);
      doc.text(project.title, leftMargin, y);
      const tW = doc.getTextWidth(project.title);
      doc.setFont(fontFamily, "normal");
      doc.setTextColor(55, 55, 55);
      doc.text(` — ${project.platform}`, leftMargin + tW + 0.35, y);
    }

    if (project.downloads) {
      doc.setFont(fontFamily, "italic");
      doc.setFontSize(8.9);
      doc.setTextColor(35, 35, 35);
      doc.text(project.downloads, leftMargin + contentWidth, y, {
        align: "right",
      });
    }
    y += 3.65;

    renderRichLine(project.description, leftMargin, contentWidth, 8.95, 3.6);
    const stackLine = `**Stack:** ${project.technologies.slice(0, 7).join(", ")}`;
    renderRichLine(stackLine, leftMargin, contentWidth, 8.5, 3.4);
    y += 1.2;
  }

  // ==========================================
  // 6. EDUCATION
  // ==========================================
  drawSectionHeader("Education", 12);
  ensureSpace(10);
  doc.setFont(fontFamily, "bold");
  doc.setFontSize(10.0);
  doc.setTextColor(0, 0, 0);
  const degreeText = `${PERSONAL_INFO.education.degree}, `;
  doc.text(degreeText, leftMargin, y);
  const degW = doc.getTextWidth(degreeText) + 0.4;
  doc.setFont(fontFamily, "normal");
  doc.setTextColor(15, 15, 15);
  doc.text(PERSONAL_INFO.education.institution, leftMargin + degW, y);
  doc.text(PERSONAL_INFO.education.period, leftMargin + contentWidth, y, {
    align: "right",
  });

  // Footer
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont(fontFamily, "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(100, 100, 100);
    doc.text(
      `Vijay Makwana — Senior Mobile Engineer  |  ${p} of ${totalPages}`,
      pageWidth / 2,
      291,
      { align: "center" }
    );
  }

  doc.save("Vijay_Makwana_Senior_Mobile_Engineer_CV.pdf");
  return doc;
}
