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
  const [recentCalls, setRecentCalls] = useState<any[]>([])
  const [loadingRecent, setLoadingRecent] = useState(false)

  // helper: relative time
  const relativeTime = (iso?: string | number) => {
    if (!iso) return ''
    const d = new Date(iso)
    const diff = Date.now() - d.getTime()
    const s = Math.floor(diff / 1000)
    if (s < 60) return `${s}s ago`
    const m = Math.floor(s / 60)
    if (m < 60) return `${m}m ago`
    const h = Math.floor(m / 60)
    if (h < 24) return `${h}h ago`
    const days = Math.floor(h / 24)
    return `${days}d ago`
  }

  const getCallIcon = (status?: string) => {
    const s = (status || '').toString().toLowerCase()
    if (s === 'completed' || s === 'success') return <Phone className="h-4 w-4 text-green-500" />
    if (s === 'scheduled') return <Calendar className="h-4 w-4 text-blue-500" />
    if (s === 'failed') return <Phone className="h-4 w-4 text-red-500" />
    return <Clock className="h-4 w-4 text-gray-500" />
  }

  useEffect(() => {
    let mounted = true
    let id: NodeJS.Timeout | null = null

    const fetchRecent = async () => {
      setLoadingRecent(true)
      try {
        const res = await fetch('/api/calls/recent?limit=10')
        if (!res.ok) {
          console.error('API response not ok:', res.status, res.statusText)
          // No fallback needed since /api/calls uses different collection
          return
        }
        const data = await res.json()
        if (!mounted) return

        console.log('Recent calls API response:', data)
        if (data && Array.isArray(data.calls)) {
          setRecentCalls(data.calls)
        }
      } catch (err) {
        console.error('Failed to load recent calls', err)
      } finally {
        if (mounted) setLoadingRecent(false)
      }
    }

    fetchRecent()
    id = setInterval(fetchRecent, 5000)

    return () => {
      mounted = false
      if (id) clearInterval(id)
    }
  }, [])

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Recent Calls</CardTitle>
        <CardDescription>Latest call activity</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {loadingRecent && recentCalls.length === 0 ? (
            <div className="text-sm text-muted-foreground">Loading recent calls…</div>
          ) : recentCalls.length === 0 ? (
            <div className="text-sm text-muted-foreground">No recent calls</div>
          ) : (
            recentCalls.map((call) => (
              <div key={call.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                {getCallIcon(call.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">{call.phoneNumber || 'Unknown'}</p>
                    <Badge variant="outline">{call.status}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {call.duration ? `Duration: ${Math.floor(call.duration / 60)}m ${call.duration % 60}s` : call.summary || ''}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">{relativeTime(call.timestamp)}</p>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}
