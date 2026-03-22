'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import {
  Map,
  FileText,
  ClipboardList,
  AlertTriangle,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Building2,
  Zap,
} from 'lucide-react'

interface NavItem {
  title: string
  href: string
  icon: React.ReactNode
  badge?: number
}

const navItems: NavItem[] = [
  {
    title: 'Map Overview',
    href: '/',
    icon: <Map className="h-5 w-5" />,
  },
  {
    title: 'Submit Project',
    href: '/submit',
    icon: <FileText className="h-5 w-5" />,
  },
  {
    title: 'Audit Trail',
    href: '/audit',
    icon: <ClipboardList className="h-5 w-5" />,
  },
]

export function DashboardSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          'flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out',
          collapsed ? 'w-16' : 'w-64'
        )}
      >
        {/* Header */}
        <div className={cn(
          'flex items-center h-16 px-4 border-b border-sidebar-border',
          collapsed ? 'justify-center' : 'justify-between'
        )}>
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="relative">
                <Building2 className="h-7 w-7 text-primary" />
                <Zap className="h-3 w-3 text-neon-emerald absolute -bottom-0.5 -right-0.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground tracking-tight">UCCP</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Platform</span>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="relative">
              <Building2 className="h-6 w-6 text-primary" />
              <Zap className="h-2.5 w-2.5 text-neon-emerald absolute -bottom-0.5 -right-0.5" />
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const linkContent = (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200',
                  'hover:bg-sidebar-accent group relative',
                  isActive && 'bg-sidebar-accent text-sidebar-primary',
                  !isActive && 'text-sidebar-foreground/70 hover:text-sidebar-foreground'
                )}
              >
                <div className={cn(
                  'transition-colors duration-200',
                  isActive && 'text-sidebar-primary'
                )}>
                  {item.icon}
                </div>
                {!collapsed && (
                  <span className="text-sm font-medium">{item.title}</span>
                )}
                {!collapsed && item.badge && (
                  <Badge 
                    variant="destructive" 
                    className="ml-auto h-5 min-w-5 flex items-center justify-center text-xs px-1.5"
                  >
                    {item.badge}
                  </Badge>
                )}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-sidebar-primary rounded-r" />
                )}
              </Link>
            )

            if (collapsed) {
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>
                    {linkContent}
                  </TooltipTrigger>
                  <TooltipContent side="right" className="flex items-center gap-2">
                    {item.title}
                    {item.badge && (
                      <Badge variant="destructive" className="h-5 min-w-5 flex items-center justify-center text-xs px-1.5">
                        {item.badge}
                      </Badge>
                    )}
                  </TooltipContent>
                </Tooltip>
              )
            }

            return linkContent
          })}
        </nav>

        {/* Stats Panel */}
        {!collapsed && (
          <div className="p-3 mx-3 mb-3 rounded-lg bg-sidebar-accent/50 border border-sidebar-border">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="h-4 w-4 text-neon-cyan" />
              <span className="text-xs font-medium text-foreground">System Status</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Active Projects</span>
                <span className="text-neon-cyan font-mono">5</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Pending Reviews</span>
                <span className="text-neon-amber font-mono">2</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Active Conflicts</span>
                <span className="text-destructive font-mono flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3" />
                  2
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className={cn(
          'flex items-center border-t border-sidebar-border p-3',
          collapsed ? 'justify-center' : 'justify-between'
        )}>
          {!collapsed && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                  <Settings className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="top">Settings</TooltipContent>
            </Tooltip>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                onClick={() => setCollapsed(!collapsed)}
              >
                {collapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={collapsed ? 'right' : 'top'}>
              {collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            </TooltipContent>
          </Tooltip>
        </div>
      </aside>
    </TooltipProvider>
  )
}
