"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Invalid credentials", "error");
        return;
      }
      toast("Welcome back to Kalakaar", "success");
      router.push(data.redirectTo || "/dashboard");
    } catch {
      toast("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin(demoEmail: string) {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, password: "demo-password" }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push(data.redirectTo || "/dashboard");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center bg-[#F8F7F4] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <Link
          href="/"
          className="mb-8 flex items-center justify-center gap-2 font-heading text-lg font-bold tracking-tight text-[#181818]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#181818] text-xs font-bold text-[#F8F7F4]">
            K
          </span>
          KALAKAAR
        </Link>

        <div className="rounded-2xl border border-[#E8E6E1] bg-[#FFFFFF] p-7 shadow-sm">
          <h1 className="font-heading text-2xl font-semibold text-[#181818]">
            Welcome back
          </h1>
          <p className="mt-1 text-xs text-[#747474]">
            Sign in to manage your portfolio, projects, and storage.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="rahul@studio.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="flex items-center justify-end">
              <Link
                href="/forgot-password"
                className="text-xs font-medium text-[#C66A43] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <Button type="submit" className="w-full" isLoading={loading}>
              Log In
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#E8E6E1]" />
            <span className="text-[11px] uppercase tracking-wider text-[#747474]">
              or
            </span>
            <div className="h-px flex-1 bg-[#E8E6E1]" />
          </div>

          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={() => handleDemoLogin("rahul@rahulfilms.in")}
            disabled={loading}
          >
            Continue with Google (Demo Creator)
          </Button>

          <div className="mt-4 rounded-lg border border-[#E8E6E1] bg-[#F8F7F4] p-3 text-[11px] text-[#747474]">
            <p className="font-medium text-[#181818]">Quick Demo Access</p>
            <div className="mt-1.5 flex gap-2">
              <button
                type="button"
                onClick={() => handleDemoLogin("rahul@rahulfilms.in")}
                className="underline hover:text-[#181818] cursor-pointer"
              >
                Creator Dashboard
              </button>
              <span>·</span>
              <button
                type="button"
                onClick={() => handleDemoLogin("admin@kalakaar.in")}
                className="underline hover:text-[#181818] cursor-pointer"
              >
                Admin Panel
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[#747474]">
            New to Kalakaar?{" "}
            <Link
              href="/signup"
              className="font-medium text-[#181818] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
