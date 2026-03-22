'use client'

import { useState } from 'react'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { DashboardHeader } from '@/components/dashboard/header'
import { CityMap } from '@/components/dashboard/city-map'
import { ConflictsPanel } from '@/components/dashboard/conflicts-panel'
import { ProjectDetails } from '@/components/dashboard/project-details'
import { mockConflicts, type Project } from '@/lib/mock-data'

export default function DashboardPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [conflictsPanelOpen, setConflictsPanelOpen] = useState(false)

  const activeConflicts = mockConflicts.filter(c => !c.resolved)

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <DashboardHeader
          onOpenConflicts={() => setConflictsPanelOpen(true)}
          conflictCount={activeConflicts.length}
        />

        {/* Map Area */}
        <main className="flex-1 relative overflow-hidden p-4">
          <CityMap
            selectedProject={selectedProject}
            onProjectSelect={setSelectedProject}
          />

          {/* Project Details Panel */}
          {selectedProject && (
            <ProjectDetails
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </main>
      </div>

      {/* Conflicts Panel */}
      <ConflictsPanel
        isOpen={conflictsPanelOpen}
        onClose={() => setConflictsPanelOpen(false)}
      />

      {/* Overlay when conflicts panel is open */}
      {conflictsPanelOpen && (
        <div
          className="fixed inset-0 bg-background/50 backdrop-blur-sm z-40"
          onClick={() => setConflictsPanelOpen(false)}
        />
      )}
    </div>
  )
}
