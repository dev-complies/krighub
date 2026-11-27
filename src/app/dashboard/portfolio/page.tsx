"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { Copy, Download, ExternalLink, Check, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

const TEMPLATES = [
  {
    id: "EDITORIAL_MINIMAL",
    name: "Editorial Minimal",
    desc: "Large typography, asymmetrical image grids, generous whitespace.",
    previewBg: "bg-[#F8F7F4] text-[#181818]",
  },
  {
    id: "CINEMATIC_DARK",
    name: "Cinematic Dark",
    desc: "Dark theme, large media previews, immersive project presentation.",
    previewBg: "bg-[#171717] text-white",
  },
  {
    id: "MODERN_GRID",
    name: "Modern Grid",
    desc: "Minimal portfolio with structured image cards and clean navigation.",
    previewBg: "bg-[#FFFFFF] text-[#181818]",
  },
] as const;

export default function PortfolioSettingsPage() {
  const { toast } = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<string>("EDITORIAL_MINIMAL");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrSvg, setQrSvg] = useState<string>("");

  const profileUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/@rahulfilms`
      : "https://kalakaar.in/@rahulfilms";

  useEffect(() => {
    QRCode.toDataURL(profileUrl, { width: 240, margin: 2 }).then(setQrDataUrl);
    QRCode.toString(profileUrl, { type: "svg", margin: 2 }).then(setQrSvg);
  }, [profileUrl]);

  function copyLink() {
    navigator.clipboard.writeText(profileUrl);
    toast("Profile link copied to clipboard", "success");
  }

  function downloadPng() {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = "kalakaar-rahulfilms-qr.png";
    a.click();
  }

  function downloadSvg() {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kalakaar-rahulfilms-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[#181818]">
            My Portfolio
          </h1>
          <p className="mt-1 text-xs text-[#747474]">
            Customize your public layout and share your portfolio via link or QR
            code.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={copyLink}>
            <Copy className="h-3.5 w-3.5" />
            Copy Link
          </Button>
          <Link href={`/@rahulfilms?template=${selectedTemplate}`} target="_blank">
            <Button variant="primary" size="sm">
              <ExternalLink className="h-3.5 w-3.5" />
              Preview Public Profile
            </Button>
          </Link>
        </div>
      </div>

      {/* Template Switcher */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#C66A43]" />
            Portfolio Templates
          </CardTitle>
          <CardDescription>
            Switch layouts anytime without losing your projects or media.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {TEMPLATES.map((tpl) => {
              const active = selectedTemplate === tpl.id;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    setSelectedTemplate(tpl.id);
                    toast(`Switched to ${tpl.name}`, "success");
                  }}
                  className={`flex flex-col rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#181818] ring-1 ring-[#181818]"
                      : "border-[#E8E6E1] hover:border-[#181818]/40"
                  }`}
                >
                  <div
                    className={`mb-3 flex h-24 items-center justify-center rounded-lg border border-[#E8E6E1] text-xs font-medium ${tpl.previewBg}`}
                  >
                    {tpl.name}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#181818]">
                      {tpl.name}
                    </span>
                    {active && <Check className="h-4 w-4 text-[#C66A43]" />}
                  </div>
                  <p className="mt-1 text-xs text-[#747474]">{tpl.desc}</p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* QR Code Sharing */}
      <Card>
        <CardHeader>
          <CardTitle>QR Code &amp; Direct Sharing</CardTitle>
          <CardDescription>
            Print on business cards, pitch decks, or share directly with
            clients.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="rounded-xl border border-[#E8E6E1] bg-[#FFFFFF] p-3">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Portfolio QR Code"
                className="h-36 w-36"
              />
            ) : (
              <div className="h-36 w-36 animate-pulse bg-[#EFECE6]" />
            )}
          </div>
          <div className="space-y-3">
            <div>
              <Badge variant="outline">Public URL</Badge>
              <p className="mt-1 text-sm font-medium text-[#181818]">
                {profileUrl}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="secondary" onClick={downloadPng}>
                <Download className="h-3.5 w-3.5" />
                Download PNG
              </Button>
              <Button size="sm" variant="secondary" onClick={downloadSvg}>
                <Download className="h-3.5 w-3.5" />
                Download SVG
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
