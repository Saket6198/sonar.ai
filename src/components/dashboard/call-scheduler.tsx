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
  customerId: string
  accountNumber: string
  scheduledDate: Date
  scheduledTime: string
  callType: "payment_reminder" | "overdue_payment" | "loan_inquiry" | "account_query" | "document_collection" | "payment_plan"
  aiScript: string
  status: "scheduled" | "in_progress" | "completed" | "failed" | "customer_unavailable"
  priority: "low" | "medium" | "high" | "urgent"
  estimatedDuration: number
  loanAmount?: number
  overdueAmount?: number
  daysPastDue?: number
  lastPaymentDate?: string
}

const sampleScheduledCalls: ScheduledCall[] = [
  {
    id: "1",
    customerName: "John Doe",
    customerPhone: "+1 (555) 123-4567",
    customerId: "CUST001",
    accountNumber: "ACC-7890123",
    scheduledDate: new Date("2024-02-01"),
    scheduledTime: "10:00",
    callType: "payment_reminder",
    aiScript: "Remind customer about upcoming EMI payment due on 5th Feb. Be polite and offer payment assistance if needed.",
    status: "scheduled",
    priority: "high",
    estimatedDuration: 8,
    loanAmount: 250000,
    overdueAmount: 0,
    lastPaymentDate: "2024-01-05"
  },
  {
    id: "2",
    customerName: "Sarah Johnson",
    customerPhone: "+1 (555) 987-6543",
    customerId: "CUST002",
    accountNumber: "ACC-5678901",
    scheduledDate: new Date("2024-02-01"),
    scheduledTime: "14:00",
    callType: "overdue_payment",
    aiScript: "Contact customer about overdue payment. Discuss payment plan options and consequences of non-payment.",
    status: "scheduled",
    priority: "urgent",
    estimatedDuration: 12,
    loanAmount: 180000,
    overdueAmount: 15000,
    daysPastDue: 15,
    lastPaymentDate: "2023-12-15"
  },
  {
    id: "3",
    customerName: "Mike Wilson",
    customerPhone: "+1 (555) 456-7890",
    customerId: "CUST003",
    accountNumber: "ACC-3456789",
    scheduledDate: new Date("2024-01-31"),
    scheduledTime: "11:30",
    callType: "loan_inquiry",
    aiScript: "Customer inquiry about personal loan application status. Provide updates and collect any pending documents.",
    status: "completed",
    priority: "medium",
    estimatedDuration: 10,
    loanAmount: 100000
  },
  {
    id: "4",
    customerName: "Emily Brown",
    customerPhone: "+1 (555) 321-9876",
    customerId: "CUST004",
    accountNumber: "ACC-2345678",
    scheduledDate: new Date("2024-02-02"),
    scheduledTime: "16:00",
    callType: "payment_plan",
    aiScript: "Discuss restructured payment plan for customer facing financial difficulties. Offer flexible options.",
    status: "scheduled",
    priority: "high",
    estimatedDuration: 15,
    loanAmount: 320000,
    overdueAmount: 28000,
    daysPastDue: 30,
    lastPaymentDate: "2023-12-01"
  }
]

