"use client";

import React from "react";

interface FormattedTextProps {
  text: string;
  className?: string;
}

export function FormattedText({ text, className }: FormattedTextProps) {
  const parts: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < text.length) {
    // 1. Bold Link: **[text](url)**
    if (text.startsWith("**[", i)) {
      const closeBracket = text.indexOf("](", i + 3);
      if (closeBracket !== -1) {
        const closeParen = text.indexOf(")**", closeBracket + 2);
        if (closeParen !== -1) {
          const linkText = text.slice(i + 3, closeBracket);
          const url = text.slice(closeBracket + 2, closeParen);
          parts.push(
            <a
              key={key++}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-700 dark:hover:text-blue-300"
            >
              {linkText}
            </a>
          );
          i = closeParen + 3;
          continue;
        }
      }
    }

    // 2. Bold: **...** (with possible inner link [text](url))
    if (text.startsWith("**", i)) {
      const closeBold = text.indexOf("**", i + 2);
      if (closeBold !== -1) {
        const inner = text.slice(i + 2, closeBold);
        if (inner.startsWith("[") && inner.includes("](") && inner.endsWith(")")) {
          const closeBracket = inner.indexOf("](");
          const linkText = inner.slice(1, closeBracket);
          const url = inner.slice(closeBracket + 2, -1);
          parts.push(
            <a
              key={key++}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-700 dark:hover:text-blue-300"
            >
              {linkText}
            </a>
          );
        } else {
          parts.push(
            <strong
              key={key++}
              className="font-semibold text-zinc-950 dark:text-zinc-100"
            >
              {inner}
            </strong>
          );
        }
        i = closeBold + 2;
        continue;
      }
    }

    // 3. Regular Link: [text](url)
    if (text[i] === "[" && i + 1 < text.length) {
      const closeBracket = text.indexOf("](", i + 1);
      if (closeBracket !== -1) {
        const closeParen = text.indexOf(")", closeBracket + 2);
        if (closeParen !== -1) {
          const linkText = text.slice(i + 1, closeBracket);
          const url = text.slice(closeBracket + 2, closeParen);
          parts.push(
            <a
              key={key++}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline hover:text-blue-700 dark:hover:text-blue-300"
            >
              {linkText}
            </a>
          );
          i = closeParen + 1;
          continue;
        }
      }
    }

    // 4. Plain text up to next marker
    let nextSpecial = text.length;
    const nextStar = text.indexOf("**", i);
    const nextBracket = text.indexOf("[", i);

    if (nextStar !== -1 && nextStar < nextSpecial) nextSpecial = nextStar;
    if (nextBracket !== -1 && nextBracket < nextSpecial) nextSpecial = nextBracket;

    const plain = text.slice(i, nextSpecial);
    if (plain.length > 0) {
      parts.push(<React.Fragment key={key++}>{plain}</React.Fragment>);
      i = nextSpecial;
    } else {
      parts.push(<React.Fragment key={key++}>{text[i]}</React.Fragment>);
      i++;
    }
  }

  return <span className={className}>{parts}</span>;
}
