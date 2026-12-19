"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, ShieldCheck, X } from "lucide-react";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio-data";
import { GooglePlayIcon } from "@/components/BrandIcons";
import { useDialogA11y } from "@/lib/useDialogA11y";

const PLATFORMS = [
  "All",
  "EPOS / Enterprise",
  "Android",
  "Flutter",
  "AI & Tooling",
] as const;

function ProjectGallerySlider({
  project,
  onSelectImage,
}: {
  project: ProjectItem;
  onSelectImage: (img: { src: string; alt: string }) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const syncScrollState = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncScrollState();
    window.addEventListener("resize", syncScrollState);
    return () => window.removeEventListener("resize", syncScrollState);
  }, [project.galleryImages]);

  const scrollByAmount = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 270, behavior: "smooth" });
  };

  return (
    <div className="vm-gallery-slider">
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        disabled={!canScrollLeft}
        className="vm-gallery-nav-btn vm-gallery-nav-prev"
        aria-label={`Scroll ${project.title} screenshots left`}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div
        ref={trackRef}
        onScroll={syncScrollState}
        className="vm-case-study-gallery"
      >
        {project.galleryImages?.map((imgSrc, imgIdx) => (
          <button
            key={imgSrc}
            type="button"
            onClick={() =>
              onSelectImage({
                src: imgSrc,
                alt: `${project.title} screenshot ${imgIdx + 1}`,
              })
            }
            className="vm-gallery-frame relative"
            aria-label={`Inspect ${project.title} screenshot ${imgIdx + 1}`}
          >
            <Image
              src={imgSrc}
              alt={`${project.title} screenshot ${imgIdx + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        disabled={!canScrollRight}
        className="vm-gallery-nav-btn vm-gallery-nav-next"
        aria-label={`Scroll ${project.title} screenshots right`}
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
}

export default function ProjectsPage() {
  const [selectedPlatform, setSelectedPlatform] =
    useState<(typeof PLATFORMS)[number]>("All");
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  useDialogA11y(Boolean(lightboxImage), lightboxRef, () => setLightboxImage(null));

  const visibleProjects =
    selectedPlatform === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.platform === selectedPlatform);

  return (
    <div className="vm-subpage-scroll vm-projects-page">
      <section data-enter="hero">
        <h1 className="vm-page-h1-left">
          Production apps &amp; enterprise hardware systems.
        </h1>
        <p className="vm-page-lead-left">
          Consumer platforms exceeding 10M+ downloads alongside offline-first
          EPOS smart terminal software.
        </p>

        {/* Platform Filter Tabs */}
        <div
          className="vm-filter-chips mt-8"
          role="tablist"
          aria-label="Filter projects by platform"
        >
          {PLATFORMS.map((platform) => {
            const active = selectedPlatform === platform;
            return (
              <button
                key={platform}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedPlatform(platform)}
                className={`vm-chip ${
                  active ? "vm-chip-active" : ""
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>
      </section>

      <section
        className="vm-case-studies"
        aria-label="Case studies"
        data-enter="item"
      >
        {visibleProjects.map((project, idx) => (
          <article key={project.id} className="vm-case-study-block">
            <div className="vm-case-study-grid">
              {/* Left Narrative & Tech Stack */}
              <div>
                <div className="vm-project-eyebrow">
                  Project {String(idx + 1).padStart(2, "0")} · {project.platform}
                </div>
                <h2 className="vm-case-study-title">{project.title}</h2>
                <p className="text-base font-normal text-[#343a40] mt-2">
                  {project.tagline}
                </p>
                <p className="text-sm font-light text-[#343a40] mt-4 leading-relaxed">
                  {project.description}
                </p>

                <ul className="mt-5 space-y-2 text-sm font-light text-[#343a40]">
                  {project.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#001524] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="vm-tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-2.5 mt-5">
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black text-white text-xs font-medium hover:bg-[#001524] transition-colors"
                    >
                      <GooglePlayIcon className="w-3.5 h-3.5" />
                      <span>Google Play</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  )}
                  {project.secondaryStoreUrl && (
                    <a
                      href={project.secondaryStoreUrl.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#dfe1e0] bg-white hover:bg-[#f7f7f9] text-[#001524] text-xs font-medium transition-colors"
                    >
                      <GooglePlayIcon className="w-3.5 h-3.5 text-[#195e16]" />
                      <span>{project.secondaryStoreUrl.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#596e85]" />
                    </a>
                  )}
                  {project.isPrivateEnterprise && (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#f7f7f9] text-[#001524] text-xs font-medium border border-[#dfe1e0]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#5c8bd7]" />
                      <span>{project.deploymentTarget}</span>
                    </span>
                  )}
                  {project.webUrl && (
                    <a
                      href={project.webUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#dfe1e0] bg-white hover:bg-[#f7f7f9] text-[#001524] text-xs font-medium transition-colors"
                    >
                      <span>Official Site</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#596e85]" />
                    </a>
                  )}
                  {project.downloads && (
                    <span className="px-3 py-1 rounded-full bg-[#e8fbe7] text-[#195e16] text-xs font-medium">
                      {project.downloads}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Horizontal Screenshot Gallery with Left/Right Controls or Enterprise Architecture Card */}
              {project.galleryImages && project.galleryImages.length > 0 ? (
                <ProjectGallerySlider
                  project={project}
                  onSelectImage={setLightboxImage}
                />
              ) : (
                <div className="rounded-[24px] p-7 bg-[#001524] text-white flex flex-col justify-between min-h-[340px] border border-[#263348]">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-[#2bff06]">
                      <span className="w-2 h-2 rounded-full bg-[#2bff06]" />
                      {project.architectureCard?.badge ?? "Enterprise Architecture"}
                    </div>
                    <h3 className="text-2xl font-medium mt-4 tracking-tight">
                      {project.architectureCard?.title ?? project.title}
                    </h3>
                    <p className="text-sm text-white/75 mt-2 leading-relaxed">
                      {project.architectureCard?.subtitle ?? project.tagline}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-6">
                    {(
                      project.architectureCard?.specs ?? [
                        { k: "Storage", v: "AES-GCM Room + RSA" },
                        { k: "Payments", v: "NFC/EMV & Dynamic UPI" },
                        { k: "Peripherals", v: "Thermal Printer SDK" },
                        { k: "Realtime", v: "MQTT + Firestore" },
                      ]
                    ).map((item) => (
                      <div
                        key={item.k}
                        className="p-3.5 rounded-2xl bg-white/5 border border-white/10"
                      >
                        <div className="text-[11px] uppercase tracking-wider text-white/55">
                          {item.k}
                        </div>
                        <div className="text-sm font-medium text-white mt-1">
                          {item.v}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      {/* Lightbox Modal for Screenshot Inspection */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[1300] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot preview"
          onClick={() => setLightboxImage(null)}
        >
          <div
            ref={lightboxRef}
            tabIndex={-1}
            className="relative max-w-4xl w-full max-h-[88vh] flex items-center justify-center outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="fixed top-6 right-6 p-2.5 rounded-full bg-white text-black hover:bg-[#f7f7f9] shadow-lg transition-colors z-10 cursor-pointer"
              aria-label="Close screenshot preview"
            >
              <X className="w-5 h-5" />
            </button>
            <Image
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              width={900}
              height={1600}
              className="max-h-[84vh] w-auto rounded-2xl object-contain bg-white shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  );
}
