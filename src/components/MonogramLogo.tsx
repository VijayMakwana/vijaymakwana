import React from "react";

interface MonogramLogoProps {
  className?: string;
  inverted?: boolean;
}

/** Custom geometric monogram for Vijay Makwana with signature neon-green dot accent. */
export function MonogramLogo({
  className = "w-[88px] h-[52px]",
  inverted = false,
}: MonogramLogoProps) {
  const stroke = inverted ? "#ffffff" : "#001524";
  const bar = inverted ? "rgba(255,255,255,0.45)" : "#596e85";

  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Geometric V */}
      <path
        d="M14 14L32 52L50 14"
        stroke={stroke}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Interlocking M */}
      <path
        d="M48 52V18L67 42L86 18V52"
        stroke={stroke}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Geometric underline accent bar */}
      <line
        x1="14"
        y1="62"
        x2="86"
        y2="62"
        stroke={bar}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Signature neon accent dot */}
      <circle cx="101" cy="20" r="5" fill="#2bff06" />
    </svg>
  );
}
