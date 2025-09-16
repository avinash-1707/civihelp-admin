"use client";

import * as React from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Award, Zap, ShieldCheck, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

// --- Mock Data for Earned Badges ---
const earnedBadges = [
  {
    icon: <Award className="h-8 w-8 text-yellow-500" />,
    title: "Community Hero",
    description: "Resolved 50 high-priority issues.",
  },
  {
    icon: <Zap className="h-8 w-8 text-blue-500" />,
    title: "Rapid Responder",
    description: "Maintained an average response time under 4 hours.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-green-500" />,
    title: "Quality Champion",
    description: "Achieved a 95% citizen satisfaction score.",
  },
  {
    icon: <Clock className="h-8 w-8 text-indigo-500" />,
    title: "Night Owl",
    description: "Resolved 10 issues outside of standard working hours.",
  },
];

// --- Main Page Component ---
export default function ProfilePage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-br from-blue-700 to-green-500 bg-clip-text text-transparent">Your Profile</h1>
        <p className="text-muted-foreground">
          Manage your account settings, notifications, and view your accomplishments.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {/* Left Column */}
        <div className="md:col-span-1 flex flex-col gap-8">
          <Card className="bg-card/60 backdrop-blur-sm border shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardContent className="pt-6 flex flex-col items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarFallback className="text-3xl">AD</AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold">Admin User</h2>
              <p className="text-muted-foreground">Lead Administrator</p>
              <Button size="sm" className="mt-4 bg-gradient-to-br from-blue-400 to-blue-700">Change Photo</Button>
            </CardContent>
          </Card>
          <Card className="bg-card/60 backdrop-blur-sm border shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Earned Badges</CardTitle>
              <CardDescription>Your accomplishments and contributions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {earnedBadges.map((badge) => (
                <div key={badge.title} className="flex items-center gap-4">
                  <div>{badge.icon}</div>
                  <div>
                    <p className="font-semibold">{badge.title}</p>
                    <p className="text-xs text-muted-foreground">{badge.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2 flex flex-col gap-8">
          <Card className="bg-card/60 backdrop-blur-sm border shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardHeader >
              <CardTitle className="text-xl font-bold">Profile Information</CardTitle>
            </CardHeader >
            <CardContent className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" defaultValue="Admin User" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" defaultValue="admin@civihelp.app" disabled />
              </div>
              <div className="space-y-1">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" placeholder="Tell us a little about yourself." />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card/60 backdrop-blur-sm border hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Notifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-4">
              <div className="flex items-center justify-between">
                {/* This div ensures the text content is grouped and left-aligned */}
                <div>
                  <Label htmlFor="new-issues" className="font-medium">
                    New Issue Reports
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Get notified when a new issue is submitted.
                  </p>
                </div>
                <Switch id="new-issues" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="weekly-summary" className="font-medium">
                    Weekly Summaries
                  </Label>
                   <p className="text-xs text-muted-foreground">
                    Receive a summary of all activity every Monday.
                  </p>
                </div>
                <Switch id="weekly-summary" />
              </div>
            </CardContent>
          </Card>
          <div className="flex justify-end gap-2">
            <Button variant="outline">Cancel</Button>
            <Button className="bg-gradient-to-br from-blue-400 to-blue-700">Save Changes</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
