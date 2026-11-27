"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Cloud, HardDrive, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

const PROFESSIONS = [
  "Photographer",
  "Videographer",
  "Video editor",
  "Content creator",
  "Cinematographer",
  "Creative studio",
  "Other",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);

  const [selectedProfessions, setSelectedProfessions] = useState<string[]>([
    "Photographer",
  ]);
  const [displayName, setDisplayName] = useState("Rahul Deshmukh");
  const [username, setUsername] = useState("rahulfilms");
  const [city, setCity] = useState("Mumbai");
  const [state, setState] = useState("Maharashtra");
  const [bio, setBio] = useState("");
  const [instagram, setInstagram] = useState("");
  const [youtube, setYoutube] = useState("");
  const [storageChoice, setStorageChoice] = useState<
    "drive" | "cloud" | "skip"
  >("cloud");
  const [projectTitle, setProjectTitle] = useState("");

  function toggleProfession(p: string) {
    setSelectedProfessions((prev) =>
      prev.includes(p) ? prev.filter((item) => item !== p) : [...prev, p]
    );
  }

  function finishOnboarding() {
    toast("Your Kalakaar workspace is ready!", "success");
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-[#F8F7F4] px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 flex items-center justify-between">
          <span className="font-heading text-base font-bold tracking-tight text-[#181818]">
            KALAKAAR
          </span>
          <span className="text-xs font-medium text-[#747474]">
            Step {step} of 5
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-[#E8E6E1]">
          <div
            className="h-full bg-[#C66A43] transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>

        <div className="rounded-2xl border border-[#E8E6E1] bg-[#FFFFFF] p-7 shadow-sm">
          {step === 1 && (
            <div>
              <h1 className="font-heading text-2xl font-semibold text-[#181818]">
                What best describes your craft?
              </h1>
              <p className="mt-1 text-xs text-[#747474]">
                Select one or more creative professions.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {PROFESSIONS.map((p) => {
                  const active = selectedProfessions.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => toggleProfession(p)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-3 text-left text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[#181818] bg-[#181818] text-white"
                          : "border-[#E8E6E1] bg-[#FFFFFF] text-[#181818] hover:bg-[#F8F7F4]"
                      }`}
                    >
                      <span>{p}</span>
                      {active && <Check className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h1 className="font-heading text-2xl font-semibold text-[#181818]">
                Your professional details
              </h1>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Display Name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
                <Input
                  label="Username"
                  hint={`kalakaar.in/@${username || "username"}`}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <Input
                  label="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                <Input
                  label="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                />
              </div>
              <Textarea
                label="Professional Bio"
                placeholder="Tell clients about your style, gear, and experience..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h1 className="font-heading text-2xl font-semibold text-[#181818]">
                Add your social links
              </h1>
              <p className="text-xs text-[#747474]">
                Optional — you can always update these later.
              </p>
              <Input
                label="Instagram"
                placeholder="https://instagram.com/username"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
              />
              <Input
                label="YouTube"
                placeholder="https://youtube.com/@channel"
                value={youtube}
                onChange={(e) => setYoutube(e.target.value)}
              />
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <h1 className="font-heading text-2xl font-semibold text-[#181818]">
                Choose your storage
              </h1>
              <p className="text-xs text-[#747474]">
                Connect Google Drive or use Kalakaar Cloud backed by Backblaze B2.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setStorageChoice("drive")}
                  className={`rounded-xl border p-4 text-left cursor-pointer ${
                    storageChoice === "drive"
                      ? "border-[#181818] bg-[#F8F7F4]"
                      : "border-[#E8E6E1]"
                  }`}
                >
                  <HardDrive className="h-5 w-5 text-[#181818]" />
                  <p className="mt-2 text-sm font-semibold">Google Drive</p>
                  <p className="mt-1 text-xs text-[#747474]">
                    Per-file scoped access via Google Picker.
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setStorageChoice("cloud")}
                  className={`rounded-xl border p-4 text-left cursor-pointer ${
                    storageChoice === "cloud"
                      ? "border-[#181818] bg-[#F8F7F4]"
                      : "border-[#E8E6E1]"
                  }`}
                >
                  <Cloud className="h-5 w-5 text-[#C66A43]" />
                  <p className="mt-2 text-sm font-semibold">Kalakaar Cloud</p>
                  <p className="mt-1 text-xs text-[#747474]">
                    Private B2 object storage for RAW &amp; 4K files.
                  </p>
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <h1 className="font-heading text-2xl font-semibold text-[#181818]">
                Create your first project
              </h1>
              <p className="text-xs text-[#747474]">
                Give your first portfolio project a name, or skip to go straight
                to your dashboard.
              </p>
              <Input
                label="Project Name"
                placeholder="e.g., The Royal Wedding — Udaipur"
                value={projectTitle}
                onChange={(e) => setProjectTitle(e.target.value)}
              />
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[#E8E6E1] pt-5">
            {step > 1 ? (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                Back
              </Button>
            ) : (
              <div />
            )}
            <div className="flex items-center gap-2">
              {step >= 3 && step < 5 && (
                <Button variant="ghost" onClick={() => setStep(step + 1)}>
                  Skip
                </Button>
              )}
              {step < 5 ? (
                <Button onClick={() => setStep(step + 1)}>
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={finishOnboarding}>
                  Finish &amp; Open Dashboard
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
