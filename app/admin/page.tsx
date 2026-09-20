'use client';

import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Stack } from '@/components/layout/Stack';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Plus, Edit3, Database, FileText } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <PageContainer>
      <Stack spacing="lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-bold text-foreground">Curriculum CMS</h1>
            <p className="text-xs text-muted-foreground">Manage certifications, modules, and code exercise repositories.</p>
          </div>
          <Badge variant="outline">Admin Access</Badge>
        </div>

        {/* Quick Management Tools */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <Stack spacing="sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase font-semibold text-primary">Curriculum Management</span>
                <Database className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-xs text-muted-foreground">Add new lesson modules, define theory sections, formulas, and worked examples.</p>
              <div className="pt-2 flex gap-2">
                <Button size="sm" className="text-xs flex items-center gap-1">
                  <Plus className="h-3 w-3" /> New Module
                </Button>
                <Button size="sm" variant="ghost" className="text-xs flex items-center gap-1">
                  <Edit3 className="h-3 w-3" /> Edit Lessons
                </Button>
              </div>
            </Stack>
          </Card>

          <Card>
            <Stack spacing="sm">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase font-semibold text-emerald-400">Exercise Bank</span>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="text-xs text-muted-foreground">Configure Python starter code, assert test suites, and multiple-choice questions.</p>
              <div className="pt-2 flex gap-2">
                <Button size="sm" className="text-xs flex items-center gap-1">
                  <Plus className="h-3 w-3" /> Create Challenge
                </Button>
              </div>
            </Stack>
          </Card>
        </div>

        {/* Active Certifications Overview Table */}
        <Card>
          <Stack spacing="md">
            <h3 className="text-xs font-mono uppercase font-bold text-foreground">Active Certification Tracks</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border font-mono text-[10px] text-muted-foreground uppercase">
                    <th className="py-2 px-3">Track Name</th>
                    <th className="py-2 px-3">Modules</th>
                    <th className="py-2 px-3">Status</th>
                    <th className="py-2 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  <tr>
                    <td className="py-3 px-3 font-semibold">AI Engineering Professional</td>
                    <td className="py-3 px-3 font-mono">6 Modules</td>
                    <td className="py-3 px-3"><Badge variant="default">Published</Badge></td>
                    <td className="py-3 px-3 text-right">
                      <Button size="sm" variant="ghost" className="text-[11px]">Edit</Button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-semibold">LLM Fine-Tuning & Quantization</td>
                    <td className="py-3 px-3 font-mono">4 Modules</td>
                    <td className="py-3 px-3"><Badge variant="outline">Draft</Badge></td>
                    <td className="py-3 px-3 text-right">
                      <Button size="sm" variant="ghost" className="text-[11px]">Edit</Button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Stack>
        </Card>
      </Stack>
    </PageContainer>
  );
}