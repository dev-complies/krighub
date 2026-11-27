"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Sparkles,
  FolderKanban,
  HardDrive,
  Calculator,
  FileText,
  UserCog,
  CreditCard,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Portfolio", href: "/dashboard/portfolio", icon: Sparkles },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "My Storage", href: "/dashboard/storage", icon: HardDrive },
  { label: "Pricing Calculator", href: "/dashboard/calculator", icon: Calculator },
  { label: "Quotations", href: "/dashboard/quotations", icon: FileText },
  { label: "Profile Settings", href: "/dashboard/profile", icon: UserCog },
  { label: "Subscription & Billing", href: "/dashboard/billing", icon: CreditCard },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  }

  const navContent = (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex h-16 items-center justify-between px-5 border-b border-[#E8E6E1]">
          <Link
            href="/"
            className="flex items-center gap-2 font-heading text-base font-bold tracking-tight text-[#181818]"
          >
            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#181818] text-[10px] font-bold text-[#F8F7F4]">
              K
            </span>
            KALAKAAR
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1 text-[#747474] lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                  active
                    ? "bg-[#181818] text-white"
                    : "text-[#747474] hover:bg-[#EFECE6] hover:text-[#181818]"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#E8E6E1] p-3 space-y-1">
        <Link
          href="/@rahulfilms"
          target="_blank"
          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#181818] hover:bg-[#EFECE6]"
        >
          <span>View Public Profile</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#747474]" />
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-[#747474] hover:bg-[#EFECE6] hover:text-[#181818] cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          Log Out
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E8E6E1] bg-[#FFFFFF] px-4 lg:hidden">
        <Link
          href="/dashboard"
          className="font-heading text-sm font-bold tracking-tight text-[#181818]"
        >
          KALAKAAR
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-lg p-1.5 text-[#181818] cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#181818]/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-[#FFFFFF] border-r border-[#E8E6E1]">
            {navContent}
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-60 lg:flex-col border-r border-[#E8E6E1] bg-[#FFFFFF]">
        {navContent}
      </aside>
    </>
  );
}
