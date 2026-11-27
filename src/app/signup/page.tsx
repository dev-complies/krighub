"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast(data.error || "Could not create account", "error");
        return;
      }
      toast("Account created! Let's set up your profile.", "success");
      router.push(data.redirectTo || "/onboarding");
    } catch {
      toast("Something went wrong", "error");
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
            Create your Kalakaar space
          </h1>
          <p className="mt-1 text-xs text-[#747474]">
            Start with a free portfolio. Upgrade anytime.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Full name"
              placeholder="Rahul Deshmukh"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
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
              placeholder="At least 6 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <Button type="submit" className="w-full" isLoading={loading}>
              Get Started for Free
            </Button>
          </form>

          <p className="mt-6 text-center text-xs text-[#747474]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-[#181818] hover:underline"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
