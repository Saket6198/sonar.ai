"use client"

import { useState } from "react"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Phone,
  DollarSign,
  Users,
  Clock,
  Target,
  Award,
  AlertCircle,
  CheckCircle,
  Calendar,
  Download,
  Filter,
  RefreshCw
} from "lucide-react"

// Mock analytics data
const callVolumeData = [
  { month: "Jan", calls: 1240, successful: 856, failed: 384 },
  { month: "Feb", calls: 1356, successful: 982, failed: 374 },
  { month: "Mar", calls: 1189, successful: 845, failed: 344 },
  { month: "Apr", calls: 1423, successful: 1067, failed: 356 },
  { month: "May", calls: 1567, successful: 1254, failed: 313 },
  { month: "Jun", calls: 1689, successful: 1387, failed: 302 },
]

const collectionPerformanceData = [
  { month: "Jan", collected: 2450000, promised: 890000, target: 2800000 },
  { month: "Feb", collected: 2780000, promised: 920000, target: 2800000 },
  { month: "Mar", collected: 2340000, promised: 650000, target: 2800000 },
  { month: "Apr", collected: 3120000, promised: 780000, target: 2800000 },
  { month: "May", collected: 3450000, promised: 890000, target: 2800000 },
  { month: "Jun", collected: 3780000, promised: 950000, target: 2800000 },
]

const callOutcomeData = [
  { name: "Payment Promised", value: 35, color: "#22c55e" },
  { name: "Successful Resolution", value: 28, color: "#3b82f6" },
  { name: "Callback Requested", value: 18, color: "#f59e0b" },
  { name: "No Answer", value: 12, color: "#6b7280" },
  { name: "Dispute Raised", value: 7, color: "#ef4444" },
]

const aiAgentPerformance = [
  { agent: "Sarah AI", calls: 2456, successRate: 78, avgDuration: "4:32", satisfaction: 4.6, collections: 1250000 },
  { agent: "Alex AI", calls: 2189, successRate: 72, avgDuration: "5:18", satisfaction: 4.3, collections: 1120000 },
  { agent: "David AI", calls: 1967, successRate: 81, avgDuration: "4:45", satisfaction: 4.7, collections: 1340000 },
  { agent: "Emma AI", calls: 1834, successRate: 75, avgDuration: "4:56", satisfaction: 4.4, collections: 1180000 },
  { agent: "Michael AI", calls: 1623, successRate: 69, avgDuration: "5:42", satisfaction: 4.1, collections: 890000 },
]

const customerSegmentData = [
  { segment: "Current (0-30 days)", customers: 1245, collections: 87, avgAmount: 1200 },
  { segment: "Early Delinquent (31-60 days)", customers: 456, collections: 68, avgAmount: 2800 },
  { segment: "Late Delinquent (61-90 days)", customers: 234, collections: 45, avgAmount: 4500 },
  { segment: "Default (90+ days)", customers: 123, collections: 23, avgAmount: 8900 },
]

const timeSeriesData = [
  { time: "00:00", calls: 45, collections: 23000 },
  { time: "03:00", calls: 23, collections: 12000 },
  { time: "06:00", calls: 67, collections: 34000 },
  { time: "09:00", calls: 156, collections: 89000 },
  { time: "12:00", calls: 189, collections: 112000 },
  { time: "15:00", calls: 145, collections: 87000 },
  { time: "18:00", calls: 98, collections: 56000 },
  { time: "21:00", calls: 76, collections: 43000 },
]

