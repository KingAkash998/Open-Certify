'use client';

import React from 'react';
import { PageContainer } from '@/components/layout/PageContainer';
import { Stack } from '@/components/layout/Stack';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function DocsPage() {
  return (
    <PageContainer>
      <Stack spacing="lg">
        <div className="border-b border-border pb-4 space-y-1">
          <h1 className="text-xl font-bold text-foreground">Platform Documentation</h1>
          <p className="text-xs text-muted-foreground">
            Architecture overview, client runtime execution, and study conventions.
          </p>
        </div>

        <Stack spacing="md">
          <Card>
            <Stack spacing="sm">
              <Badge variant="outline">Client Runtime</Badge>
              <h2 className="text-sm font-bold text-foreground">In-Browser Code Execution</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                OpenCertify runs interactive coding challenges directly inside your browser using Pyodide (WebAssembly). Python packages and math libraries are loaded client-side for immediate feedback with zero server latency.
              </p>
            </Stack>
          </Card>

          <Card>
            <Stack spacing="sm">
              <Badge variant="outline">UI Philosophy</Badge>
              <h2 className="text-sm font-bold text-foreground">Calm & Structured UI</h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Our interface is optimized for focused technical learning. We rely on clear structural components, consistent theme states (Light, Dark, Midnight), explicit formulas, and step-by-step worked examples rather than bloated visual distractions.
              </p>
            </Stack>
          </Card>
        </Stack>
      </Stack>
    </PageContainer>
  );
}