"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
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
import { Progress } from "@/components/ui/progress"
import {
  Phone,
  PhoneOff,
  Pause,
  Play,
  Volume2,
  VolumeX,
  MoreHorizontal,
  Clock,
  User,
  Activity,
  Mic,
  MicOff,
  AlertCircle,
  CheckCircle,
  RefreshCw
} from "lucide-react"

interface ActiveCall {
  id: string
  customerName: string
  customerId: string
  phoneNumber: string
  callType: "payment_reminder" | "overdue_payment" | "loan_inquiry" | "account_query"
  status: "connecting" | "active" | "on_hold" | "ending" | "failed"
  startTime: string
  duration: number
  aiAgent: string
  progress: number
  callScript: string
  customerResponse: "positive" | "negative" | "neutral" | "no_response"
  priority: "low" | "medium" | "high"
}

// Mock active calls data
const mockActiveCalls: ActiveCall[] = [
  {
    id: "call_001",
    customerName: "John Smith",
    customerId: "ACC001",
    phoneNumber: "+1 (555) 123-4567",
    callType: "payment_reminder",
    status: "active",
    startTime: "2024-01-31T10:15:00Z",
    duration: 342, // seconds
    aiAgent: "Sarah AI",
    progress: 65,
    callScript: "Payment reminder for overdue account",
    customerResponse: "positive",
    priority: "medium"
  },
  {
    id: "call_002",
    customerName: "Michael Brown",
    customerId: "ACC003",
    phoneNumber: "+1 (555) 345-6789",
    callType: "overdue_payment",
    status: "connecting",
    startTime: "2024-01-31T10:20:00Z",
    duration: 45,
    aiAgent: "Alex AI",
    progress: 15,
    callScript: "Urgent payment collection - 45 days overdue",
    customerResponse: "no_response",
    priority: "high"
  },
  {
    id: "call_003",
    customerName: "Emily Davis",
    customerId: "ACC004",
    phoneNumber: "+1 (555) 456-7890",
    callType: "loan_inquiry",
    status: "on_hold",
    startTime: "2024-01-31T10:05:00Z",
    duration: 890,
    aiAgent: "David AI",
    progress: 80,
    callScript: "Loan restructuring consultation",
    customerResponse: "neutral",
    priority: "low"
  }
]

export function ActiveCallsList() {
  const [activeCalls, setActiveCalls] = useState<ActiveCall[]>(mockActiveCalls)
  const [autoRefresh, setAutoRefresh] = useState(true)

  // Simulate real-time updates
  useEffect(() => {
    if (!autoRefresh) return

    const interval = setInterval(() => {
      setActiveCalls(prev => prev.map(call => ({
        ...call,
        duration: call.duration + 1,
        progress: Math.min(call.progress + Math.random() * 2, 100)
      })))
    }, 1000)

    return () => clearInterval(interval)
  }, [autoRefresh])

  const getStatusBadge = (status: ActiveCall["status"]) => {
    const variants = {
      connecting: { variant: "secondary" as const, label: "Connecting", color: "text-blue-600" },
      active: { variant: "default" as const, label: "Active", color: "text-green-600" },
      on_hold: { variant: "secondary" as const, label: "On Hold", color: "text-orange-600" },
      ending: { variant: "outline" as const, label: "Ending", color: "text-gray-600" },
      failed: { variant: "destructive" as const, label: "Failed", color: "text-red-600" }
    }

    return (
      <Badge variant={variants[status].variant}>
        {variants[status].label}
      </Badge>
    )
  }

  const getStatusIcon = (status: ActiveCall["status"]) => {
    switch (status) {
      case "connecting":
        return <RefreshCw className="h-4 w-4 animate-spin text-blue-500" />
      case "active":
        return <Phone className="h-4 w-4 text-green-500" />
      case "on_hold":
        return <Pause className="h-4 w-4 text-orange-500" />
      case "ending":
        return <PhoneOff className="h-4 w-4 text-gray-500" />
      case "failed":
        return <AlertCircle className="h-4 w-4 text-red-500" />
    }
  }

  const getPriorityBadge = (priority: ActiveCall["priority"]) => {
    const variants = {
      low: "default",
      medium: "secondary", 
      high: "destructive"
    } as const

    return (
      <Badge variant={variants[priority]} className="capitalize">
        {priority}
      </Badge>
    )
  }

  const getResponseIcon = (response: ActiveCall["customerResponse"]) => {
    switch (response) {
      case "positive":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "negative":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "neutral":
        return <Mic className="h-4 w-4 text-orange-500" />
      case "no_response":
        return <MicOff className="h-4 w-4 text-gray-500" />
    }
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatCallType = (type: ActiveCall["callType"]) => {
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  const handleEndCall = (callId: string) => {
    setActiveCalls(prev => prev.filter(call => call.id !== callId))
  }

  const handlePauseCall = (callId: string) => {
    setActiveCalls(prev => prev.map(call =>
      call.id === callId 
        ? { ...call, status: call.status === "on_hold" ? "active" : "on_hold" }
        : call
    ))
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button
            variant={autoRefresh ? "default" : "outline"}
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            <Activity className={`mr-2 h-4 w-4 ${autoRefresh ? 'animate-pulse' : ''}`} />
            {autoRefresh ? "Live Updates On" : "Live Updates Off"}
          </Button>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Call Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Calls</CardTitle>
            <Phone className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {activeCalls.filter(c => c.status === "active").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Connecting</CardTitle>
            <RefreshCw className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {activeCalls.filter(c => c.status === "connecting").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Hold</CardTitle>
            <Pause className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {activeCalls.filter(c => c.status === "on_hold").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {activeCalls.filter(c => c.priority === "high").length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Calls Table */}
      <Card>
        <CardHeader>
          <CardTitle>Current Active Calls</CardTitle>
          <CardDescription>
            Real-time monitoring of AI-powered customer calls
          </CardDescription>
        </CardHeader>
        <CardContent>
          {activeCalls.length === 0 ? (
            <div className="text-center py-8">
              <Phone className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">No active calls at the moment</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Call Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Progress</TableHead>
                  <TableHead>AI Agent</TableHead>
                  <TableHead>Response</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeCalls.map((call) => (
                  <TableRow key={call.id}>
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
                        {getStatusIcon(call.status)}
                        {getStatusBadge(call.status)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Clock className="h-3 w-3 text-muted-foreground" />
                        <span className="font-mono">{formatDuration(call.duration)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span>{Math.round(call.progress)}%</span>
                        </div>
                        <Progress value={call.progress} className="h-2" />
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <User className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{call.aiAgent}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getResponseIcon(call.customerResponse)}
                        <span className="text-sm capitalize">
                          {call.customerResponse.replace('_', ' ')}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {getPriorityBadge(call.priority)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handlePauseCall(call.id)}
                          disabled={call.status === "connecting" || call.status === "ending"}
                        >
                          {call.status === "on_hold" ? (
                            <Play className="h-3 w-3" />
                          ) : (
                            <Pause className="h-3 w-3" />
                          )}
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <span className="sr-only">Open menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Call Actions</DropdownMenuLabel>
                            <DropdownMenuItem>
                              <Volume2 className="mr-2 h-4 w-4" />
                              Listen In
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mic className="mr-2 h-4 w-4" />
                              Take Over
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-red-600"
                              onClick={() => handleEndCall(call.id)}
                            >
                              <PhoneOff className="mr-2 h-4 w-4" />
                              End Call
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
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
