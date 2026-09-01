"use client";

import React from "react";
import { SiGoogleplay, SiGmail } from "react-icons/si";
import { FaLinkedinIn, FaGithub, FaStackOverflow } from "react-icons/fa6";

// Official Google Play Store icon from Simple Icons
export function GooglePlayIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <SiGoogleplay className={className} />;
}

// Official Gmail icon from Simple Icons
export function GmailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <SiGmail className={className} />;
}

// Official LinkedIn icon from FontAwesome 6
export function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <FaLinkedinIn className={className} />;
}

// Official GitHub icon from FontAwesome 6
export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <FaGithub className={className} />;
}

// Official Stack Overflow icon from FontAwesome 6
export function StackOverflowIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <FaStackOverflow className={className} />;
}
