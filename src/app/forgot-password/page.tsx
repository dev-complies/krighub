"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    toast("If an account exists, a reset link has been sent.", "success");
  }

  return (
    <div className="min-h-screen flex flex-col justify-center bg-[#F8F7F4] px-4 py-12">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-[#E8E6E1] bg-[#FFFFFF] p-7 shadow-sm">
        <h1 className="font-heading text-2xl font-semibold text-[#181818]">
          Reset your password
        </h1>
        <p className="mt-1 text-xs text-[#747474]">
          Enter your email and we&apos;ll send you a secure password reset link.
        </p>

        {sent ? (
          <div className="mt-6 rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4 text-xs text-[#181818]">
            Check your inbox for a reset link. You can close this window or{" "}
            <Link href="/login" className="font-semibold underline">
              return to login
            </Link>
            .
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="rahul@studio.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">
              Send Reset Link
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
