"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  MapPin,
  Mail,
  Copy,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Star,
} from "lucide-react";
import { DemoCreator, DemoProject } from "@/lib/demo-data";
import { loadProjects } from "@/lib/local-portfolio";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

interface PublicPortfolioProps {
  creator: DemoCreator;
  templateOverride?: string;
}

export function PublicPortfolio({
  creator,
  templateOverride,
}: PublicPortfolioProps) {
  const { toast } = useToast();
  const template = templateOverride || creator.templateId;
  const isDark = template === "CINEMATIC_DARK";
  const isModernGrid = template === "MODERN_GRID";

  const [projects, setProjects] = useState<DemoProject[]>(creator.projects);
  const [activeProject, setActiveProject] = useState<DemoProject | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);

  useEffect(() => {
    setProjects(loadProjects());
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!activeProject) return;
      if (e.key === "Escape") setActiveProject(null);
      if (e.key === "ArrowRight") {
        setMediaIndex((i) => (i + 1) % activeProject.media.length);
      }
      if (e.key === "ArrowLeft") {
        setMediaIndex(
          (i) => (i - 1 + activeProject.media.length) % activeProject.media.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject]);

  function copyProfileLink() {
    navigator.clipboard.writeText(window.location.href);
    toast("Portfolio link copied!", "success");
  }

  return (
    <div
      className={`min-h-screen ${
        isDark
          ? "bg-[#171717] text-white"
          : isModernGrid
          ? "bg-[#FFFFFF] text-[#181818]"
          : "bg-[#F8F7F4] text-[#181818]"
      }`}
    >
      {/* Top Bar */}
      <header
        className={`border-b ${
          isDark ? "border-white/10" : "border-[#E8E6E1]"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="font-heading text-sm font-bold tracking-tight"
          >
            KRIGHUB
          </Link>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={isDark ? "dark" : "secondary"}
              onClick={copyProfileLink}
            >
              <Copy className="h-3.5 w-3.5" />
              Share
            </Button>
          </div>
        </div>
      </header>

      {/* Profile Header */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex items-start gap-5">
            <img
              src={creator.avatarUrl}
              alt={creator.displayName}
              className="h-20 w-20 rounded-full object-cover border border-[#E8E6E1]"
            />
            <div>
              <h1 className="font-heading text-3xl font-semibold sm:text-4xl">
                {creator.displayName}
              </h1>
              <p
                className={`mt-1 text-sm ${
                  isDark ? "text-white/70" : "text-[#747474]"
                }`}
              >
                {creator.professions.join(" · ")}
              </p>
              <div
                className={`mt-2 flex flex-wrap items-center gap-4 text-xs ${
                  isDark ? "text-white/60" : "text-[#747474]"
                }`}
              >
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {creator.city}, {creator.country}
                </span>
                <span>{creator.yearsExperience} years experience</span>
                {creator.rating && (
                  <span className="inline-flex items-center gap-1 font-medium text-[#C66A43]">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {creator.rating.toFixed(1)}
                    {creator.reviewCount ? ` (${creator.reviewCount})` : ""}
                  </span>
                )}
                {creator.showEmail && (
                  <a
                    href={`mailto:${creator.contactEmail}`}
                    className="flex items-center gap-1 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {creator.contactEmail}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {creator.socialLinks.instagram && (
              <a
                href={creator.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  isDark
                    ? "border-white/15 hover:bg-white/10"
                    : "border-[#E8E6E1] hover:bg-[#EFECE6]"
                }`}
              >
                Instagram <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {creator.socialLinks.youtube && (
              <a
                href={creator.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                  isDark
                    ? "border-white/15 hover:bg-white/10"
                    : "border-[#E8E6E1] hover:bg-[#EFECE6]"
                }`}
              >
                YouTube <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>

        <p
          className={`mt-6 max-w-2xl text-sm leading-relaxed ${
            isDark ? "text-white/80" : "text-[#747474]"
          }`}
        >
          {creator.bio}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {creator.skills.map((skill) => (
            <Badge
              key={skill}
              variant={isDark ? "dark" : "default"}
              className={isDark ? "border border-white/15" : ""}
            >
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div
          className={`grid gap-6 ${
            isModernGrid
              ? "sm:grid-cols-2 lg:grid-cols-3"
              : template === "EDITORIAL_MINIMAL"
              ? "md:grid-cols-2"
              : "grid-cols-1"
          }`}
        >
          {projects
            .filter((p) => p.isPublic && p.status === "PUBLISHED")
            .map((project, idx) => (
              <div
                key={project.id}
                onClick={() => {
                  setActiveProject(project);
                  setMediaIndex(0);
                }}
                className={`group cursor-pointer overflow-hidden rounded-2xl border transition-all ${
                  isDark
                    ? "border-white/10 bg-white/5 hover:border-white/25"
                    : "border-[#E8E6E1] bg-[#FFFFFF] hover:shadow-md"
                } ${
                  template === "EDITORIAL_MINIMAL" && idx === 0
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <div
                  className={`overflow-hidden ${
                    template === "CINEMATIC_DARK"
                      ? "aspect-[21/9]"
                      : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.coverUrl}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#C66A43]">
                    {project.category}
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-semibold">
                    {project.title}
                  </h2>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isDark ? "text-white/70" : "text-[#747474]"
                    }`}
                  >
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* Full-Screen Lightbox */}
      {activeProject && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[#171717]/95 text-white">
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
            <div>
              <h3 className="text-sm font-semibold">{activeProject.title}</h3>
              <p className="text-xs text-white/60">
                {mediaIndex + 1} / {activeProject.media.length} —{" "}
                {activeProject.media[mediaIndex]?.caption}
              </p>
            </div>
            <button
              onClick={() => setActiveProject(null)}
              className="rounded-lg p-2 hover:bg-white/10 cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center p-4">
            <button
              onClick={() =>
                setMediaIndex(
                  (i) =>
                    (i - 1 + activeProject.media.length) %
                    activeProject.media.length
                )
              }
              className="absolute left-4 rounded-full bg-white/10 p-2.5 hover:bg-white/20 cursor-pointer"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <img
              src={activeProject.media[mediaIndex]?.url}
              alt={activeProject.media[mediaIndex]?.caption || activeProject.title}
              className="max-h-[78vh] max-w-[90vw] rounded-lg object-contain"
            />
            <button
              onClick={() =>
                setMediaIndex((i) => (i + 1) % activeProject.media.length)
              }
              className="absolute right-4 rounded-full bg-white/10 p-2.5 hover:bg-white/20 cursor-pointer"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
