"use client";

import React, { useState } from "react";
import {
  Cloud,
  HardDrive,
  Upload,
  Search,
  LayoutGrid,
  List,
  Trash2,
  FolderPlus,
  RefreshCw,
} from "lucide-react";
import { DEMO_STORAGE_FILES } from "@/lib/demo-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { formatBytes } from "@/lib/utils";

export default function StoragePage() {
  const { toast } = useToast();
  const [files, setFiles] = useState(DEMO_STORAGE_FILES);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");
  const [driveConnected, setDriveConnected] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const totalUsed = files.reduce((acc, f) => acc + f.sizeBytes, 0);
  const quotaBytes = 5 * 1024 * 1024 * 1024; // 5 GB
  const pct = Math.min(100, Math.round((totalUsed / quotaBytes) * 100));

  const filtered = files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.folder.toLowerCase().includes(search.toLowerCase())
  );

  function toggleSelect(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleBulkDelete() {
    setFiles((prev) => prev.filter((f) => !selectedIds.includes(f.id)));
    setSelectedIds([]);
    toast("Selected files removed", "info");
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await fetch("/api/storage/presign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileName: file.name,
        mimeType: file.type || "application/octet-stream",
        sizeBytes: file.size,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      toast(data.error || "Upload failed", "error");
      return;
    }
    setFiles((prev) => [
      {
        id: `f-${Date.now()}`,
        name: file.name,
        folder: "/Uploads",
        sizeBytes: file.size,
        mimeType: file.type || "application/octet-stream",
        provider: "B2_CLOUD",
        visibility: "PRIVATE",
        updatedAt: new Date().toISOString().slice(0, 10),
        thumbnailUrl:
          "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400&q=80",
      },
      ...prev,
    ]);
    toast(
      data.mode === "demo"
        ? `Uploaded ${file.name} (Demo B2 mode)`
        : `Uploaded ${file.name} to Kalakaar Cloud`,
      "success"
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[#181818]">
            My Storage
          </h1>
          <p className="mt-1 text-xs text-[#747474]">
            Manage your Kalakaar Cloud (Backblaze B2) files and Google Drive
            selections.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setDriveConnected(!driveConnected);
              toast(
                driveConnected
                  ? "Google Drive disconnected"
                  : "Google Drive connected (per-file scope)",
                "info"
              );
            }}
          >
            <HardDrive className="h-3.5 w-3.5" />
            {driveConnected ? "Google Drive: Connected" : "Connect Google Drive"}
          </Button>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#181818] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2E2E2E]">
            <Upload className="h-3.5 w-3.5" />
            Upload to B2 Cloud
            <input
              type="file"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>
        </div>
      </div>

      {/* Quota Bar */}
      <Card>
        <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#181818] flex items-center gap-1.5">
                <Cloud className="h-4 w-4 text-[#C66A43]" />
                Kalakaar Cloud Quota
              </span>
              <span className="text-[#747474]">
                {formatBytes(totalUsed)} of {formatBytes(quotaBytes)} ({pct}%)
              </span>
            </div>
            <div className="mt-2 h-2 w-full rounded-full bg-[#EFECE6]">
              <div
                className="h-2 rounded-full bg-[#C66A43]"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#747474]">
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Private bucket · Signed URLs</span>
          </div>
        </CardContent>
      </Card>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-3 h-4 w-4 text-[#747474]" />
          <Input
            placeholder="Search files or folders..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          {selectedIds.length > 0 && (
            <Button size="sm" variant="danger" onClick={handleBulkDelete}>
              <Trash2 className="h-3.5 w-3.5" />
              Delete ({selectedIds.length})
            </Button>
          )}
          <Button
            size="sm"
            variant="secondary"
            onClick={() => toast("Folder created", "success")}
          >
            <FolderPlus className="h-3.5 w-3.5" />
            New Folder
          </Button>
          <div className="flex rounded-lg border border-[#E8E6E1] bg-[#FFFFFF] p-0.5">
            <button
              onClick={() => setView("grid")}
              className={`rounded-md p-1.5 cursor-pointer ${
                view === "grid" ? "bg-[#181818] text-white" : "text-[#747474]"
              }`}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`rounded-md p-1.5 cursor-pointer ${
                view === "list" ? "bg-[#181818] text-white" : "text-[#747474]"
              }`}
              aria-label="List view"
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Files */}
      {view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((file) => {
            const selected = selectedIds.includes(file.id);
            return (
              <Card
                key={file.id}
                onClick={() => toggleSelect(file.id)}
                className={`cursor-pointer overflow-hidden transition-all ${
                  selected ? "ring-2 ring-[#C66A43]" : ""
                }`}
              >
                <div className="aspect-[4/3] bg-[#EFECE6] relative">
                  <img
                    src={file.thumbnailUrl}
                    alt={file.name}
                    className="h-full w-full object-cover"
                  />
                  <Badge
                    variant="dark"
                    className="absolute bottom-2 left-2 text-[10px]"
                  >
                    {file.provider === "B2_CLOUD" ? "B2 Cloud" : "Google Drive"}
                  </Badge>
                </div>
                <div className="p-3">
                  <p className="truncate text-xs font-medium text-[#181818]">
                    {file.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#747474]">
                    {formatBytes(file.sizeBytes)} · {file.folder}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="overflow-hidden">
          <div className="divide-y divide-[#E8E6E1]">
            {filtered.map((file) => (
              <div
                key={file.id}
                onClick={() => toggleSelect(file.id)}
                className="flex items-center justify-between px-4 py-3 text-xs hover:bg-[#F8F7F4] cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(file.id)}
                    onChange={() => {}}
                    className="rounded"
                  />
                  <span className="truncate font-medium text-[#181818]">
                    {file.name}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-[#747474] shrink-0">
                  <span>{file.folder}</span>
                  <span>{formatBytes(file.sizeBytes)}</span>
                  <Badge variant="outline">
                    {file.provider === "B2_CLOUD" ? "B2 Cloud" : "Drive"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
