import React from "react";
import type { PortfolioCardItem } from "@/data/portfolio-data";

interface CardArtworkProps {
  id: PortfolioCardItem["id"];
  className?: string;
}

/**
 * Geometric SVG patterns inspired by the reference card deck's dot-matrix and
 * modular square/triangle visual language.
 */
export function CardArtwork({ id, className = "w-full h-full" }: CardArtworkProps) {
  switch (id) {
    case "skills":
      return (
        <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
          <rect x="24" y="24" width="66" height="66" rx="6" fill="white" fillOpacity="0.22" />
          <rect x="110" y="110" width="66" height="66" rx="6" fill="white" fillOpacity="0.22" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <circle
                key={`tr-${row}-${col}`}
                cx={116 + col * 18}
                cy={30 + row * 18}
                r="6.2"
                fill="white"
                fillOpacity={row === 0 && col === 3 ? 0.95 : 0.72}
              />
            ))
          )}
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <circle
                key={`bl-${row}-${col}`}
                cx={30 + col * 18}
                cy={116 + row * 18}
                r="6.2"
                fill="white"
                fillOpacity={row === 3 && col === 0 ? 0.95 : 0.72}
              />
            ))
          )}
        </svg>
      );

    case "career":
      return (
        <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
          <polygon points="32,42 94,100 32,158" fill="white" fillOpacity="0.2" />
          <polygon points="168,42 106,100 168,158" fill="white" fillOpacity="0.2" />
          {[
            [58, 42],
            [79, 42],
            [100, 42],
            [121, 42],
            [142, 42],
            [69, 60],
            [90, 60],
            [110, 60],
            [131, 60],
            [82, 79],
            [100, 79],
            [118, 79],
            [100, 100],
            [82, 121],
            [100, 121],
            [118, 121],
            [69, 140],
            [90, 140],
            [110, 140],
            [131, 140],
            [58, 158],
            [79, 158],
            [100, 158],
            [121, 158],
            [142, 158],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="6.5"
              fill="white"
              fillOpacity={cx === 100 && cy === 100 ? 0.98 : 0.78}
            />
          ))}
        </svg>
      );

    case "platforms":
      return (
        <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
          <rect x="26" y="34" width="38" height="132" rx="6" fill="white" fillOpacity="0.2" />
          <rect x="81" y="34" width="38" height="132" rx="6" fill="white" fillOpacity="0.2" />
          <rect x="136" y="34" width="38" height="132" rx="6" fill="white" fillOpacity="0.2" />
          {[0, 1, 2, 3, 4, 5].map((r) => (
            <React.Fragment key={r}>
              <circle cx="45" cy={50 + r * 20} r="6.5" fill="white" fillOpacity={r < 4 ? 0.86 : 0.4} />
              <circle cx="100" cy={50 + r * 20} r="6.5" fill="white" fillOpacity={0.86} />
              <circle cx="155" cy={50 + r * 20} r="6.5" fill="white" fillOpacity={r > 1 ? 0.86 : 0.4} />
            </React.Fragment>
          ))}
        </svg>
      );

    case "projects":
      return (
        <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
          <polygon points="32,146 106,44 106,146" fill="white" fillOpacity="0.22" />
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3].map((col) => {
              if (col + row < 2) return null;
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={96 + col * 20}
                  cy={52 + row * 22}
                  r="6.5"
                  fill="white"
                  fillOpacity={row === 2 && col === 2 ? 0.98 : 0.78}
                />
              );
            })
          )}
        </svg>
      );

    case "about":
      return (
        <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
          <circle cx="100" cy="100" r="42" fill="white" fillOpacity="0.22" />
          {[0, 1, 2, 3, 4, 5].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => {
              const cx = 42 + col * 23;
              const cy = 42 + row * 23;
              const dist = Math.hypot(cx - 100, cy - 100);
              if (dist < 32) return null;
              return (
                <circle
                  key={`${row}-${col}`}
                  cx={cx}
                  cy={cy}
                  r="6.2"
                  fill="white"
                  fillOpacity={dist > 64 ? 0.88 : 0.55}
                />
              );
            })
          )}
        </svg>
      );
  }
}
