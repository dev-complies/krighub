"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function SettingsPage() {
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[#181818]">
          Account Settings
        </h1>
        <p className="mt-1 text-xs text-[#747474]">
          Security, sessions, and connected OAuth permissions.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#C66A43]" />
            Security &amp; Sessions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-xs text-[#747474]">
          <p>
            Your Kalakaar session is protected with HTTP-only signed cookies.
            Google Login and Google Drive permissions are managed separately.
          </p>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => toast("Password reset email sent", "success")}
          >
            Send Password Reset Email
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