export function AnalyticsDashboard() {
  const [timeframe, setTimeframe] = useState("month")
  const [selectedMetric, setSelectedMetric] = useState("calls")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(amount)
  }

  const calculateGrowth = (current: number, previous: number) => {
    const growth = ((current - previous) / previous) * 100
    return growth.toFixed(1)
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Last 24 Hours</SelectItem>
              <SelectItem value="week">Last 7 Days</SelectItem>
              <SelectItem value="month">Last 30 Days</SelectItem>
              <SelectItem value="quarter">Last 3 Months</SelectItem>
              <SelectItem value="year">Last 12 Months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
            <Phone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,464</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+12.3%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Collections</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$3.78M</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+21.2%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82.1%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5.7%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Call Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4:47</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">+8s</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="agents">AI Agents</TabsTrigger>
          <TabsTrigger value="customers">Customer Segments</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Call Volume Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Call Volume Trend</CardTitle>
                <CardDescription>
                  Monthly call volume and success rates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={callVolumeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value: any, name: string) => [value, name === 'calls' ? 'Total Calls' : name === 'successful' ? 'Successful' : 'Failed']} />
                    <Legend />
                    <Area type="monotone" dataKey="calls" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                    <Area type="monotone" dataKey="successful" stackId="2" stroke="#22c55e" fill="#22c55e" fillOpacity={0.8} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Collection Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Collection Performance</CardTitle>
                <CardDescription>
                  Collections vs targets over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={collectionPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `$${(value / 1000000).toFixed(1)}M`} />
                    <Tooltip formatter={(value: any, name: string) => [formatCurrency(value), name === 'collected' ? 'Collected' : name === 'promised' ? 'Promised' : 'Target']} />
                    <Legend />
                    <Bar dataKey="target" fill="#e5e7eb" name="Target" />
                    <Bar dataKey="collected" fill="#22c55e" name="Collected" />
                    <Bar dataKey="promised" fill="#f59e0b" name="Promised" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Call Outcomes */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Call Outcomes Distribution</CardTitle>
                <CardDescription>
                  Breakdown of call results this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={callOutcomeData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    >
                      {callOutcomeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Daily Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Performance Pattern</CardTitle>
                <CardDescription>
                  Call volume and collections by time of day
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} />
                    <Tooltip 
                      formatter={(value: any, name: string) => [
                        name === 'calls' ? value : formatCurrency(value), 
                        name === 'calls' ? 'Calls' : 'Collections'
                      ]} 
                    />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} name="Calls" />
                    <Line yAxisId="right" type="monotone" dataKey="collections" stroke="#22c55e" strokeWidth={2} name="Collections" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Contact Rate</CardTitle>
                <Phone className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">76.3%</div>
                <Progress value={76.3} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  Target: 80%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Payment Rate</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">43.7%</div>
                <Progress value={43.7} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  Target: 45%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.4/5</div>
                <Progress value={88} className="mt-2" />
                <p className="text-xs text-muted-foreground mt-2">
                  8,234 responses
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Performance Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>
                Key performance indicators over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={collectionPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="collected" stroke="#22c55e" strokeWidth={3} name="Collections" />
                  <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="agents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Agent Performance</CardTitle>
              <CardDescription>
                Detailed performance metrics for each AI agent
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>AI Agent</TableHead>
                    <TableHead>Total Calls</TableHead>
                    <TableHead>Success Rate</TableHead>
                    <TableHead>Avg Duration</TableHead>
                    <TableHead>Satisfaction</TableHead>
                    <TableHead>Collections</TableHead>
                    <TableHead>Performance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {aiAgentPerformance.map((agent) => (
                    <TableRow key={agent.agent}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            {agent.agent[0]}
                          </div>
                          <span className="font-medium">{agent.agent}</span>
                        </div>
                      </TableCell>
                      <TableCell>{agent.calls.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={agent.successRate} className="w-16" />
                          <span className="text-sm">{agent.successRate}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{agent.avgDuration}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span>{agent.satisfaction}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`text-xs ${i < Math.round(agent.satisfaction) ? 'text-yellow-400' : 'text-gray-300'}`}>
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{formatCurrency(agent.collections)}</TableCell>
                      <TableCell>
                        {agent.successRate >= 75 ? (
                          <Badge className="bg-green-100 text-green-800">
                            <TrendingUp className="mr-1 h-3 w-3" />
                            Excellent
                          </Badge>
                        ) : agent.successRate >= 70 ? (
                          <Badge variant="secondary">
                            Good
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            <TrendingDown className="mr-1 h-3 w-3" />
                            Needs Improvement
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Customer Segment Analysis</CardTitle>
              <CardDescription>
                Performance breakdown by customer payment status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Segment</TableHead>
                    <TableHead>Customers</TableHead>
                    <TableHead>Collection Rate</TableHead>
                    <TableHead>Avg Collection Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customerSegmentData.map((segment) => (
                    <TableRow key={segment.segment}>
                      <TableCell>
                        <div className="font-medium">{segment.segment}</div>
                      </TableCell>
                      <TableCell>{segment.customers.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={segment.collections} className="w-16" />
                          <span className="text-sm">{segment.collections}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{formatCurrency(segment.avgAmount)}</TableCell>
                      <TableCell>
                        {segment.collections >= 70 ? (
                          <Badge className="bg-green-100 text-green-800">
                            <CheckCircle className="mr-1 h-3 w-3" />
                            On Track
                          </Badge>
                        ) : segment.collections >= 50 ? (
                          <Badge variant="secondary">
                            <AlertCircle className="mr-1 h-3 w-3" />
                            Attention Needed
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            <TrendingDown className="mr-1 h-3 w-3" />
                            Critical
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Customer Segment Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Customer Distribution</CardTitle>
              <CardDescription>
                Customer count by payment status segment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={customerSegmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="segment" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip formatter={(value: any, name: string) => [value, name === 'customers' ? 'Customers' : 'Collection Rate %']} />
                  <Legend />
                  <Bar dataKey="customers" fill="#3b82f6" name="Customers" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
