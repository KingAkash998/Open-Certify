"use client";

import React from "react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Stack } from "@/components/layout/Stack";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useProgress } from "@/hooks/uesProgress";
import { Award, BookOpen, CheckCircle, Shield } from "lucide-react";

export default function ProfilePage() {
  const { progress } = useProgress();

  const profileTabs = [
    {
      id: "progress",
      label: "Learning Activity",
      content: (
        <Stack spacing={4}>
          <Card>
            <Stack spacing={2}>
              <h3 className="text-sm font-bold text-foreground">
                Active Certification
              </h3>
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <p className="text-xs font-semibold">
                    AI Engineering Professional
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono">
                    Module 1: Mathematical Foundations for AI
                  </p>
                </div>
                <Badge variant="default">In Progress</Badge>
              </div>
              <div className="text-xs font-mono text-muted-foreground pt-1 flex justify-between">
                <span>
                  Completed Lessons: {progress.completedLessons.length}
                </span>
                <span>Labs Completed: {progress.completedLabs.length}</span>
              </div>
            </Stack>
          </Card>
        </Stack>
      ),
    },
    {
      id: "certificates",
      label: "Certificates",
      content: (
        <Card>
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-2">
            <Award className="h-10 w-10 text-primary opacity-60" />
            <h4 className="text-xs font-bold">No Certificates Earned Yet</h4>
            <p className="text-xs text-muted-foreground max-w-xs">
              Complete all required modules and labs in a certification track to
              issue your verified completion certificate.
            </p>
          </div>
        </Card>
      ),
    },
  ];

  return (
    <PageContainer>
      <Stack spacing={6}>
        {/* Profile Card Header */}
        <Card className="bg-surface">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-4">
              <div className="h-14 w-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold font-mono text-lg">
                AI
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground">
                  Learner Account
                </h1>
                <p className="text-xs font-mono text-muted-foreground">
                  student@opencertify.io
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline">Learner Tier</Badge>
                  <Badge variant="secondary">Pro Member</Badge>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Learning Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <div className="flex items-center space-x-3">
              <BookOpen className="h-5 w-5 text-primary" />
              <div>
                <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                  Lessons Done
                </span>
                <span className="text-base font-bold font-mono">
                  {progress.completedLessons.length}
                </span>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-5 w-5 text-emerald-400" />
              <div>
                <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                  Labs Passed
                </span>
                <span className="text-base font-bold font-mono">
                  {progress.completedLabs.length}
                </span>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center space-x-3">
              <Shield className="h-5 w-5 text-amber-400" />
              <div>
                <span className="text-[10px] font-mono text-muted-foreground uppercase block">
                  Current Streak
                </span>
                <span className="text-base font-bold font-mono">5 Days</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Tabbed Activity / Certificates */}
        <Tabs defaultValue={profileTabs[0]?.id}>
          <TabsList>
            {profileTabs.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {profileTabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id}>
              {tab.content}
            </TabsContent>
          ))}
        </Tabs>
      </Stack>
    </PageContainer>
  );
}
