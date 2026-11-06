/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ALL_CERTIFICATIONS } from "@/data";
import { Certification } from "@/types/learning";
import { PageContainer } from "@/components/layout/PageContainer";
import { Stack } from "@/components/layout/Stack";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import {AppShell} from "@/components/layout/AppShell";


export default function DashboardPage() {
  // Initialize state directly from localStorage
  const [activeCert, setActiveCert] = useState<Certification>(() => {
    if (typeof window !== "undefined") {
      const storedCertSlug = localStorage.getItem("active_cert_slug");
      const found = ALL_CERTIFICATIONS.find((c) => c.slug === storedCertSlug);
      if (found) return found;
    }
    // Fallback to Python certification or first certification available
    return (
      ALL_CERTIFICATIONS.find((c) => c.slug === "python-programming") ||
      ALL_CERTIFICATIONS[0]
    );
  });

  const [activeModuleSlug, setActiveModuleSlug] = useState<string>(() => {
    if (typeof window !== "undefined" && activeCert) {
      return (
        localStorage.getItem(`last_module_${activeCert.slug}`) ||
        activeCert.modules?.[0]?.slug ||
        ""
      );
    }
    return activeCert?.modules?.[0]?.slug || "";
  });

  const [activeLessonSlug, setActiveLessonSlug] = useState<string>(() => {
    if (typeof window !== "undefined" && activeCert) {
      return (
        localStorage.getItem(`last_lesson_${activeCert.slug}`) ||
        activeCert.modules?.[0]?.lessons?.[0]?.slug ||
        ""
      );
    }
    return activeCert?.modules?.[0]?.lessons?.[0]?.slug || "";
  });

  // Function to switch active certifications on click
  const handleSelectCert = (cert: Certification) => {
    setActiveCert(cert);
    if (typeof window !== "undefined") {
      localStorage.setItem("active_cert_slug", cert.slug);
      const modSlug =
        localStorage.getItem(`last_module_${cert.slug}`) ||
        cert.modules?.[0]?.slug ||
        "";
      const lesSlug =
        localStorage.getItem(`last_lesson_${cert.slug}`) ||
        cert.modules?.[0]?.lessons?.[0]?.slug ||
        "";
      setActiveModuleSlug(modSlug);
      setActiveLessonSlug(lesSlug);
    }
  };

  if (!activeCert) return null;

  const totalModules = activeCert.totalModules || activeCert.modules?.length || 0;
  const completedModules = 0; // Replace with dynamic completion tracker state when implemented
  const progressPercent = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const currentModuleTitle =
    activeCert.modules?.find((m) => m.slug === activeModuleSlug)?.title ||
    activeCert.modules?.[0]?.title ||
    "Getting Started";

  return (
    <AppShell>
      <PageContainer maxWidth="7xl" className="py-8 space-y-8">
        {/* Header Banner */}
        <Stack direction="row" align="center" justify="between" wrap>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Student Dashboard
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Track your progress and continue learning.
            </p>
          </div>
          <Badge variant="success" size="md">
            ● Status: Active Learner
          </Badge>
        </Stack>

        {/* Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card variant="default" padding="md">
            <CardHeader>
            <span className="text-xs font-mono uppercase text-muted-foreground">
              Active Track
            </span>
              <CardTitle className="text-xl font-bold">{activeCert.title}</CardTitle>
            </CardHeader>
          </Card>

          <Card variant="default" padding="md">
            <CardHeader>
            <span className="text-xs font-mono uppercase text-muted-foreground">
              Modules Completed
            </span>
              <CardTitle className="text-2xl font-bold">
                {completedModules} / {totalModules}
              </CardTitle>
            </CardHeader>
          </Card>

          <Card variant="default" padding="md">
            <CardHeader>
            <span className="text-xs font-mono uppercase text-muted-foreground">
              Overall Progress
            </span>
              <CardTitle className="text-2xl font-bold">{progressPercent}%</CardTitle>
            </CardHeader>
          </Card>

          <Card variant="default" padding="md">
            <CardHeader>
            <span className="text-xs font-mono uppercase text-muted-foreground">
              Est. Hours Left
            </span>
              <CardTitle className="text-2xl font-bold">
                ~{activeCert.estimatedHours} hrs
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {/* Dynamic Active Certification */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card variant="default" padding="lg">
              <Stack spacing={6}>
                <Stack direction="row" align="center" justify="between" wrap>
                  <Stack direction="row" spacing={2} align="center">
                    <Badge variant="primary">{activeCert.category}</Badge>
                    <Badge variant="warning">In Progress</Badge>
                  </Stack>
                  <span className="text-xs font-mono text-muted-foreground">
                  {completedModules} of {totalModules} Modules
                </span>
                </Stack>

                <div>
                  <CardTitle className="text-xl">{activeCert.title}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    Current Module:{" "}
                    <span className="font-semibold text-foreground">
                    {currentModuleTitle}
                  </span>
                  </p>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="w-full bg-surface-muted h-2.5 rounded-full overflow-hidden border border-border">
                    <div
                        className="bg-primary h-full transition-all duration-300"
                        style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{progressPercent}% completed</span>
                    <span>{totalModules - completedModules} modules remaining</span>
                  </div>
                </div>

                <Stack direction="row" justify="end" spacing={3}>
                  <Link href={`/certifications/${activeCert.slug}`}>
                    <Button variant="secondary" size="sm">
                      View Syllabus
                    </Button>
                  </Link>
                  {activeModuleSlug && activeLessonSlug ? (
                      <Link
                          href={`/certifications/${activeCert.slug}/${activeModuleSlug}/${activeLessonSlug}`}>
                        <Button variant="primary" size="sm">
                          Resume Python Track →
                        </Button>
                      </Link>
                  ) : (
                      <Link href={`/certifications/${activeCert.slug}`}>
                        <Button variant="primary" size="sm">
                          Start Track →
                        </Button>
                      </Link>
                  )}
                </Stack>
              </Stack>
            </Card>
          </div>

          {/* Sidebar / Track Switcher */}
          <div className="space-y-6">
            <Card variant="bordered" padding="md">
              <CardHeader>
                <CardTitle className="text-base">Available Certifications</CardTitle>
              </CardHeader>
              <CardContent>
                <Stack spacing={3}>
                  {ALL_CERTIFICATIONS.map((cert) => (
                      <button
                          key={cert.id}
                          onClick={() => {
                            setActiveCert(cert);
                            localStorage.setItem("active_cert_slug", cert.slug);
                          }}
                          className={`text-left w-full p-2 rounded text-xs transition-colors flex justify-between items-center ${
                              activeCert.slug === cert.slug
                                  ? "bg-primary/10 text-primary font-bold border border-primary/20"
                                  : "hover:bg-surface-muted text-muted-foreground"
                          }`}>
                        <span>{cert.title}</span>
                        <span>{activeCert.slug === cert.slug ? "Active" : "Select"}</span>
                      </button>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageContainer>
    </AppShell>
  );
}