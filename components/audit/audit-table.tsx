'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { mockAuditLogs, type AuditLog } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Search,
  Filter,
  Download,
  MoreHorizontal,
  ExternalLink,
  Copy,
  Shield,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Link2,
  ChevronDown,
  RefreshCw,
} from 'lucide-react'

const statusConfig = {
  success: {
    icon: CheckCircle2,
    color: 'text-neon-emerald',
    bg: 'bg-neon-emerald/10',
    label: 'Success',
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-neon-amber',
    bg: 'bg-neon-amber/10',
    label: 'Warning',
  },
  error: {
    icon: XCircle,
    color: 'text-destructive',
    bg: 'bg-destructive/10',
    label: 'Error',
  },
  pending: {
    icon: Clock,
    color: 'text-neon-cyan',
    bg: 'bg-neon-cyan/10',
    label: 'Pending',
  },
}

export function AuditTable() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string | null>(null)

  const filteredLogs = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.hash.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = !statusFilter || log.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 bg-background"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 gap-2">
                <Filter className="h-4 w-4" />
                Status
                {statusFilter && (
                  <Badge variant="secondary" className="h-5 px-1.5 text-[10px]">
                    1
                  </Badge>
                )}
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setStatusFilter(null)}>
                All Statuses
              </DropdownMenuItem>
              {Object.entries(statusConfig).map(([key, config]) => (
                <DropdownMenuItem key={key} onClick={() => setStatusFilter(key)}>
                  <config.icon className={cn('h-4 w-4 mr-2', config.color)} />
                  {config.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 gap-2">
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
          <Button variant="outline" size="sm" className="h-9 gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Hash Chain Integrity Banner */}
      <div className="flex items-center gap-3 p-3 rounded-lg bg-neon-emerald/5 border border-neon-emerald/20">
        <Shield className="h-5 w-5 text-neon-emerald" />
        <div className="flex-1">
          <span className="text-sm font-medium text-foreground">Hash Chain Integrity Verified</span>
          <span className="text-xs text-muted-foreground ml-2">Last verified: {new Date().toLocaleTimeString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <Link2 className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground">{mockAuditLogs.length} blocks</span>
        </div>
      </div>

      {/* Table */}
      <div className="glass rounded-xl border border-border overflow-hidden">
        <TooltipProvider>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent border-border">
                <TableHead className="w-[180px]">Timestamp</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Project</TableHead>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead className="w-[180px]">Hash Signature</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log, index) => {
                const status = statusConfig[log.status]
                const datetime = formatDate(log.timestamp)
                const StatusIcon = status.icon

                return (
                  <TableRow
                    key={log.id}
                    className={cn(
                      'hover:bg-secondary/50 border-border transition-colors',
                      index === 0 && 'bg-primary/5'
                    )}
                  >
                    <TableCell>
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-foreground">{datetime.date}</div>
                        <div className="text-xs text-muted-foreground font-mono">{datetime.time}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-foreground">{log.department}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-foreground">{log.action}</span>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-0.5">
                        <div className="text-sm font-medium text-foreground">{log.projectTitle}</div>
                        <div className="text-xs text-muted-foreground">{log.user}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn('gap-1', status.color, 'border-current', status.bg)}
                      >
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            onClick={() => copyToClipboard(log.hash)}
                            className="flex items-center gap-2 group"
                          >
                            <code className="text-xs font-mono text-neon-cyan bg-neon-cyan/10 px-2 py-1 rounded group-hover:bg-neon-cyan/20 transition-colors">
                              {log.hash}
                            </code>
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <div className="space-y-1">
                            <div className="text-xs">Click to copy full hash</div>
                            <div className="text-[10px] text-muted-foreground font-mono">
                              Prev: {log.previousHash}
                            </div>
                          </div>
                        </TooltipContent>
                      </Tooltip>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <ExternalLink className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => copyToClipboard(log.hash)}>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy Hash
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Shield className="h-4 w-4 mr-2" />
                            Verify Integrity
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </TooltipProvider>

        {filteredLogs.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-sm font-medium text-foreground mb-1">No logs found</h3>
            <p className="text-xs text-muted-foreground">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        )}
      </div>

      {/* Pagination info */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Showing {filteredLogs.length} of {mockAuditLogs.length} entries</span>
        <div className="flex items-center gap-1">
          <span>Cryptographic hash chain using SHA-256</span>
          <Shield className="h-3 w-3 text-neon-emerald" />
        </div>
      </div>
    </div>
  )
}
