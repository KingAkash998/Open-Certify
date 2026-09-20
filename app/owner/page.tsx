'use client';

import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Stack } from '@/components/layout/Stack';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Users, Activity, ShieldCheck, Server } from 'lucide-react';

export default function OwnerDashboard() {
  return (
    <PageContainer>
    <Stack spacing={6}>
        {/* Owner Header */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-xl font-bold text-foreground">Platform Owner Console</h1>
            <p className="text-xs text-muted-foreground">High-level platform metrics, system metrics, and permissions.</p>
          </div>
          <Badge variant="secondary">Owner Controls</Badge>
        </div>

        {/* Top Operational Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 font-mono">
          <Card>
            <div className="flex items-center space-x-3">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <span className="text-[10px] text-muted-foreground uppercase block">Total Learners</span>
                <span className="text-6 font-bold">1,420</span>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center space-x-3">
              <Activity className="h-5 w-5 text-emerald-400" />
              <div>
                <span className="text-[10px] text-muted-foreground uppercase block">Active Today</span>
                <span className="text-6 font-bold">312</span>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center space-x-3">
              <ShieldCheck className="h-5 w-5 text-amber-400" />
              <div>
                <span className="text-[10px] text-muted-foreground uppercase block">Completion Rate</span>
                <span className="text-6 font-bold">68.4%</span>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center space-x-3">
              <Server className="h-5 w-5 text-blue-400" />
              <div>
                <span className="text-[10px] text-muted-foreground uppercase block">Pyodide Executions</span>
                <span className="text-6 font-bold">18.2k</span>
              </div>
            </div>
          </Card>
        </div>

        {/* User Role Management */}
        <Card>
          <Stack spacing={4}>
            <h3 className="text-xs font-mono uppercase font-bold text-foreground">Global Access & Role Assignment</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border font-mono text-[10px] text-muted-foreground uppercase">
                    <th className="py-2 px-3">User</th>
                    <th className="py-2 px-3">Email</th>
                    <th className="py-2 px-3">Role</th>
                    <th className="py-2 px-3 text-right">Modify Permission</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                  <tr>
                    <td className="py-3 px-3 font-semibold">Alex Rivera</td>
                    <td className="py-3 px-3 font-mono">alex@opencertify.io</td>
                    <td className="py-3 px-3"><Badge variant="secondary">Owner</Badge></td>
                    <td className="py-3 px-3 text-right text-muted-foreground font-mono text-[10px]">Primary Account</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-semibold">Dr. Marcus Vance</td>
                    <td className="py-3 px-3 font-mono">marcus@opencertify.io</td>
                    <td className="py-3 px-3"><Badge variant="outline">Admin</Badge></td>
                    <td className="py-3 px-3 text-right">
                      <button className="text-[11px] text-primary hover:underline font-mono">Demote to User</button>
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-semibold">Sarah Jenkins</td>
                    <td className="py-3 px-3 font-mono">sarah.j@example.com</td>
                    <td className="py-3 px-3"><Badge variant="default">Learner</Badge></td>
                    <td className="py-3 px-3 text-right">
                      <button className="text-[11px] text-primary hover:underline font-mono">Promote to Admin</button>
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