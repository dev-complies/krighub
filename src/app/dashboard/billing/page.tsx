"use client";

import React, { useState } from "react";
import { Check, CreditCard, HardDrive } from "lucide-react";
import { SUBSCRIPTION_PLANS, STORAGE_ADDONS } from "@/lib/demo-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";

export default function BillingPage() {
  const { toast } = useToast();
  const [currentPlan, setCurrentPlan] = useState("CREATOR");
  const [currentStorage, setCurrentStorage] = useState("STORAGE_100GB");

  function handleUpgrade(code: string, name: string) {
    setCurrentPlan(code);
    toast(`Switched to ${name} plan (Razorpay verification ready)`, "success");
  }

  function handleStorageAddon(code: string, name: string) {
    setCurrentStorage(code);
    toast(`Attached ${name} add-on to your subscription`, "success");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[#181818]">
          Subscription &amp; Billing
        </h1>
        <p className="mt-1 text-xs text-[#747474]">
          Platform subscriptions and Kalakaar Cloud storage add-ons are managed
          separately via Razorpay.
        </p>
      </div>

      {/* Platform Plans */}
      <div>
        <h2 className="mb-4 text-sm font-semibold text-[#181818] flex items-center gap-2">
          <CreditCard className="h-4 w-4 text-[#C66A43]" />
          Platform Plans
        </h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const active = currentPlan === plan.code;
            return (
              <Card
                key={plan.code}
                className={active ? "border-[#181818] ring-1 ring-[#181818]" : ""}
              >
                <CardContent className="p-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-semibold">{plan.name}</h3>
                      {active && <Badge variant="accent">Current</Badge>}
                    </div>
                    <p className="mt-3 font-heading text-2xl font-semibold">
                      ₹{plan.priceInr}
                      <span className="text-xs font-normal text-[#747474]">
                        /mo
                      </span>
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-[#747474]">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="h-3.5 w-3.5 text-[#C66A43]" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    className="mt-6 w-full"
                    variant={active ? "secondary" : "primary"}
                    disabled={active}
                    onClick={() => handleUpgrade(plan.code, plan.name)}
                  >
                    {active ? "Active Plan" : `Switch to ${plan.name}`}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Storage Add-ons */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-4 w-4 text-[#C66A43]" />
            Cloud Storage Add-ons (Backblaze B2)
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          {STORAGE_ADDONS.map((addon) => {
            const active = currentStorage === addon.code;
            return (
              <div
                key={addon.code}
                className={`rounded-xl border p-4 ${
                  active ? "border-[#181818] bg-[#F8F7F4]" : "border-[#E8E6E1]"
                }`}
              >
                <p className="text-sm font-semibold">{addon.name}</p>
                <p className="mt-1 text-lg font-semibold">
                  ₹{addon.priceInr}
                  <span className="text-xs font-normal text-[#747474]">/mo</span>
                </p>
                <Button
                  size="sm"
                  className="mt-4 w-full"
                  variant={active ? "secondary" : "outline"}
                  disabled={active}
                  onClick={() => handleStorageAddon(addon.code, addon.name)}
                >
                  {active ? "Attached" : "Select Add-on"}
                </Button>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
