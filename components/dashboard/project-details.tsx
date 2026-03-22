'use client'

import { cn } from '@/lib/utils'
import { type Project, getProjectTypeColor, getStatusColor } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  X,
  Calendar,
  DollarSign,
  MapPin,
  Building2,
  Clock,
  TrendingUp,
  FileText,
  Edit,
} from 'lucide-react'

interface ProjectDetailsProps {
  project: Project
  onClose: () => void
}

export function ProjectDetails({ project, onClose }: ProjectDetailsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const getDaysRemaining = () => {
    const end = new Date(project.endDate)
    const now = new Date()
    const diff = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff > 0 ? diff : 0
  }

  return (
    <div className="absolute bottom-4 left-4 right-4 max-w-lg glass-strong rounded-xl border border-border overflow-hidden z-30">
      {/* Header */}
      <div className="flex items-start justify-between p-4 border-b border-border">
        <div className="flex items-start gap-3">
          <div className={cn(
            'h-10 w-10 rounded-lg flex items-center justify-center',
            getProjectTypeColor(project.type)
          )}>
            <Building2 className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-lg leading-tight">{project.title}</h3>
            <p className="text-sm text-muted-foreground">{project.department}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge 
            variant="outline" 
            className={cn(
              'text-xs capitalize',
              getStatusColor(project.status),
              'border-current'
            )}
          >
            {project.status}
          </Badge>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Progress */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Project Progress</span>
            <span className="text-sm font-mono text-foreground">{project.progress}%</span>
          </div>
          <Progress value={project.progress} className="h-2" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-lg bg-secondary/50">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <DollarSign className="h-3.5 w-3.5" />
              <span className="text-xs">Budget</span>
            </div>
            <span className="text-sm font-semibold text-foreground">
              {formatCurrency(project.budget)}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-secondary/50">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <Clock className="h-3.5 w-3.5" />
              <span className="text-xs">Days Left</span>
            </div>
            <span className="text-sm font-semibold text-foreground">
              {getDaysRemaining()}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-secondary/50">
            <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
              <TrendingUp className="h-3.5 w-3.5" />
              <span className="text-xs">Type</span>
            </div>
            <span className="text-sm font-semibold text-foreground capitalize">
              {project.type}
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <div className="text-xs text-muted-foreground">Start Date</div>
              <div className="text-sm font-medium text-foreground">{formatDate(project.startDate)}</div>
            </div>
          </div>
          <div className="flex-1 h-px bg-border" />
          <div className="flex items-center gap-2">
            <div className="text-right">
              <div className="text-xs text-muted-foreground">End Date</div>
              <div className="text-sm font-medium text-foreground">{formatDate(project.endDate)}</div>
            </div>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Description */}
        <div>
          <div className="flex items-center gap-1.5 text-muted-foreground mb-2">
            <FileText className="h-3.5 w-3.5" />
            <span className="text-xs">Description</span>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>
            Zone: {Math.floor(project.coordinates.x / 25) + 1}-{Math.floor(project.coordinates.y / 25) + 1} | 
            Area: {project.area.width * project.area.height} sq units
          </span>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button className="flex-1" size="sm">
            View Full Details
          </Button>
          <Button variant="outline" size="sm">
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>
        </div>
      </div>
    </div>
  )
}
