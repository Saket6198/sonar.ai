"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { format } from "date-fns"
import {
  Calendar as CalendarIcon,
  Clock,
  Phone,
  Bot,
  User,
  CheckCircle,
  AlertCircle,
  Mic
} from "lucide-react"

interface ScheduledCall {
  id: string
  customerName: string
  customerPhone: string
  scheduledDate: Date
  scheduledTime: string
  purpose: string
  aiScript: string
  status: "scheduled" | "in_progress" | "completed" | "failed"
  priority: "low" | "medium" | "high"
  estimatedDuration: number
}

const sampleScheduledCalls: ScheduledCall[] = [
  {
    id: "1",
    customerName: "John Doe",
    customerPhone: "+1 (555) 123-4567",
    scheduledDate: new Date("2024-02-01"),
    scheduledTime: "10:00",
    purpose: "Product Demo",
    aiScript: "Introduce new features and gather feedback",
    status: "scheduled",
    priority: "high",
    estimatedDuration: 15
  },
  {
    id: "2",
    customerName: "Sarah Johnson",
    customerPhone: "+1 (555) 987-6543",
    scheduledDate: new Date("2024-02-01"),
    scheduledTime: "14:00",
    purpose: "Follow-up Call",
    aiScript: "Check satisfaction and discuss next steps",
    status: "scheduled",
    priority: "medium",
    estimatedDuration: 10
  },
  {
    id: "3",
    customerName: "Mike Wilson",
    customerPhone: "+1 (555) 456-7890",
    scheduledDate: new Date("2024-01-31"),
    scheduledTime: "11:30",
    purpose: "Support Call",
    aiScript: "Resolve technical issues and provide assistance",
    status: "completed",
    priority: "high",
    estimatedDuration: 20
  }
]

export function CallScheduler() {
  const [scheduledCalls, setScheduledCalls] = useState<ScheduledCall[]>(sampleScheduledCalls)
  const [isScheduling, setIsScheduling] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  
  const [newCall, setNewCall] = useState({
    customerName: "",
    customerPhone: "",
    scheduledTime: "",
    purpose: "",
    aiScript: "",
    priority: "medium" as const,
    estimatedDuration: 15
  })

  const handleScheduleCall = () => {
    if (!selectedDate || !newCall.customerName || !newCall.customerPhone || !newCall.scheduledTime) {
      return
    }

    const call: ScheduledCall = {
      id: Date.now().toString(),
      ...newCall,
      scheduledDate: selectedDate,
      status: "scheduled"
    }

    setScheduledCalls(prev => [...prev, call])
    setNewCall({
      customerName: "",
      customerPhone: "",
      scheduledTime: "",
      purpose: "",
      aiScript: "",
      priority: "medium",
      estimatedDuration: 15
    })
    setSelectedDate(undefined)
    setIsScheduling(false)
  }

  const getStatusBadge = (status: ScheduledCall["status"]) => {
    switch (status) {
      case "scheduled":
        return <Badge className="bg-blue-500">Scheduled</Badge>
      case "in_progress":
        return <Badge className="bg-orange-500">In Progress</Badge>
      case "completed":
        return <Badge className="bg-green-500">Completed</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: ScheduledCall["priority"]) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return <Badge variant="secondary">Medium</Badge>
      case "low":
        return <Badge variant="outline">Low</Badge>
      default:
        return <Badge variant="outline">{priority}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Schedule New Call */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Schedule AI Call
          </CardTitle>
          <CardDescription>
            Schedule a new AI-powered call with intelligent voice assistance
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isScheduling ? (
            <Button onClick={() => setIsScheduling(true)} className="gap-2">
              <Phone className="h-4 w-4" />
              Schedule New Call
            </Button>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customerName">Customer Name</Label>
                  <Input
                    id="customerName"
                    value={newCall.customerName}
                    onChange={(e) => setNewCall(prev => ({ ...prev, customerName: e.target.value }))}
                    placeholder="Enter customer name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="customerPhone">Phone Number</Label>
                  <Input
                    id="customerPhone"
                    value={newCall.customerPhone}
                    onChange={(e) => setNewCall(prev => ({ ...prev, customerPhone: e.target.value }))}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !selectedDate && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="scheduledTime">Time</Label>
                  <Input
                    id="scheduledTime"
                    type="time"
                    value={newCall.scheduledTime}
                    onChange={(e) => setNewCall(prev => ({ ...prev, scheduledTime: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select value={newCall.priority} onValueChange={(value: any) => setNewCall(prev => ({ ...prev, priority: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="purpose">Call Purpose</Label>
                  <Input
                    id="purpose"
                    value={newCall.purpose}
                    onChange={(e) => setNewCall(prev => ({ ...prev, purpose: e.target.value }))}
                    placeholder="e.g., Product Demo, Follow-up, Support"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estimatedDuration">Estimated Duration (minutes)</Label>
                  <Input
                    id="estimatedDuration"
                    type="number"
                    value={newCall.estimatedDuration}
                    onChange={(e) => setNewCall(prev => ({ ...prev, estimatedDuration: parseInt(e.target.value) || 15 }))}
                    min="5"
                    max="60"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="aiScript">AI Script Instructions</Label>
                <Textarea
                  id="aiScript"
                  value={newCall.aiScript}
                  onChange={(e) => setNewCall(prev => ({ ...prev, aiScript: e.target.value }))}
                  placeholder="Provide instructions for the AI assistant about what to discuss during the call..."
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleScheduleCall} className="gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Schedule Call
                </Button>
                <Button variant="outline" onClick={() => setIsScheduling(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Scheduled Calls List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Scheduled Calls
          </CardTitle>
          <CardDescription>
            Upcoming and recent AI-powered calls
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scheduledCalls.map((call) => (
              <div key={call.id} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="flex-shrink-0">
                  {call.status === "scheduled" && <Clock className="h-5 w-5 text-blue-500" />}
                  {call.status === "in_progress" && <Phone className="h-5 w-5 text-orange-500 animate-pulse" />}
                  {call.status === "completed" && <CheckCircle className="h-5 w-5 text-green-500" />}
                  {call.status === "failed" && <AlertCircle className="h-5 w-5 text-red-500" />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium">{call.customerName}</h4>
                    {getStatusBadge(call.status)}
                    {getPriorityBadge(call.priority)}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {call.customerPhone}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon className="h-3 w-3" />
                      {format(call.scheduledDate, "MMM dd, yyyy")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {call.scheduledTime} ({call.estimatedDuration}min)
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {call.purpose}
                    </span>
                  </div>
                  
                  {call.aiScript && (
                    <div className="mt-2 p-2 bg-muted rounded text-sm">
                      <span className="flex items-center gap-1 font-medium mb-1">
                        <Bot className="h-3 w-3" />
                        AI Instructions:
                      </span>
                      {call.aiScript}
                    </div>
                  )}
                </div>
                
                <div className="flex-shrink-0">
                  {call.status === "scheduled" && (
                    <Button size="sm" className="gap-1">
                      <Mic className="h-3 w-3" />
                      Start Call
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {scheduledCalls.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No calls scheduled. Schedule your first AI call above.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
