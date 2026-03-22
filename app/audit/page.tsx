'use client'

import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { AuditTable } from '@/components/audit/audit-table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, ClipboardList, Shield, Lock, FileCheck } from 'lucide-react'
import Link from 'next/link'

export default function AuditTrailPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-neon-purple/20 flex items-center justify-center">
                <ClipboardList className="h-5 w-5 text-neon-purple" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Audit Trail</h1>
                <p className="text-xs text-muted-foreground">Tamper-proof cryptographic hash chain logs</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-neon-emerald" />
                <span>Immutable Records</span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div className="flex items-center gap-1.5">
                <FileCheck className="h-3.5 w-3.5 text-neon-cyan" />
                <span>Compliance Ready</span>
              </div>
            </div>
            <Badge variant="outline" className="border-neon-emerald text-neon-emerald gap-1.5">
              <Shield className="h-3 w-3" />
              Chain Verified
            </Badge>
          </div>
        </header>

        {/* Stats Bar */}
        <div className="border-b border-border bg-card/30 px-6 py-3">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-neon-emerald rounded-full" />
              <span className="text-xs text-muted-foreground">Total Entries:</span>
              <span className="text-sm font-mono font-medium text-foreground">1,247</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-neon-cyan rounded-full" />
              <span className="text-xs text-muted-foreground">Today:</span>
              <span className="text-sm font-mono font-medium text-foreground">23</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-neon-amber rounded-full" />
              <span className="text-xs text-muted-foreground">Warnings:</span>
              <span className="text-sm font-mono font-medium text-foreground">3</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-destructive rounded-full" />
              <span className="text-xs text-muted-foreground">Conflicts:</span>
              <span className="text-sm font-mono font-medium text-foreground">2</span>
            </div>
          </div>
        </div>

        {/* Table Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <AuditTable />
        </main>
      </div>
    </div>
  )
}
