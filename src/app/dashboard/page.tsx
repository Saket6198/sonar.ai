import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { DashboardStats, RecentActivity } from "@/components/dashboard/dashboard-stats"
import { CustomerTable } from "@/components/dashboard/customer-table"
import { CallScheduler } from "@/components/dashboard/call-scheduler"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  BarChart3,
  TrendingUp,
  Activity,
  Mic
} from "lucide-react"

export default async function Dashboard() {
  const session = await auth()
  
  if (!session) {
    redirect("/login")
  }

  // Sample data - in a real app, this would come from your database
  const dashboardStats = {
    totalCustomers: 1247,
    activeCalls: 8,
    scheduledCalls: 23,
    callSuccess: 87,
    avgCallDuration: "3:45",
    aiPerformance: 94,
    monthlyGrowth: 12.5,
    todayCalls: 45,
    overdueAccounts: 89,
    collectionAmount: 2400000,
    paymentReminders: 156,
    resolvedCases: 67
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back, {session.user?.name}!</h1>
            <p className="text-muted-foreground">
              Here's your banking AI assistant dashboard - monitoring loan collections and customer follow-ups.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Activity className="h-4 w-4 text-green-500" />
            <span>Banking AI Online</span>
          </div>
        </div>

        {/* Dashboard Stats */}
        <DashboardStats stats={dashboardStats} />

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview" className="gap-2">
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="customers" className="gap-2">
              <Users className="h-4 w-4" />
              Loan Customers
            </TabsTrigger>
            <TabsTrigger value="calls" className="gap-2">
              <Calendar className="h-4 w-4" />
              Follow-up Calls
            </TabsTrigger>
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Collection Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RecentActivity />
              </div>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Mic className="h-5 w-5" />
                      Banking AI Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">System Health</span>
                      <span className="text-sm font-medium text-green-600">Excellent</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Response Time</span>
                      <span className="text-sm font-medium">1.2s</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Call Success Rate</span>
                      <span className="text-sm font-medium">94.2%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Active Follow-ups</span>
                      <span className="text-sm font-medium">8</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Collection Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Today's Calls</span>
                      <span className="text-sm font-medium">{dashboardStats.todayCalls}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Collection Rate</span>
                      <span className="text-sm font-medium text-green-600">{dashboardStats.callSuccess}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Avg Call Duration</span>
                      <span className="text-sm font-medium">{dashboardStats.avgCallDuration}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Resolved Cases</span>
                      <span className="text-sm font-medium text-blue-600">{dashboardStats.resolvedCases}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="customers">
            <CustomerTable />
          </TabsContent>

          <TabsContent value="calls">
            <CallScheduler />
          </TabsContent>

          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Collection Analytics Dashboard</CardTitle>
                <CardDescription>
                  Detailed analytics for loan collection performance and customer engagement
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Advanced Analytics Coming Soon</h3>
                  <p>Collection performance metrics, customer behavior insights, and AI efficiency reports will be available here.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