export function CallScheduler() {
  const [scheduledCalls, setScheduledCalls] = useState<ScheduledCall[]>(sampleScheduledCalls)
  const [isScheduling, setIsScheduling] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  
  const [newCall, setNewCall] = useState({
    customerName: "",
    customerPhone: "",
    customerId: "",
    accountNumber: "",
    scheduledTime: "",
    callType: "payment_reminder" as const,
    aiScript: "",
    priority: "medium" as const,
    estimatedDuration: 8,
    loanAmount: 0,
    overdueAmount: 0,
    daysPastDue: 0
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
      customerId: "",
      accountNumber: "",
      scheduledTime: "",
      callType: "payment_reminder",
      aiScript: "",
      priority: "medium",
      estimatedDuration: 8,
      loanAmount: 0,
      overdueAmount: 0,
      daysPastDue: 0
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
      case "customer_unavailable":
        return <Badge className="bg-yellow-500">Customer Unavailable</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getPriorityBadge = (priority: ScheduledCall["priority"]) => {
    switch (priority) {
      case "urgent":
        return <Badge className="bg-red-600 text-white animate-pulse">Urgent</Badge>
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

  const getCallTypeLabel = (callType: ScheduledCall["callType"]) => {
    switch (callType) {
      case "payment_reminder":
        return "Payment Reminder"
      case "overdue_payment":
        return "Overdue Payment"
      case "loan_inquiry":
        return "Loan Inquiry"
      case "account_query":
        return "Account Query"
      case "document_collection":
        return "Document Collection"
      case "payment_plan":
        return "Payment Plan Discussion"
      default:
        return callType
    }
  }

  return (
    <div className="space-y-6">
      {/* Schedule New Call */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Schedule Customer Follow-up Call
          </CardTitle>
          <CardDescription>
            Schedule AI-powered calls for loan repayments, account queries, and customer support
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isScheduling ? (
            <Button onClick={() => setIsScheduling(true)} className="gap-2">
              <Phone className="h-4 w-4" />
              Schedule Customer Call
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customerId">Customer ID</Label>
                  <Input
                    id="customerId"
                    value={newCall.customerId}
                    onChange={(e) => setNewCall(prev => ({ ...prev, customerId: e.target.value }))}
                    placeholder="CUST001"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="accountNumber">Account Number</Label>
                  <Input
                    id="accountNumber"
                    value={newCall.accountNumber}
                    onChange={(e) => setNewCall(prev => ({ ...prev, accountNumber: e.target.value }))}
                    placeholder="ACC-1234567"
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
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Call Type</Label>
                  <Select value={newCall.callType} onValueChange={(value: any) => setNewCall(prev => ({ ...prev, callType: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="payment_reminder">Payment Reminder</SelectItem>
                      <SelectItem value="overdue_payment">Overdue Payment</SelectItem>
                      <SelectItem value="loan_inquiry">Loan Inquiry</SelectItem>
                      <SelectItem value="account_query">Account Query</SelectItem>
                      <SelectItem value="document_collection">Document Collection</SelectItem>
                      <SelectItem value="payment_plan">Payment Plan Discussion</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="estimatedDuration">Estimated Duration (minutes)</Label>
                  <Input
                    id="estimatedDuration"
                    type="number"
                    value={newCall.estimatedDuration}
                    onChange={(e) => setNewCall(prev => ({ ...prev, estimatedDuration: parseInt(e.target.value) || 8 }))}
                    min="5"
                    max="30"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="loanAmount">Loan Amount</Label>
                  <Input
                    id="loanAmount"
                    type="number"
                    value={newCall.loanAmount}
                    onChange={(e) => setNewCall(prev => ({ ...prev, loanAmount: parseInt(e.target.value) || 0 }))}
                    placeholder="250000"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="overdueAmount">Overdue Amount (if any)</Label>
                  <Input
                    id="overdueAmount"
                    type="number"
                    value={newCall.overdueAmount}
                    onChange={(e) => setNewCall(prev => ({ ...prev, overdueAmount: parseInt(e.target.value) || 0 }))}
                    placeholder="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="daysPastDue">Days Past Due</Label>
                  <Input
                    id="daysPastDue"
                    type="number"
                    value={newCall.daysPastDue}
                    onChange={(e) => setNewCall(prev => ({ ...prev, daysPastDue: parseInt(e.target.value) || 0 }))}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="aiScript">AI Call Instructions</Label>
                <Textarea
                  id="aiScript"
                  value={newCall.aiScript}
                  onChange={(e) => setNewCall(prev => ({ ...prev, aiScript: e.target.value }))}
                  placeholder="Provide instructions for the AI assistant. Example: 'Remind customer about upcoming EMI payment. Be polite and offer assistance if needed.'"
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleScheduleCall} className="gap-2">
                  <CheckCircle className="h-4 w-4" />
                  Schedule Follow-up Call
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
            Customer Follow-up Calls
          </CardTitle>
          <CardDescription>
            Scheduled AI calls for loan management and customer support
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
                  {call.status === "customer_unavailable" && <Clock className="h-5 w-5 text-yellow-500" />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium">{call.customerName}</h4>
                    {getStatusBadge(call.status)}
                    {getPriorityBadge(call.priority)}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-2 text-sm text-muted-foreground mb-2">
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {call.customerPhone}
                    </span>
                    <span className="flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {call.customerId}
                    </span>
                    <span className="flex items-center gap-1">
                      <CalendarIcon className="h-3 w-3" />
                      {format(call.scheduledDate, "MMM dd, yyyy")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {call.scheduledTime} ({call.estimatedDuration}min)
                    </span>
                    <span className="font-medium">
                      {getCallTypeLabel(call.callType)}
                    </span>
                  </div>

                  {/* Financial Information */}
                  {(call.loanAmount || call.overdueAmount) && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm mb-2">
                      {call.loanAmount && (
                        <span className="flex items-center gap-1 text-blue-600">
                          <Bot className="h-3 w-3" />
                          Loan: ₹{call.loanAmount.toLocaleString()}
                        </span>
                      )}
                      {call.overdueAmount && call.overdueAmount > 0 && (
                        <span className="flex items-center gap-1 text-red-600">
                          <AlertCircle className="h-3 w-3" />
                          Overdue: ₹{call.overdueAmount.toLocaleString()}
                        </span>
                      )}
                      {call.daysPastDue && call.daysPastDue > 0 && (
                        <span className="flex items-center gap-1 text-orange-600">
                          <Clock className="h-3 w-3" />
                          {call.daysPastDue} days past due
                        </span>
                      )}
                    </div>
                  )}
                  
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
              <Phone className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No Follow-up Calls Scheduled</h3>
              <p>Schedule your first customer follow-up call above.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
