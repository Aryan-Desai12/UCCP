'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { departments, generateHash, type ProjectType } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Progress } from '@/components/ui/progress'
import { AreaSelector } from './area-selector'
import {
  Calendar,
  FileText,
  Building2,
  DollarSign,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Loader2,
  Shield,
  Zap,
  MapPin,
} from 'lucide-react'

type SubmissionState = 'idle' | 'checking' | 'success' | 'conflict' | 'error'

interface ConflictResult {
  hasConflict: boolean
  type?: 'spatial' | 'temporal' | 'both'
  severity?: 'low' | 'medium' | 'high' | 'critical'
  details?: string
  conflictingProject?: string
}

export function ProjectForm() {
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    description: '',
    startDate: '',
    endDate: '',
    budget: '',
    projectType: '' as ProjectType | '',
  })
  const [selectedArea, setSelectedArea] = useState<{ x: number; y: number; width: number; height: number } | null>(null)
  const [submissionState, setSubmissionState] = useState<SubmissionState>('idle')
  const [checkProgress, setCheckProgress] = useState(0)
  const [conflictResult, setConflictResult] = useState<ConflictResult | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const simulateConflictCheck = async () => {
    setSubmissionState('checking')
    setCheckProgress(0)
    
    // Simulate conflict checking steps
    const steps = [
      { progress: 20, delay: 400 },
      { progress: 45, delay: 500 },
      { progress: 70, delay: 600 },
      { progress: 90, delay: 400 },
      { progress: 100, delay: 300 },
    ]

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, step.delay))
      setCheckProgress(step.progress)
    }

    // Randomly determine conflict (for demo purposes)
    const hasConflict = Math.random() > 0.6
    
    if (hasConflict) {
      setConflictResult({
        hasConflict: true,
        type: 'both',
        severity: 'high',
        details: 'The proposed project area overlaps with the ongoing Downtown Water Main Upgrade project. Additionally, the timeline conflicts with planned utility maintenance in this zone.',
        conflictingProject: 'Downtown Water Main Upgrade (proj-002)',
      })
      setSubmissionState('conflict')
    } else {
      setConflictResult({ hasConflict: false })
      setSubmissionState('success')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await simulateConflictCheck()
  }

  const resetForm = () => {
    setSubmissionState('idle')
    setCheckProgress(0)
    setConflictResult(null)
  }

  const isFormValid = formData.title && formData.department && formData.startDate && formData.endDate && selectedArea

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Project Information */}
        <div className="glass rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <div className="h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Project Information</h2>
              <p className="text-sm text-muted-foreground">Basic details about your infrastructure project</p>
            </div>
          </div>

          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="title">Project Title</FieldLabel>
              <Input
                id="title"
                placeholder="e.g., Main Street Expansion Phase 2"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="bg-background"
              />
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="department">Department</FieldLabel>
                <Select
                  value={formData.department}
                  onValueChange={(value) => handleInputChange('department', value)}
                >
                  <SelectTrigger id="department" className="bg-background">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id}>
                        <div className="flex items-center gap-2">
                          <div className={cn('h-2 w-2 rounded-full', `bg-${dept.color}`)} />
                          {dept.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field>
                <FieldLabel htmlFor="projectType">Project Type</FieldLabel>
                <Select
                  value={formData.projectType}
                  onValueChange={(value) => handleInputChange('projectType', value)}
                >
                  <SelectTrigger id="projectType" className="bg-background">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="roads">Roads & Highways</SelectItem>
                    <SelectItem value="water">Water & Sewage</SelectItem>
                    <SelectItem value="telecom">Telecommunications</SelectItem>
                    <SelectItem value="power">Power & Energy</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <Textarea
                id="description"
                placeholder="Describe the project scope, objectives, and expected impact..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="bg-background min-h-[100px]"
              />
            </Field>
          </FieldGroup>
        </div>

        {/* Timeline & Budget */}
        <div className="glass rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <div className="h-10 w-10 rounded-lg bg-neon-amber/20 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-neon-amber" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Timeline & Budget</h2>
              <p className="text-sm text-muted-foreground">Schedule and financial allocation</p>
            </div>
          </div>

          <FieldGroup>
            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="startDate">Start Date</FieldLabel>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  className="bg-background"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="endDate">End Date</FieldLabel>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  className="bg-background"
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="budget">Estimated Budget (USD)</FieldLabel>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="budget"
                  type="number"
                  placeholder="0"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="bg-background pl-9"
                />
              </div>
            </Field>
          </FieldGroup>
        </div>

        {/* Area Selection */}
        <div className="glass rounded-xl p-6 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-border">
            <div className="h-10 w-10 rounded-lg bg-neon-emerald/20 flex items-center justify-center">
              <MapPin className="h-5 w-5 text-neon-emerald" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">Project Area</h2>
              <p className="text-sm text-muted-foreground">Draw the affected zone on the city map</p>
            </div>
          </div>

          <AreaSelector
            selectedArea={selectedArea}
            onAreaSelect={setSelectedArea}
          />
        </div>

        {/* Submission State */}
        {submissionState === 'checking' && (
          <div className="glass rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <Loader2 className="h-5 w-5 text-primary animate-spin" />
              <span className="font-medium text-foreground">Running Spatial & Temporal Conflict Checks...</span>
            </div>
            <Progress value={checkProgress} className="h-2" />
            <div className="grid grid-cols-3 gap-4 text-xs">
              <div className={cn('flex items-center gap-2', checkProgress >= 33 ? 'text-neon-emerald' : 'text-muted-foreground')}>
                <Shield className="h-3.5 w-3.5" />
                {checkProgress >= 33 ? 'Spatial Check Complete' : 'Checking Spatial Overlap...'}
              </div>
              <div className={cn('flex items-center gap-2', checkProgress >= 66 ? 'text-neon-emerald' : 'text-muted-foreground')}>
                <Calendar className="h-3.5 w-3.5" />
                {checkProgress >= 66 ? 'Temporal Check Complete' : 'Analyzing Timeline...'}
              </div>
              <div className={cn('flex items-center gap-2', checkProgress >= 100 ? 'text-neon-emerald' : 'text-muted-foreground')}>
                <Zap className="h-3.5 w-3.5" />
                {checkProgress >= 100 ? 'Validation Complete' : 'Validating Resources...'}
              </div>
            </div>
          </div>
        )}

        {submissionState === 'success' && (
          <Alert className="border-neon-emerald bg-neon-emerald/10">
            <CheckCircle2 className="h-5 w-5 text-neon-emerald" />
            <AlertTitle className="text-neon-emerald">No Conflicts Detected</AlertTitle>
            <AlertDescription className="text-foreground/80">
              Your project has passed all spatial and temporal conflict checks. It has been submitted for final approval.
              <div className="mt-3 p-3 rounded bg-background/50 font-mono text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Transaction Hash:</span>
                  <span className="text-neon-cyan">{generateHash()}</span>
                </div>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {submissionState === 'conflict' && conflictResult && (
          <Alert className="border-destructive bg-destructive/10">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <AlertTitle className="text-destructive">Conflict Detected - Submission Rejected</AlertTitle>
            <AlertDescription className="space-y-3">
              <p className="text-foreground/80">{conflictResult.details}</p>
              <div className="p-3 rounded bg-background/50 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Conflict Type:</span>
                  <span className="text-destructive capitalize">{conflictResult.type}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Severity:</span>
                  <span className="text-neon-rose capitalize">{conflictResult.severity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Conflicting Project:</span>
                  <span className="text-neon-amber">{conflictResult.conflictingProject}</span>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button type="button" variant="outline" size="sm" onClick={resetForm}>
                  Modify & Retry
                </Button>
                <Button type="button" variant="destructive" size="sm">
                  Request Override
                </Button>
              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* Submit Button */}
        {submissionState === 'idle' && (
          <div className="flex items-center justify-between pt-4">
            <p className="text-sm text-muted-foreground">
              All submissions are cryptographically logged for audit compliance.
            </p>
            <Button
              type="submit"
              size="lg"
              disabled={!isFormValid}
              className="min-w-[200px]"
            >
              <Shield className="h-4 w-4 mr-2" />
              Submit for Validation
            </Button>
          </div>
        )}

        {(submissionState === 'success' || submissionState === 'conflict') && (
          <div className="flex justify-end pt-4">
            <Button type="button" variant="outline" onClick={resetForm}>
              Submit Another Project
            </Button>
          </div>
        )}
      </form>
    </div>
  )
}
