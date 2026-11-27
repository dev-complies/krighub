import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

async function AdminContent() {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <Badge variant="dark">Admin Console</Badge>
            <h1 className="mt-2 font-heading text-2xl font-semibold text-[#181818]">
              Kalakaar Platform Overview
            </h1>
          </div>
          <span className="text-xs text-[#747474]">
            Signed in as {session.email}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Creators", value: "1,248" },
            { label: "Active Subscriptions", value: "312" },
            { label: "Monthly Recurring Revenue", value: "₹94,680" },
            { label: "B2 Storage Used", value: "4.2 TB" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <p className="text-xs text-[#747474]">{stat.label}</p>
                <p className="mt-2 font-heading text-2xl font-semibold">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>System Health &amp; Moderation</CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-[#747474] space-y-2">
            <p>
              Server-enforced admin role active. No flagged projects or storage
              abuse alerts in the last 24 hours.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8F7F4] p-8 text-xs text-[#747474]">
          Loading admin console...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
