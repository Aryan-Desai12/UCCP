'use client'

import { useState, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { MousePointer2, Square, Trash2, Check } from 'lucide-react'

interface AreaSelectorProps {
  onAreaSelect: (area: { x: number; y: number; width: number; height: number } | null) => void
  selectedArea: { x: number; y: number; width: number; height: number } | null
}

export function AreaSelector({ onAreaSelect, selectedArea }: AreaSelectorProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawStart, setDrawStart] = useState<{ x: number; y: number } | null>(null)
  const [currentDraw, setCurrentDraw] = useState<{ x: number; y: number; width: number; height: number } | null>(null)
  const [mode, setMode] = useState<'select' | 'draw'>('draw')

  const getRelativeCoords = (e: React.MouseEvent) => {
    if (!containerRef.current) return { x: 0, y: 0 }
    const rect = containerRef.current.getBoundingClientRect()
    return {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    }
  }

  const handleMouseDown = (e: React.MouseEvent) => {
    if (mode !== 'draw') return
    const coords = getRelativeCoords(e)
    setIsDrawing(true)
    setDrawStart(coords)
    setCurrentDraw(null)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing || !drawStart || mode !== 'draw') return
    const coords = getRelativeCoords(e)
    
    const x = Math.min(drawStart.x, coords.x)
    const y = Math.min(drawStart.y, coords.y)
    const width = Math.abs(coords.x - drawStart.x)
    const height = Math.abs(coords.y - drawStart.y)
    
    setCurrentDraw({ x, y, width, height })
  }

  const handleMouseUp = () => {
    if (isDrawing && currentDraw && currentDraw.width > 2 && currentDraw.height > 2) {
      onAreaSelect(currentDraw)
    }
    setIsDrawing(false)
    setDrawStart(null)
  }

  const clearSelection = () => {
    onAreaSelect(null)
    setCurrentDraw(null)
  }

  const displayArea = selectedArea || currentDraw

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">Project Area</span>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant={mode === 'draw' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('draw')}
            className="h-7 px-2 text-xs"
          >
            <Square className="h-3 w-3 mr-1" />
            Draw
          </Button>
          <Button
            type="button"
            variant={mode === 'select' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMode('select')}
            className="h-7 px-2 text-xs"
          >
            <MousePointer2 className="h-3 w-3 mr-1" />
            Pan
          </Button>
          {displayArea && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearSelection}
              className="h-7 px-2 text-xs text-destructive hover:text-destructive"
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          )}
        </div>
      </div>

      <div
        ref={containerRef}
        className={cn(
          'relative w-full h-64 rounded-lg border-2 border-dashed border-border',
          'bg-background grid-pattern-dense overflow-hidden',
          mode === 'draw' && 'cursor-crosshair',
          mode === 'select' && 'cursor-grab active:cursor-grabbing'
        )}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-50">
          {/* Vertical lines */}
          {[20, 40, 60, 80].map((pos) => (
            <div
              key={`v-${pos}`}
              className="absolute top-0 bottom-0 w-px bg-border/50"
              style={{ left: `${pos}%` }}
            />
          ))}
          {/* Horizontal lines */}
          {[20, 40, 60, 80].map((pos) => (
            <div
              key={`h-${pos}`}
              className="absolute left-0 right-0 h-px bg-border/50"
              style={{ top: `${pos}%` }}
            />
          ))}
        </div>

        {/* District labels */}
        <div className="absolute top-2 left-2 text-[10px] text-muted-foreground/50 font-mono">ZONE A</div>
        <div className="absolute top-2 right-2 text-[10px] text-muted-foreground/50 font-mono">ZONE B</div>
        <div className="absolute bottom-2 left-2 text-[10px] text-muted-foreground/50 font-mono">ZONE C</div>
        <div className="absolute bottom-2 right-2 text-[10px] text-muted-foreground/50 font-mono">ZONE D</div>

        {/* Existing projects visualization */}
        <div className="absolute bg-project-roads/20 border border-project-roads/50 rounded"
          style={{ left: '10%', top: '20%', width: '15%', height: '10%' }}
        />
        <div className="absolute bg-project-water/20 border border-project-water/50 rounded"
          style={{ left: '50%', top: '35%', width: '12%', height: '18%' }}
        />
        <div className="absolute bg-project-telecom/20 border border-project-telecom/50 rounded"
          style={{ left: '25%', top: '60%', width: '18%', height: '12%' }}
        />

        {/* Selected/Drawing area */}
        {displayArea && (
          <div
            className={cn(
              'absolute rounded border-2 transition-colors',
              selectedArea
                ? 'bg-primary/30 border-primary shadow-[0_0_20px_rgba(var(--primary),0.3)]'
                : 'bg-primary/20 border-primary/70 border-dashed'
            )}
            style={{
              left: `${displayArea.x}%`,
              top: `${displayArea.y}%`,
              width: `${displayArea.width}%`,
              height: `${displayArea.height}%`,
            }}
          >
            {selectedArea && (
              <div className="absolute -top-2 -right-2 h-5 w-5 bg-primary rounded-full flex items-center justify-center">
                <Check className="h-3 w-3 text-primary-foreground" />
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        {!displayArea && mode === 'draw' && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass rounded-lg px-4 py-2 text-sm text-muted-foreground">
              Click and drag to select project area
            </div>
          </div>
        )}
      </div>

      {/* Area info */}
      {displayArea && (
        <div className="flex items-center gap-4 text-xs text-muted-foreground font-mono">
          <span>Position: ({displayArea.x.toFixed(1)}%, {displayArea.y.toFixed(1)}%)</span>
          <span>Size: {displayArea.width.toFixed(1)}% x {displayArea.height.toFixed(1)}%</span>
        </div>
      )}
    </div>
  )
}
