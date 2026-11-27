"use client";

import React, { useState } from "react";
import { DEMO_CREATOR } from "@/lib/demo-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function ProfileSettingsPage() {
  const { toast } = useToast();
  const [displayName, setDisplayName] = useState(DEMO_CREATOR.displayName);
  const [username, setUsername] = useState(DEMO_CREATOR.username);
  const [city, setCity] = useState(DEMO_CREATOR.city);
  const [bio, setBio] = useState(DEMO_CREATOR.bio);
  const [isPublic, setIsPublic] = useState(DEMO_CREATOR.isPublic);
  const [showEmail, setShowEmail] = useState(DEMO_CREATOR.showEmail);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    toast("Profile settings saved", "success");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-[#181818]">
          Profile Settings
        </h1>
        <p className="mt-1 text-xs text-[#747474]">
          Manage your public creator identity and privacy controls.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Identity &amp; Bio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
              <Input
                label="Username"
                hint={`kalakaar.in/@${username}`}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <Input
                label="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <Textarea
              label="Bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Privacy Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <label className="flex items-center justify-between cursor-pointer">
              <span>Make my portfolio public</span>
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span>Show contact email on public profile</span>
              <input
                type="checkbox"
                checked={showEmail}
                onChange={(e) => setShowEmail(e.target.checked)}
              />
            </label>
          </CardContent>
        </Card>

        <Button type="submit">Save Changes</Button>
      </form>
    </div>
  );
}
