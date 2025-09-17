"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from 'react'
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Phone,
  Users,
  Clock,
  TrendingUp,
  TrendingDown,
  PhoneCall,
  Calendar,
  Mic,
  Bot
} from "lucide-react"

interface DashboardStatsProps {
  stats: {
    totalCustomers: number
    activeCalls: number
    scheduledCalls: number
    callSuccess: number
    avgCallDuration: string
    aiPerformance: number
    monthlyGrowth: number
    todayCalls: number
  }
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const [customersCount, setCustomersCount] = useState<number | null>(null)
  const [customersLoading, setCustomersLoading] = useState(false)
  const [customersError, setCustomersError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setCustomersLoading(true)
    fetch('/api/customers')
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return
        // If API returns an array, use its length; if it returns { count }, use that
        if (Array.isArray(data)) {
          setCustomersCount(data.length)
        } else if (typeof data === 'object' && data !== null && 'count' in data) {
          setCustomersCount(Number(data.count) || 0)
        } else {
          // fallback: try to parse length property
          setCustomersCount((data && (data.length ?? null)) || 0)
        }
      })
      .catch((err) => {
        console.error('Failed to load customers', err)
        if (mounted) setCustomersError('Failed to load customers')
      })
      .finally(() => {
        if (mounted) setCustomersLoading(false)
      })

    return () => { mounted = false }
  }, [])

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {/* Total Customers */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {customersLoading ? (
              '...'
            ) : customersError ? (
              'N/A'
            ) : customersCount !== null ? (
              customersCount.toLocaleString()
            ) : (
              stats.totalCustomers.toLocaleString()
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              {stats.monthlyGrowth > 0 ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : stats.monthlyGrowth < 0 ? (
                <TrendingDown className="h-3 w-3 text-red-500" />
              ) : (
                <TrendingUp className="h-3 w-3 text-muted-foreground" />
              )}
              <span className={stats.monthlyGrowth > 0 ? 'text-green-500' : stats.monthlyGrowth < 0 ? 'text-red-500' : ''}>
                {stats.monthlyGrowth > 0 ? `+${stats.monthlyGrowth}%` : `${stats.monthlyGrowth}%`}
              </span>
              <span className="ml-1 text-muted-foreground">from last month</span>
            </span>
          </p>
        </CardContent>
      </Card>

      {/* Active Calls */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Calls</CardTitle>
          <PhoneCall className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.activeCalls}</div>
          <p className="text-xs text-muted-foreground">
            {stats.todayCalls} calls completed today
          </p>
        </CardContent>
      </Card>

      {/* Call Success Rate */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.callSuccess}%</div>
          <Progress value={stats.callSuccess} className="mt-2" />
        </CardContent>
      </Card>

      {/* AI Performance */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">AI Performance</CardTitle>
          <Bot className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.aiPerformance}%</div>
          <p className="text-xs text-muted-foreground">
            Avg call duration: {stats.avgCallDuration}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

export function RecentActivity() {
  const activities = [
    {
      id: 1,
      type: "call_completed",
      customer: "John Doe",
      time: "2 minutes ago",
      status: "success",
      duration: "4:32"
    },
    {
      id: 2,
      type: "call_scheduled",
      customer: "Sarah Johnson",
      time: "5 minutes ago",
      status: "scheduled",
      scheduledFor: "Tomorrow 2:00 PM"
    },
    {
      id: 3,
      type: "customer_added",
      customer: "Mike Wilson",
      time: "12 minutes ago",
      status: "new",
      source: "Website form"
    },
    {
      id: 4,
      type: "call_failed",
      customer: "Emma Brown",
      time: "18 minutes ago",
      status: "failed",
      reason: "No answer"
    },
    {
      id: 5,
      type: "ai_training",
      customer: "System",
      time: "1 hour ago",
      status: "completed",
      improvement: "+2.3% accuracy"
    }
  ]

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "call_completed":
        return <Phone className="h-4 w-4 text-green-500" />
      case "call_scheduled":
        return <Calendar className="h-4 w-4 text-blue-500" />
      case "customer_added":
        return <Users className="h-4 w-4 text-purple-500" />
      case "call_failed":
        return <Phone className="h-4 w-4 text-red-500" />
      case "ai_training":
        return <Bot className="h-4 w-4 text-orange-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "success":
        return <Badge variant="default" className="bg-green-500">Success</Badge>
      case "scheduled":
        return <Badge variant="secondary">Scheduled</Badge>
      case "new":
        return <Badge variant="default" className="bg-purple-500">New</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      case "completed":
        return <Badge variant="default">Completed</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest updates from your voice AI system</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
              {getActivityIcon(activity.type)}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium truncate">{activity.customer}</p>
                  {getStatusBadge(activity.status)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {activity.type === "call_completed" && `Duration: ${activity.duration}`}
                  {activity.type === "call_scheduled" && `Scheduled for: ${activity.scheduledFor}`}
                  {activity.type === "customer_added" && `Source: ${activity.source}`}
                  {activity.type === "call_failed" && `Reason: ${activity.reason}`}
                  {activity.type === "ai_training" && `Improvement: ${activity.improvement}`}
                </p>
              </div>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
