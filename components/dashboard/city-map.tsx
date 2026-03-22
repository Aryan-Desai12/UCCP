'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { mockProjects, type Project, type ProjectType } from '@/lib/mock-data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { ZoomIn, ZoomOut, Maximize2, Layers, Target } from 'lucide-react'

interface CityMapProps {
  onProjectSelect: (project: Project | null) => void
  selectedProject: Project | null
}

const projectTypeColors: Record<ProjectType, { bg: string; border: string; glow: string }> = {
  roads: {
    bg: 'bg-project-roads/30',
    border: 'border-project-roads',
    glow: 'shadow-[0_0_15px_rgba(234,179,8,0.3)]',
  },
  water: {
    bg: 'bg-project-water/30',
    border: 'border-project-water',
    glow: 'shadow-[0_0_15px_rgba(59,130,246,0.3)]',
  },
  telecom: {
    bg: 'bg-project-telecom/30',
    border: 'border-project-telecom',
    glow: 'shadow-[0_0_15px_rgba(34,197,94,0.3)]',
  },
  power: {
    bg: 'bg-project-power/30',
    border: 'border-project-power',
    glow: 'shadow-[0_0_15px_rgba(251,191,36,0.3)]',
  },
}

export function CityMap({ onProjectSelect, selectedProject }: CityMapProps) {
  const [zoom, setZoom] = useState(1)
  const [activeFilters, setActiveFilters] = useState<ProjectType[]>(['roads', 'water', 'telecom', 'power'])

  const filteredProjects = mockProjects.filter(p => activeFilters.includes(p.type))

  const toggleFilter = (type: ProjectType) => {
    setActiveFilters(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
  }

  return (
    <div className="relative w-full h-full overflow-hidden rounded-xl bg-background">
      {/* Map Grid Background */}
      <div 
        className="absolute inset-0 grid-pattern opacity-60"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
      />

      {/* Decorative city elements */}
      <div 
        className="absolute inset-0 transition-transform duration-300"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
      >
        {/* Main roads - decorative lines */}
        <div className="absolute left-[10%] top-0 bottom-0 w-px bg-muted-foreground/20" />
        <div className="absolute left-[30%] top-0 bottom-0 w-px bg-muted-foreground/20" />
        <div className="absolute left-[50%] top-0 bottom-0 w-px bg-muted-foreground/20" />
        <div className="absolute left-[70%] top-0 bottom-0 w-px bg-muted-foreground/20" />
        <div className="absolute left-[90%] top-0 bottom-0 w-px bg-muted-foreground/20" />
        
        <div className="absolute top-[10%] left-0 right-0 h-px bg-muted-foreground/20" />
        <div className="absolute top-[30%] left-0 right-0 h-px bg-muted-foreground/20" />
        <div className="absolute top-[50%] left-0 right-0 h-px bg-muted-foreground/20" />
        <div className="absolute top-[70%] left-0 right-0 h-px bg-muted-foreground/20" />
        <div className="absolute top-[90%] left-0 right-0 h-px bg-muted-foreground/20" />

        {/* River decoration */}
        <div className="absolute left-[40%] top-[20%] bottom-[30%] w-3 bg-project-water/20 rounded-full blur-sm" />

        {/* District labels */}
        <div className="absolute left-[15%] top-[15%] text-xs text-muted-foreground/40 font-mono uppercase tracking-widest">
          North District
        </div>
        <div className="absolute left-[60%] top-[15%] text-xs text-muted-foreground/40 font-mono uppercase tracking-widest">
          Industrial Zone
        </div>
        <div className="absolute left-[15%] top-[75%] text-xs text-muted-foreground/40 font-mono uppercase tracking-widest">
          Residential
        </div>
        <div className="absolute left-[60%] top-[75%] text-xs text-muted-foreground/40 font-mono uppercase tracking-widest">
          Downtown
        </div>
      </div>

      {/* Project Zones */}
      <TooltipProvider>
        <div 
          className="absolute inset-0 transition-transform duration-300"
          style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
        >
          {filteredProjects.map((project) => {
            const colors = projectTypeColors[project.type]
            const isSelected = selectedProject?.id === project.id
            const isConflict = project.status === 'conflict'
            
            return (
              <Tooltip key={project.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => onProjectSelect(isSelected ? null : project)}
                    className={cn(
                      'absolute rounded-lg border-2 transition-all duration-300 cursor-pointer',
                      colors.bg,
                      colors.border,
                      isSelected && colors.glow,
                      isSelected && 'ring-2 ring-primary/50 z-20',
                      isConflict && 'animate-pulse border-destructive',
                      'hover:brightness-125 hover:z-10'
                    )}
                    style={{
                      left: `${project.coordinates.x}%`,
                      top: `${project.coordinates.y}%`,
                      width: `${project.area.width}%`,
                      height: `${project.area.height}%`,
                    }}
                  >
                    {/* Project indicator dot */}
                    <div className={cn(
                      'absolute top-1 left-1 h-2 w-2 rounded-full',
                      project.status === 'active' && 'bg-neon-cyan animate-pulse-glow',
                      project.status === 'planned' && 'bg-neon-amber',
                      project.status === 'completed' && 'bg-neon-emerald',
                      project.status === 'conflict' && 'bg-destructive animate-pulse'
                    )} />
                    
                    {/* Conflict warning */}
                    {isConflict && (
                      <div className="absolute -top-2 -right-2 h-4 w-4 bg-destructive rounded-full flex items-center justify-center text-destructive-foreground z-10">
                        <span className="text-[10px] font-bold">!</span>
                      </div>
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent 
                  side="top" 
                  className="glass-strong p-3 max-w-xs"
                >
                  <div className="space-y-1">
                    <div className="font-semibold text-sm">{project.title}</div>
                    <div className="text-xs text-muted-foreground">{project.department}</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge 
                        variant="outline" 
                        className={cn(
                          'text-[10px]',
                          project.status === 'active' && 'border-neon-cyan text-neon-cyan',
                          project.status === 'planned' && 'border-neon-amber text-neon-amber',
                          project.status === 'completed' && 'border-neon-emerald text-neon-emerald',
                          project.status === 'conflict' && 'border-destructive text-destructive'
                        )}
                      >
                        {project.status.toUpperCase()}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {project.progress}% complete
                      </span>
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            )
          })}
        </div>
      </TooltipProvider>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <div className="glass rounded-lg p-1 flex flex-col gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-primary/20 hover:text-primary"
            onClick={() => setZoom(prev => Math.min(prev + 0.2, 2))}
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-primary/20 hover:text-primary"
            onClick={() => setZoom(prev => Math.max(prev - 0.2, 0.6))}
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <div className="w-full h-px bg-border" />
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-primary/20 hover:text-primary"
            onClick={() => setZoom(1)}
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Layer Filter */}
      <div className="absolute top-4 left-4 glass rounded-lg p-3">
        <div className="flex items-center gap-2 mb-2">
          <Layers className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-medium text-foreground">Layers</span>
        </div>
        <div className="space-y-1.5">
          {[
            { type: 'roads' as ProjectType, label: 'Roads', color: 'bg-project-roads' },
            { type: 'water' as ProjectType, label: 'Water', color: 'bg-project-water' },
            { type: 'telecom' as ProjectType, label: 'Telecom', color: 'bg-project-telecom' },
            { type: 'power' as ProjectType, label: 'Power', color: 'bg-project-power' },
          ].map(({ type, label, color }) => (
            <button
              key={type}
              onClick={() => toggleFilter(type)}
              className={cn(
                'flex items-center gap-2 w-full px-2 py-1 rounded text-xs transition-all',
                activeFilters.includes(type) 
                  ? 'bg-secondary text-foreground' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div className={cn('h-2 w-2 rounded-full', color, !activeFilters.includes(type) && 'opacity-30')} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scale indicator */}
      <div className="absolute bottom-4 left-4 glass rounded-lg px-3 py-2 flex items-center gap-2">
        <Target className="h-3 w-3 text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground font-mono">
          Scale: {(zoom * 100).toFixed(0)}%
        </span>
      </div>

      {/* Coordinates display */}
      <div className="absolute bottom-4 right-4 glass rounded-lg px-3 py-2">
        <span className="text-[10px] text-muted-foreground font-mono">
          City Center: 40.7128°N, 74.0060°W
        </span>
      </div>
    </div>
  )
}
