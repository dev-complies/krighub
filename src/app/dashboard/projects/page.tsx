"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Copy, Globe, Lock, Archive, Eye, Images, Upload } from "lucide-react";
import { DEMO_CREATOR, DemoProject } from "@/lib/demo-data";
import { loadProjects, saveProjects } from "@/lib/local-portfolio";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input, Textarea } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { useToast } from "@/components/ui/toast";
import { slugify } from "@/lib/utils";

export default function ProjectsPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [projects, setProjects] = useState<DemoProject[]>(DEMO_CREATOR.projects);
  const [filter, setFilter] = useState<"ALL" | "PUBLISHED" | "DRAFT" | "ARCHIVED">("ALL");
  const [modalOpen, setModalOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Photography");
  const [description, setDescription] = useState("");

  useEffect(() => {
    setProjects(loadProjects());
  }, []);

  function updateAndSave(updater: (prev: DemoProject[]) => DemoProject[]) {
    setProjects((prev) => {
      const next = updater(prev);
      saveProjects(next);
      return next;
    });
  }

  const filtered = projects.filter((p) =>
    filter === "ALL" ? true : p.status === filter
  );

  function createProject(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const newProj: DemoProject = {
      id: `proj-${Date.now()}`,
      title,
      slug: slugify(title),
      category,
      description,
      coverUrl:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80",
      tags: [category],
      status: "PUBLISHED",
      isPublic: true,
      featured: false,
      views: 0,
      updatedAt: new Date().toISOString().slice(0, 10),
      media: [],
    };
    updateAndSave((prev) => [newProj, ...prev]);
    setTitle("");
    setDescription("");
    setModalOpen(false);
    toast("Project created! Opening project workspace...", "success");
    router.push(`/dashboard/projects/${newProj.id}`);
  }

  function toggleStatus(id: string) {
    updateAndSave((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED" }
          : p
      )
    );
    toast("Project status updated", "success");
  }

  function toggleVisibility(id: string) {
    updateAndSave((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isPublic: !p.isPublic } : p))
    );
    toast("Visibility updated", "info");
  }

  function archiveProject(id: string) {
    updateAndSave((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "ARCHIVED" } : p))
    );
    toast("Project archived", "info");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[#181818]">
            Projects
          </h1>
          <p className="mt-1 text-xs text-[#747474]">
            Upload photos &amp; videos into projects. Published projects appear
            on your public portfolio.
          </p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="h-3.5 w-3.5" />
          New Project
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(["ALL", "PUBLISHED", "DRAFT", "ARCHIVED"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              filter === tab
                ? "bg-[#181818] text-white"
                : "bg-[#FFFFFF] border border-[#E8E6E1] text-[#747474] hover:text-[#181818]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <Card key={project.id} className="overflow-hidden flex flex-col">
            <Link
              href={`/dashboard/projects/${project.id}`}
              className="aspect-[16/10] bg-[#EFECE6] relative cursor-pointer group block"
            >
              <img
                src={project.coverUrl}
                alt={project.title}
                className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <div className="absolute top-3 left-3 flex gap-1.5">
                <Badge
                  variant={
                    project.status === "PUBLISHED"
                      ? "success"
                      : project.status === "DRAFT"
                      ? "warning"
                      : "default"
                  }
                >
                  {project.status}
                </Badge>
              </div>
              <div className="absolute bottom-3 right-3 rounded-full bg-[#181818]/80 px-2.5 py-1 text-[11px] font-medium text-white flex items-center gap-1">
                <Images className="h-3 w-3" />
                {project.media.length} files
              </div>
            </Link>
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#C66A43]">
                  {project.category}
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#181818]">
                  {project.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#747474]">
                  {project.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E8E6E1] pt-3 text-xs">
                <span className="flex items-center gap-1 text-[#747474]">
                  <Eye className="h-3.5 w-3.5" /> {project.views}
                </span>
                <div className="flex items-center gap-1">
                  <Link href={`/dashboard/projects/${project.id}`}>
                    <Button size="sm" variant="outline">
                      <Upload className="h-3 w-3" />
                      Media
                    </Button>
                  </Link>
                  <button
                    onClick={() => toggleVisibility(project.id)}
                    className="rounded p-1.5 text-[#747474] hover:bg-[#F8F7F4] hover:text-[#181818] cursor-pointer"
                    title={project.isPublic ? "Public" : "Private"}
                  >
                    {project.isPublic ? (
                      <Globe className="h-3.5 w-3.5" />
                    ) : (
                      <Lock className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `${window.location.origin}/@rahulfilms#${project.slug}`
                      );
                      toast("Project link copied", "success");
                    }}
                    className="rounded p-1.5 text-[#747474] hover:bg-[#F8F7F4] hover:text-[#181818] cursor-pointer"
                    title="Copy link"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => archiveProject(project.id)}
                    className="rounded p-1.5 text-[#747474] hover:bg-[#F8F7F4] hover:text-[#181818] cursor-pointer"
                    title="Archive"
                  >
                    <Archive className="h-3.5 w-3.5" />
                  </button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => toggleStatus(project.id)}
                  >
                    {project.status === "PUBLISHED" ? "Unpublish" : "Publish"}
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Create Project Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create New Project"
        description="Add a new project to your Krighub portfolio."
      >
        <form onSubmit={createProject} className="space-y-4">
          <Input
            label="Project Title"
            placeholder="e.g., Jaipur Heritage Editorial"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            label="Category"
            placeholder="e.g., Wedding Photography, Documentary Film"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
          <Textarea
            label="Description"
            placeholder="Describe the brief, equipment, and creative approach..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Project</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
