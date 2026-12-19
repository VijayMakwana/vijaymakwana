"use client";

import React from "react";
import { SiGoogleplay, SiGmail } from "react-icons/si";
import { FaLinkedinIn, FaGithub, FaStackOverflow } from "react-icons/fa6";

export function GooglePlayIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <SiGoogleplay className={className} aria-hidden="true" />;
}

export function GmailIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <SiGmail className={className} aria-hidden="true" />;
}

export function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <FaLinkedinIn className={className} aria-hidden="true" />;
}

export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <FaGithub className={className} aria-hidden="true" />;
}

export function StackOverflowIcon({ className = "w-4 h-4" }: { className?: string }) {
  return <FaStackOverflow className={className} aria-hidden="true" />;
}
