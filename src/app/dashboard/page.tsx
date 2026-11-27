import Link from "next/link";
import {
  Plus,
  Upload,
  ExternalLink,
  Share2,
  FileText,
  FolderKanban,
  HardDrive,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DEMO_CREATOR } from "@/lib/demo-data";

export default function DashboardOverviewPage() {
  const totalViews = DEMO_CREATOR.projects.reduce((acc, p) => acc + p.views, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[#181818]">
            Welcome back, {DEMO_CREATOR.displayName}
          </h1>
          <p className="mt-1 text-xs text-[#747474]">
            Your creative workspace, portfolio, and storage at a glance.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/projects">
            <Button size="sm" variant="primary">
              <Plus className="h-3.5 w-3.5" />
              Add Project
            </Button>
          </Link>
          <Link href="/dashboard/storage">
            <Button size="sm" variant="secondary">
              <Upload className="h-3.5 w-3.5" />
              Upload Files
            </Button>
          </Link>
          <Link href="/@rahulfilms" target="_blank">
            <Button size="sm" variant="outline">
              <ExternalLink className="h-3.5 w-3.5" />
              View Portfolio
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-[#747474]">
              <span>Profile Completeness</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-heading text-2xl font-semibold">92%</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#EFECE6]">
              <div className="h-1.5 w-[92%] rounded-full bg-[#181818]" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-[#747474]">
              <span>Total Projects</span>
              <FolderKanban className="h-4 w-4 text-[#C66A43]" />
            </div>
            <p className="mt-2 font-heading text-2xl font-semibold">
              {DEMO_CREATOR.projects.length}
            </p>
            <p className="mt-1 text-[11px] text-[#747474]">
              All published &amp; visible
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-[#747474]">
              <span>Storage Usage</span>
              <HardDrive className="h-4 w-4 text-[#747474]" />
            </div>
            <p className="mt-2 font-heading text-2xl font-semibold">
              2.5 GB{" "}
              <span className="text-xs font-normal text-[#747474]">/ 5 GB</span>
            </p>
            <p className="mt-1 text-[11px] text-[#747474]">
              B2 Cloud + Google Drive
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between text-xs text-[#747474]">
              <span>Portfolio Visits</span>
              <Eye className="h-4 w-4 text-[#747474]" />
            </div>
            <p className="mt-2 font-heading text-2xl font-semibold">
              {totalViews.toLocaleString("en-IN")}
            </p>
            <p className="mt-1 text-[11px] text-[#747474]">
              Across public project pages
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Projects</CardTitle>
            <Link
              href="/dashboard/projects"
              className="text-xs font-medium text-[#C66A43] hover:underline"
            >
              Manage all
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[#E8E6E1] p-0">
            {DEMO_CREATOR.projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between gap-4 px-5 py-3.5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={project.coverUrl}
                    alt={project.title}
                    className="h-11 w-14 rounded-lg object-cover border border-[#E8E6E1]"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#181818]">
                      {project.title}
                    </p>
                    <p className="text-xs text-[#747474]">
                      {project.category} · {project.media.length} items
                    </p>
                  </div>
                </div>
                <Badge variant="success">{project.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <Link href="/dashboard/portfolio" className="block">
              <Button variant="secondary" className="w-full justify-start">
                <Share2 className="h-4 w-4 text-[#C66A43]" />
                Share Profile &amp; QR Code
              </Button>
            </Link>
            <Link href="/dashboard/quotations" className="block">
              <Button variant="secondary" className="w-full justify-start">
                <FileText className="h-4 w-4 text-[#C66A43]" />
                Create Quotation
              </Button>
            </Link>
            <Link href="/dashboard/calculator" className="block">
              <Button variant="secondary" className="w-full justify-start">
                <HardDrive className="h-4 w-4 text-[#C66A43]" />
                Estimate Project Pricing
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
