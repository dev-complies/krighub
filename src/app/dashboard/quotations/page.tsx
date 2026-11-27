"use client";

import React, { useState } from "react";
import { Plus, Trash2, Printer, Share2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { formatINR } from "@/lib/utils";

interface LineItem {
  id: string;
  title: string;
  quantity: number;
  unitPrice: number;
}

export default function QuotationsPage() {
  const { toast } = useToast();
  const [clientName, setClientName] = useState("Aarav & Meera");
  const [projectTitle, setProjectTitle] = useState(
    "Udaipur 3-Day Wedding Film & Photography"
  );
  const [discount, setDiscount] = useState(5000);
  const [taxPct, setTaxPct] = useState(18);
  const [terms, setTerms] = useState(
    "50% advance on booking, 50% on final delivery. Delivery within 21 working days."
  );

  const [items, setItems] = useState<LineItem[]>([
    {
      id: "1",
      title: "3-Day Cinematography & Direction",
      quantity: 1,
      unitPrice: 110000,
    },
    {
      id: "2",
      title: "Editorial Photography & Color Grading",
      quantity: 1,
      unitPrice: 65000,
    },
    {
      id: "3",
      title: "Travel & Equipment Logistics",
      quantity: 1,
      unitPrice: 15000,
    },
  ]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
  const taxable = Math.max(0, subtotal - discount);
  const taxAmount = Math.round((taxable * taxPct) / 100);
  const total = taxable + taxAmount;

  function addItem() {
    setItems([
      ...items,
      { id: String(Date.now()), title: "Additional Service", quantity: 1, unitPrice: 10000 },
    ]);
  }

  function updateItem(id: string, field: keyof LineItem, value: string | number) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }

  function removeItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-[#181818]">
            Quotation Builder
          </h1>
          <p className="mt-1 text-xs text-[#747474]">
            Create branded client quotations, export as PDF, or share a secure
            link.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              navigator.clipboard.writeText(
                `${window.location.origin}/quote/KLK-204`
              );
              toast("Shareable quotation link copied", "success");
            }}
          >
            <Share2 className="h-3.5 w-3.5" />
            Copy Share Link
          </Button>
          <Button size="sm" onClick={() => window.print()}>
            <Printer className="h-3.5 w-3.5" />
            Download PDF
          </Button>
        </div>
      </div>

      <Card className="p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8E6E1] pb-6 sm:flex-row">
          <div>
            <p className="font-heading text-lg font-bold tracking-tight">
              KALAKAAR
            </p>
            <p className="text-xs text-[#747474]">
              Rahul Deshmukh · studio@rahulfilms.in
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C66A43]">
              Quotation #KLK-204
            </p>
            <p className="text-xs text-[#747474]">
              Date: {new Date().toLocaleDateString("en-IN")}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Input
            label="Client Name"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
          <Input
            label="Project Title"
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
          />
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#747474]">
              Itemized Services
            </h3>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              className="no-print"
              onClick={addItem}
            >
              <Plus className="h-3.5 w-3.5" />
              Add Item
            </Button>
          </div>

          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 items-center gap-2 rounded-lg border border-[#E8E6E1] p-2.5"
            >
              <input
                className="col-span-6 bg-transparent text-xs font-medium outline-none"
                value={item.title}
                onChange={(e) => updateItem(item.id, "title", e.target.value)}
              />
              <input
                type="number"
                className="col-span-2 bg-transparent text-xs text-right outline-none"
                value={item.quantity}
                onChange={(e) =>
                  updateItem(item.id, "quantity", Number(e.target.value) || 1)
                }
              />
              <input
                type="number"
                className="col-span-3 bg-transparent text-xs text-right outline-none"
                value={item.unitPrice}
                onChange={(e) =>
                  updateItem(item.id, "unitPrice", Number(e.target.value) || 0)
                }
              />
              <button
                onClick={() => removeItem(item.id)}
                className="no-print col-span-1 flex justify-end text-[#747474] hover:text-[#B91C1C] cursor-pointer"
                aria-label="Remove item"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 border-t border-[#E8E6E1] pt-6 sm:grid-cols-2">
          <Textarea
            label="Payment, Delivery & Revision Terms"
            value={terms}
            onChange={(e) => setTerms(e.target.value)}
          />
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#747474]">
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-[#747474]">
              <span>Discount (₹)</span>
              <input
                type="number"
                className="w-24 rounded border border-[#E8E6E1] px-2 py-1 text-right text-xs text-[#181818]"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value) || 0)}
              />
            </div>
            <div className="flex items-center justify-between text-[#747474]">
              <span>GST / Tax (%)</span>
              <input
                type="number"
                className="w-24 rounded border border-[#E8E6E1] px-2 py-1 text-right text-xs text-[#181818]"
                value={taxPct}
                onChange={(e) => setTaxPct(Number(e.target.value) || 0)}
              />
            </div>
            <div className="flex justify-between border-t border-[#E8E6E1] pt-2 text-base font-semibold text-[#181818]">
              <span>Total Amount</span>
              <span>{formatINR(total)}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
