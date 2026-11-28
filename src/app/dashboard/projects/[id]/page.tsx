"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Upload,
  Trash2,
  Globe,
  Lock,
  ExternalLink,
  Image as ImageIcon,
  HardDrive,
  Folder,
} from "lucide-react";
import { DemoProject } from "@/lib/demo-data";
import { loadProjects, saveProjects } from "@/lib/local-portfolio";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";

const DEMO_DRIVE_FOLDERS = [
  {
    id: "drv-1",
    name: "Udaipur Wedding Selects",
    files: [
      {
        url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
        caption: "Drive: Courtyard Ceremony",
      },
      {
        url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80",
        caption: "Drive: Bridal Portrait",
      },
    ],
  },
  {
    id: "drv-2",
    name: "Jaipur Heritage Pre-Wedding",
    files: [
      {
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
        caption: "Drive: Evening Celebration",
      },
      {
        url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80",
        caption: "Drive: Editorial Frame",
      },
    ],
  },
];

function ProjectDetailWorkspaceContent() {
  const params = useParams<{ id: string }>();
  const { toast } = useToast();
  const [projects, setProjects] = useState<DemoProject[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [driveModalOpen, setDriveModalOpen] = useState(false);

  useEffect(() => {
    setProjects(loadProjects());
    setLoaded(true);
  }, []);

  const project = projects.find((p) => p.id === params.id) || null;

  function updateProject(updater: (p: DemoProject) => DemoProject) {
    setProjects((prev) => {
      const next = prev.map((p) => (p.id === params.id ? updater(p) : p));
      saveProjects(next);
      return next;
    });
  }

  function handleMediaUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const isVideo = file.type.startsWith("video/");
        updateProject((p) => {
          const newMedia = {
            id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            url: dataUrl,
            type: (isVideo ? "video" : "image") as "image" | "video",
            caption: file.name.replace(/\.[^/.]+$/, ""),
            provider: "B2_CLOUD" as const,
          };
          return {
            ...p,
            coverUrl: p.media.length === 0 && !isVideo ? dataUrl : p.coverUrl,
            media: [...p.media, newMedia],
          };
        });
      };
      reader.readAsDataURL(file);
    });
    toast(`Uploaded ${files.length} file(s) to project`, "success");
    e.target.value = "";
  }

  if (!loaded) {
    return (
      <div className="py-12 text-xs text-[#747474]">
        Loading project workspace...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="space-y-4 py-12">
        <p className="text-sm text-[#747474]">Project not found.</p>
        <Link href="/dashboard/projects">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Projects
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E8E6E1] pb-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <Link
            href="/dashboard/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#747474] hover:text-[#181818]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Projects
          </Link>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <h1 className="font-heading text-2xl font-semibold text-[#181818]">
              {project.title}
            </h1>
            <Badge
              variant={project.status === "PUBLISHED" ? "success" : "warning"}
            >
              {project.status}
            </Badge>
          </div>
          <p className="text-xs text-[#747474]">
            {project.category} · {project.media.length} files uploaded
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              updateProject((p) => ({ ...p, isPublic: !p.isPublic }));
              toast("Visibility updated", "info");
            }}
          >
            {project.isPublic ? (
              <>
                <Globe className="h-3.5 w-3.5" /> Public
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5" /> Private
              </>
            )}
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              updateProject((p) => ({
                ...p,
                status: p.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED",
              }));
              toast("Project status updated", "success");
            }}
          >
            {project.status === "PUBLISHED" ? "Unpublish" : "Publish"}
          </Button>
          <Link href="/@rahulfilms" target="_blank">
            <Button size="sm" variant="outline">
              <ExternalLink className="h-3.5 w-3.5" />
              View on Portfolio
            </Button>
          </Link>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setDriveModalOpen(true)}
          >
            <HardDrive className="h-3.5 w-3.5" />
            Link Google Drive
          </Button>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#181818] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2E2E2E]">
            <Upload className="h-3.5 w-3.5" />
            Add Pictures
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              className="hidden"
              onChange={handleMediaUpload}
            />
          </label>
        </div>
      </div>

      {/* Upload Dropzone */}
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#C66A43]/60 bg-[#FFFFFF] p-8 text-center transition-colors hover:bg-[#F8F7F4]">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F7F4] border border-[#E8E6E1] text-[#C66A43]">
          <Upload className="h-5 w-5" />
        </div>
        <p className="mt-3 text-sm font-semibold text-[#181818]">
          Click to upload photos or videos to this project
        </p>
        <p className="mt-1 text-xs text-[#747474]">
          Supports JPG, PNG, WebP, MP4 — uploaded files appear in your public
          portfolio gallery
        </p>
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          className="hidden"
          onChange={handleMediaUpload}
        />
      </label>

      {/* Full-Width Media Grid */}
      {project.media.length === 0 ? (
        <Card className="p-12 text-center">
          <ImageIcon className="mx-auto h-8 w-8 text-[#747474]" />
          <p className="mt-3 text-sm font-medium text-[#181818]">
            No pictures uploaded yet
          </p>
          <p className="mt-1 text-xs text-[#747474]">
            Use the upload box above to add your work to this project.
          </p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {project.media.map((item) => (
            <Card key={item.id} className="group overflow-hidden">
              <div className="relative aspect-[4/3] bg-[#EFECE6]">
                <img
                  src={item.url}
                  alt={item.caption}
                  className="h-full w-full object-cover"
                />
                <button
                  onClick={() => {
                    updateProject((p) => ({
                      ...p,
                      media: p.media.filter((m) => m.id !== item.id),
                    }));
                    toast("Picture removed", "info");
                  }}
                  className="absolute top-2 right-2 rounded-full bg-[#181818]/80 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
                  aria-label="Remove picture"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Demo Google Drive Folder Picker */}
      <Modal
        open={driveModalOpen}
        onClose={() => setDriveModalOpen(false)}
        title="Link Google Drive Folder (Demo)"
        description="Select a folder from your Google Drive. Its photos will appear in this project and on your public portfolio without using Krighub Cloud storage."
      >
        <div className="space-y-2.5">
          {DEMO_DRIVE_FOLDERS.map((folder) => (
            <button
              key={folder.id}
              type="button"
              onClick={() => {
                updateProject((p) => ({
                  ...p,
                  media: [
                    ...p.media,
                    ...folder.files.map((f, idx) => ({
                      id: `drv-${Date.now()}-${idx}`,
                      url: f.url,
                      type: "image" as const,
                      caption: f.caption,
                      provider: "GOOGLE_DRIVE" as const,
                    })),
                  ],
                }));
                setDriveModalOpen(false);
                toast(
                  `Linked "${folder.name}" (${folder.files.length} photos) from Google Drive`,
                  "success"
                );
              }}
              className="flex w-full items-center justify-between rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] px-4 py-3 text-left transition-colors hover:border-[#181818] cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Folder className="h-4 w-4 text-[#C66A43]" />
                <div>
                  <p className="text-xs font-semibold text-[#181818]">
                    {folder.name}
                  </p>
                  <p className="text-[11px] text-[#747474]">
                    {folder.files.length} photos · Read-only Drive link
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-[#181818]">
                Connect
              </span>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}

export default function ProjectDetailWorkspacePage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-xs text-[#747474]">
          Loading project workspace...
        </div>
      }
    >
      <ProjectDetailWorkspaceContent />
    </Suspense>
  );
}
