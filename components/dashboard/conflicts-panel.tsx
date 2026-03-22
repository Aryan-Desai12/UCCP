'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { mockConflicts, mockProjects, getSeverityColor, getSeverityBgColor, type Conflict } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  AlertTriangle,
  ChevronRight,
  Clock,
  MapPin,
  Calendar,
  CheckCircle2,
  X,
  ExternalLink,
} from 'lucide-react'

interface ConflictsPanelProps {
  isOpen: boolean
  onClose: () => void
}

export function ConflictsPanel({ isOpen, onClose }: ConflictsPanelProps) {
  const [expandedConflict, setExpandedConflict] = useState<string | null>(null)
  
  const activeConflicts = mockConflicts.filter(c => !c.resolved)
  const resolvedConflicts = mockConflicts.filter(c => c.resolved)

  const getProjectById = (id: string) => mockProjects.find(p => p.id === id)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getConflictTypeIcon = (type: Conflict['type']) => {
    switch (type) {
      case 'spatial':
        return <MapPin className="h-3 w-3" />
      case 'temporal':
        return <Calendar className="h-3 w-3" />
      case 'both':
        return <AlertTriangle className="h-3 w-3" />
    }
  }

  const getConflictTypeLabel = (type: Conflict['type']) => {
    switch (type) {
      case 'spatial':
        return 'Spatial Overlap'
      case 'temporal':
        return 'Timeline Conflict'
      case 'both':
        return 'Spatial & Temporal'
    }
  }

  return (
    <div
      className={cn(
        'fixed top-0 right-0 h-full w-96 glass-strong border-l border-border z-50',
        'transform transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : 'translate-x-full'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="relative">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            {activeConflicts.length > 0 && (
              <span className="absolute -top-1 -right-1 h-2 w-2 bg-destructive rounded-full animate-pulse" />
            )}
          </div>
          <div>
            <h2 className="font-semibold text-foreground">Real-Time Conflicts</h2>
            <p className="text-xs text-muted-foreground">
              {activeConflicts.length} active, {resolvedConflicts.length} resolved
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="h-[calc(100vh-80px)]">
        <div className="p-4 space-y-4">
          {/* Active Conflicts */}
          {activeConflicts.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="h-2 w-2 bg-destructive rounded-full animate-pulse" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Active Conflicts
                </span>
              </div>
              <div className="space-y-2">
                {activeConflicts.map((conflict) => {
                  const project1 = getProjectById(conflict.projectIds[0])
                  const project2 = getProjectById(conflict.projectIds[1])
                  const isExpanded = expandedConflict === conflict.id

                  return (
                    <div
                      key={conflict.id}
                      className={cn(
                        'rounded-lg border transition-all duration-200',
                        getSeverityBgColor(conflict.severity),
                        'border-border/50 hover:border-border'
                      )}
                    >
                      <button
                        onClick={() => setExpandedConflict(isExpanded ? null : conflict.id)}
                        className="w-full p-3 text-left"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-2">
                            <div className={cn('mt-0.5', getSeverityColor(conflict.severity))}>
                              {getConflictTypeIcon(conflict.type)}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-foreground">
                                  {getConflictTypeLabel(conflict.type)}
                                </span>
                                <Badge 
                                  variant="outline" 
                                  className={cn(
                                    'text-[10px] h-4',
                                    getSeverityColor(conflict.severity),
                                    'border-current'
                                  )}
                                >
                                  {conflict.severity.toUpperCase()}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {formatDate(conflict.detectedAt)}
                              </div>
                            </div>
                          </div>
                          <ChevronRight 
                            className={cn(
                              'h-4 w-4 text-muted-foreground transition-transform duration-200',
                              isExpanded && 'rotate-90'
                            )} 
                          />
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-3 pb-3 space-y-3 border-t border-border/50 pt-3">
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            {conflict.description}
                          </p>
                          
                          <div className="space-y-2">
                            <span className="text-xs font-medium text-foreground">Affected Projects:</span>
                            {[project1, project2].filter(Boolean).map((project) => (
                              <div
                                key={project!.id}
                                className="flex items-center justify-between p-2 rounded bg-background/50"
                              >
                                <div>
                                  <div className="text-xs font-medium text-foreground">{project!.title}</div>
                                  <div className="text-[10px] text-muted-foreground">{project!.department}</div>
                                </div>
                                <Button variant="ghost" size="icon" className="h-6 w-6">
                                  <ExternalLink className="h-3 w-3" />
                                </Button>
                              </div>
                            ))}
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Button size="sm" className="flex-1 h-8 text-xs">
                              Resolve Conflict
                            </Button>
                            <Button variant="outline" size="sm" className="h-8 text-xs">
                              Escalate
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Resolved Conflicts */}
          {resolvedConflicts.length > 0 && (
            <div className="pt-4 border-t border-border">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="h-3 w-3 text-neon-emerald" />
                <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Recently Resolved
                </span>
              </div>
              <div className="space-y-2">
                {resolvedConflicts.map((conflict) => (
                  <div
                    key={conflict.id}
                    className="p-3 rounded-lg bg-muted/30 border border-border/30"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-3 w-3 text-neon-emerald" />
                        <span className="text-sm text-muted-foreground">
                          {getConflictTypeLabel(conflict.type)}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(conflict.detectedAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {activeConflicts.length === 0 && resolvedConflicts.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle2 className="h-12 w-12 text-neon-emerald mb-4" />
              <h3 className="text-sm font-medium text-foreground mb-1">No Conflicts Detected</h3>
              <p className="text-xs text-muted-foreground">
                All projects are currently operating without conflicts.
              </p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
