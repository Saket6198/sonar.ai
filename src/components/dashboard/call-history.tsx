"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Search,
  Filter,
  MoreHorizontal,
  Play,
  Download,
  Eye,
  Phone,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  Calendar,
  User,
  AlertCircle
} from "lucide-react"

interface CallRecord {
  id: string
  customerName: string
  customerId: string
  phoneNumber: string
  callType: "payment_reminder" | "overdue_payment" | "loan_inquiry" | "account_query" | "document_collection" | "payment_plan"
  outcome: "successful" | "failed" | "no_answer" | "callback_requested" | "payment_promised" | "dispute_raised"
  startTime: string
  endTime: string
  duration: number
  aiAgent: string
  customerSatisfaction: number
  callNotes: string
  nextAction: string
  recordingUrl?: string
  transcript?: string
}
// The component will load call history from the server-side `/api/calls` endpoint.
// The mapping below is defensive: it accepts multiple possible field names from the API
// and converts them to the local `CallRecord` shape.

export function CallHistory() {
  const [callHistory, setCallHistory] = useState<CallRecord[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [outcomeFilter, setOutcomeFilter] = useState<string>("all")
  const [callTypeFilter, setCallTypeFilter] = useState<string>("all")
  const [selectedCall, setSelectedCall] = useState<CallRecord | null>(null)

  useEffect(() => {
    let mounted = true

    async function fetchCalls() {
      try {
        const res = await fetch('/api/calls')
        if (!res.ok) throw new Error(`Failed to load calls: ${res.status}`)
        const data = await res.json()

        const mapCall = (c: any): CallRecord => {
          const start = c.startTime ?? c.start ?? c.metadata?.startTime ?? c.createdAt
          const end = c.endTime ?? c.end ?? c.metadata?.endTime
          const duration = c.duration ?? c.callDuration ?? (start && end ? Math.max(0, Math.round((new Date(end).getTime() - new Date(start).getTime())/1000)) : 0)

          return {
            id: String(c._id ?? c.id ?? c.callId ?? ''),
            customerName: c.metadata?.customerName ?? c.customerName ?? c.name ?? '',
            customerId: c.accountNumber ?? c.customerId ?? c.metadata?.accountNumber ?? '',
            phoneNumber: c.callTo ?? c.to ?? c.phoneNumber ?? c.callFrom ?? '',
            callType: c.callType ?? c.type ?? 'account_query',
            outcome: c.outcome ?? 'no_answer',
            startTime: start ? new Date(start).toISOString() : '',
            endTime: end ? new Date(end).toISOString() : '',
            duration,
            aiAgent: c.aiAgent ?? c.agentName ?? c.agent ?? '',
            customerSatisfaction: typeof c.customerSatisfaction === 'number' ? c.customerSatisfaction : (c.satisfaction ?? 0),
            callNotes: c.callNotes ?? c.notes ?? c.metadata?.notes ?? '',
            nextAction: c.nextAction ?? c.followUp ?? c.metadata?.nextAction ?? '',
            recordingUrl: c.recordingUrl ?? c.recording_url ?? c.metadata?.recordingUrl,
            transcript: c.transcript ?? c.metadata?.transcript
          }
        }

        const mapped: CallRecord[] = Array.isArray(data) ? data.map(mapCall) : []
        if (mounted) setCallHistory(mapped)
      } catch (err) {
        // keep empty state on error; optionally log
        // console.error(err)
      }
    }

    fetchCalls()
    return () => { mounted = false }
  }, [])

  const filteredCalls = callHistory.filter(call => {
    const matchesSearch = call.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         call.customerId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         call.phoneNumber.includes(searchQuery)
    
    const matchesOutcome = outcomeFilter === "all" || call.outcome === outcomeFilter
    const matchesCallType = callTypeFilter === "all" || call.callType === callTypeFilter

    return matchesSearch && matchesOutcome && matchesCallType
  })

  const getOutcomeBadge = (outcome: CallRecord["outcome"]) => {
    const variants = {
      successful: { variant: "default" as const, label: "Successful", color: "text-green-600" },
      payment_promised: { variant: "secondary" as const, label: "Payment Promised", color: "text-blue-600" },
      callback_requested: { variant: "outline" as const, label: "Callback Requested", color: "text-orange-600" },
      no_answer: { variant: "secondary" as const, label: "No Answer", color: "text-gray-600" },
      failed: { variant: "destructive" as const, label: "Failed", color: "text-red-600" },
      dispute_raised: { variant: "destructive" as const, label: "Dispute Raised", color: "text-red-600" }
    }

    return (
      <Badge variant={variants[outcome].variant}>
        {variants[outcome].label}
      </Badge>
    )
  }

  const getOutcomeIcon = (outcome: CallRecord["outcome"]) => {
    switch (outcome) {
      case "successful":
      case "payment_promised":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "failed":
      case "dispute_raised":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "no_answer":
        return <Phone className="h-4 w-4 text-gray-500" />
      case "callback_requested":
        return <AlertCircle className="h-4 w-4 text-orange-500" />
    }
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatCallType = (type: CallRecord["callType"]) => {
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getSatisfactionStars = (rating: number) => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`h-3 w-3 ${i <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
        />
      )
    }
    return stars
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search calls..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 w-[300px]"
            />
          </div>
          <Select value={outcomeFilter} onValueChange={setOutcomeFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by outcome" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Outcomes</SelectItem>
              <SelectItem value="successful">Successful</SelectItem>
              <SelectItem value="payment_promised">Payment Promised</SelectItem>
              <SelectItem value="callback_requested">Callback Requested</SelectItem>
              <SelectItem value="no_answer">No Answer</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
              <SelectItem value="dispute_raised">Dispute Raised</SelectItem>
            </SelectContent>
          </Select>
          <Select value={callTypeFilter} onValueChange={setCallTypeFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="payment_reminder">Payment Reminder</SelectItem>
              <SelectItem value="overdue_payment">Overdue Payment</SelectItem>
              <SelectItem value="loan_inquiry">Loan Inquiry</SelectItem>
              <SelectItem value="account_query">Account Query</SelectItem>
              <SelectItem value="document_collection">Document Collection</SelectItem>
              <SelectItem value="payment_plan">Payment Plan</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Call History Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredCalls.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Successful</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {filteredCalls.filter(c => c.outcome === "successful" || c.outcome === "payment_promised").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatDuration(Math.round(filteredCalls.reduce((acc, call) => acc + call.duration, 0) / filteredCalls.length) || 0)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Satisfaction</CardTitle>
            <Star className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {((filteredCalls.reduce((acc, call) => acc + call.customerSatisfaction, 0) / filteredCalls.length) || 0).toFixed(1)}/5
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Call History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Call History</CardTitle>
          <CardDescription>
            Complete record of all AI-powered customer calls
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredCalls.length === 0 ? (
            <div className="text-center py-8">
              <Phone className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No call records found</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Call Type</TableHead>
                  <TableHead>Outcome</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>AI Agent</TableHead>
                  <TableHead>Satisfaction</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCalls.map((call) => (
                  <TableRow key={call.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell>
                      <div>
                        <div className="font-medium">{call.customerName}</div>
                        <div className="text-sm text-muted-foreground">{call.customerId}</div>
                        <div className="text-sm text-muted-foreground">{call.phoneNumber}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{formatCallType(call.callType)}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getOutcomeIcon(call.outcome)}
                        {getOutcomeBadge(call.outcome)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{formatDateTime(call.startTime)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="font-mono text-sm">{formatDuration(call.duration)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{call.aiAgent}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {getSatisfactionStars(call.customerSatisfaction)}
                        <span className="ml-1 text-sm text-muted-foreground">
                          ({call.customerSatisfaction.toFixed(1)})
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Call Actions</DropdownMenuLabel>
                          <Dialog>
                            <DialogTrigger asChild>
                              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>Call Details - {call.customerName}</DialogTitle>
                                <DialogDescription>
                                  Complete information about this call
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                  <div>
                                    <label className="text-sm font-medium">Customer</label>
                                    <p className="text-sm text-muted-foreground">{call.customerName} ({call.customerId})</p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Phone</label>
                                    <p className="text-sm text-muted-foreground">{call.phoneNumber}</p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Call Type</label>
                                    <p className="text-sm text-muted-foreground">{formatCallType(call.callType)}</p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Outcome</label>
                                    <div className="mt-1">{getOutcomeBadge(call.outcome)}</div>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">Duration</label>
                                    <p className="text-sm text-muted-foreground">{formatDuration(call.duration)}</p>
                                  </div>
                                  <div>
                                    <label className="text-sm font-medium">AI Agent</label>
                                    <p className="text-sm text-muted-foreground">{call.aiAgent}</p>
                                  </div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Call Notes</label>
                                  <p className="text-sm text-muted-foreground mt-1">{call.callNotes}</p>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">Next Action</label>
                                  <p className="text-sm text-muted-foreground mt-1">{call.nextAction}</p>
                                </div>
                                {call.transcript && (
                                  <div>
                                    <label className="text-sm font-medium">Transcript (Preview)</label>
                                    <p className="text-sm text-muted-foreground mt-1">{call.transcript}</p>
                                  </div>
                                )}
                              </div>
                            </DialogContent>
                          </Dialog>
                          {call.recordingUrl && (
                            <DropdownMenuItem>
                              <Play className="mr-2 h-4 w-4" />
                              Play Recording
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Download Report
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
