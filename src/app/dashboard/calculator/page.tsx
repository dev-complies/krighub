"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Calculator, ArrowRight, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { formatINR } from "@/lib/utils";

export default function PricingCalculatorPage() {
  const router = useRouter();
  const { toast } = useToast();

  const [serviceType, setServiceType] = useState("Cinematography");
  const [workHours, setWorkHours] = useState(16);
  const [hourlyRate, setHourlyRate] = useState(2500);
  const [postHours, setPostHours] = useState(12);
  const [equipmentCost, setEquipmentCost] = useState(12000);
  const [travelCost, setTravelCost] = useState(6500);
  const [teamCost, setTeamCost] = useState(8000);
  const [otherCost, setOtherCost] = useState(0);
  const [profitMarginPct, setProfitMarginPct] = useState(25);
  const [deliverables, setDeliverables] = useState(3);
  const [revisions, setRevisions] = useState(2);

  const laborCost = (workHours + postHours) * hourlyRate;
  const directCost =
    laborCost + equipmentCost + travelCost + teamCost + otherCost;
  // Cost-plus pricing: quote = directCost / (1 - margin) when margin < 100
  const marginDecimal = Math.min(0.9, Math.max(0, profitMarginPct / 100));
  const suggestedQuote = Math.round(directCost / (1 - marginDecimal));
  const estimatedProfit = suggestedQuote - directCost;

  function saveCalculation() {
    toast("Pricing calculation saved to your account", "success");
  }

  function convertToQuote() {
    toast("Opening Quotation Builder with this estimate", "info");
    router.push("/dashboard/quotations");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[#181818]">
          Creator Pricing Calculator
        </h1>
        <p className="mt-1 text-xs text-[#747474]">
          Cost-plus pricing estimator. All inputs are editable; suggested
          amounts are estimates based on your costs and target margin.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calculator className="h-4 w-4 text-[#C66A43]" />
              Project Cost Inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#181818] mb-1.5">
                Service Type
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#E8E6E1] bg-[#FFFFFF] px-3 text-sm"
              >
                {[
                  "Photography",
                  "Videography",
                  "Video editing",
                  "Content creation",
                  "Cinematography",
                  "Custom service",
                ].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Shoot / Working Hours"
              type="number"
              value={workHours}
              onChange={(e) => setWorkHours(Number(e.target.value) || 0)}
            />
            <Input
              label="Hourly Rate (₹)"
              type="number"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value) || 0)}
            />
            <Input
              label="Editing / Post-Production Hours"
              type="number"
              value={postHours}
              onChange={(e) => setPostHours(Number(e.target.value) || 0)}
            />
            <Input
              label="Equipment Rental (₹)"
              type="number"
              value={equipmentCost}
              onChange={(e) => setEquipmentCost(Number(e.target.value) || 0)}
            />
            <Input
              label="Travel & Stay (₹)"
              type="number"
              value={travelCost}
              onChange={(e) => setTravelCost(Number(e.target.value) || 0)}
            />
            <Input
              label="Assistants / Crew (₹)"
              type="number"
              value={teamCost}
              onChange={(e) => setTeamCost(Number(e.target.value) || 0)}
            />
            <Input
              label="Other Expenses (₹)"
              type="number"
              value={otherCost}
              onChange={(e) => setOtherCost(Number(e.target.value) || 0)}
            />
            <Input
              label="Target Profit Margin (%)"
              type="number"
              min={0}
              max={85}
              value={profitMarginPct}
              onChange={(e) => setProfitMarginPct(Number(e.target.value) || 0)}
            />
            <Input
              label="Deliverables Count"
              type="number"
              value={deliverables}
              onChange={(e) => setDeliverables(Number(e.target.value) || 1)}
            />
            <Input
              label="Revision Allowance"
              type="number"
              value={revisions}
              onChange={(e) => setRevisions(Number(e.target.value) || 0)}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 bg-[#171717] text-white border-[#171717]">
          <CardHeader className="border-white/10">
            <CardTitle className="text-white">Pricing Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-white/70">
                <span>Labor ({workHours + postHours} hrs)</span>
                <span>{formatINR(laborCost)}</span>
              </div>
              <div className="flex justify-between text-white/70">
                <span>Equipment, Travel &amp; Crew</span>
                <span>
                  {formatINR(equipmentCost + travelCost + teamCost + otherCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 font-medium">
                <span>Estimated Direct Cost</span>
                <span>{formatINR(directCost)}</span>
              </div>
              <div className="flex justify-between text-[#C66A43] font-medium">
                <span>Target Profit ({profitMarginPct}%)</span>
                <span>{formatINR(estimatedProfit)}</span>
              </div>
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              <p className="text-xs uppercase tracking-wider text-white/60">
                Suggested Quotation
              </p>
              <p className="mt-1 font-heading text-3xl font-semibold">
                {formatINR(suggestedQuote)}
              </p>
              <p className="mt-1 text-[11px] text-white/60">
                Includes {deliverables} deliverables &amp; {revisions} revisions.
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Button variant="dark" onClick={convertToQuote}>
                Convert to Quotation
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
                onClick={saveCalculation}
              >
                <Save className="h-4 w-4" />
                Save Calculation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
