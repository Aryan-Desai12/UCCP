'use client'

import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { ProjectForm } from '@/components/submit/project-form'
import { Button } from '@/components/ui/button'
import { ArrowLeft, FileText, Shield } from 'lucide-react'
import Link from 'next/link'

export default function SubmitProjectPage() {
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
              <div className="h-9 w-9 rounded-lg bg-primary/20 flex items-center justify-center">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Submit New Project</h1>
                <p className="text-xs text-muted-foreground">Smart Constraint Validation Engine</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Shield className="h-4 w-4 text-neon-emerald" />
            <span>Secured Submission</span>
          </div>
        </header>

        {/* Form Area */}
        <main className="flex-1 overflow-y-auto p-6">
          <ProjectForm />
        </main>
      </div>
    </div>
  )
}
