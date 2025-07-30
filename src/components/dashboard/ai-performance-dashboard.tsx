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
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Zap,
  Clock,
  Target,
  Award,
  AlertTriangle,
  CheckCircle,
  Brain,
  Cpu,
  RefreshCw,
  Download,
  Filter,
  Play,
  Pause,
  SkipForward
} from "lucide-react"

// Mock AI performance data
const aiMetricsData = [
  { date: "2024-01", accuracy: 87, responseTime: 1.2, satisfaction: 4.3, efficiency: 85 },
  { date: "2024-02", accuracy: 89, responseTime: 1.1, satisfaction: 4.4, efficiency: 88 },
  { date: "2024-03", accuracy: 91, responseTime: 1.0, satisfaction: 4.5, efficiency: 90 },
  { date: "2024-04", accuracy: 93, responseTime: 0.9, satisfaction: 4.6, efficiency: 92 },
  { date: "2024-05", accuracy: 94, responseTime: 0.8, satisfaction: 4.7, efficiency: 94 },
  { date: "2024-06", accuracy: 96, responseTime: 0.7, satisfaction: 4.8, efficiency: 96 },
]

const conversationFlowData = [
  { step: "Greeting", success: 98, average: 3.2 },
  { step: "Authentication", success: 94, average: 8.5 },
  { step: "Problem Identification", success: 89, average: 12.8 },
  { step: "Solution Proposal", success: 85, average: 18.4 },
  { step: "Negotiation", success: 78, average: 24.6 },
  { step: "Resolution", success: 82, average: 32.1 },
  { step: "Follow-up", success: 91, average: 5.3 },
]

const aiAgentComparison = [
  {
    agent: "Sarah AI v3.2",
    status: "Active",
    accuracy: 96,
    responseTime: 0.7,
    callsHandled: 2456,
    successRate: 89,
    customerSatisfaction: 4.8,
    uptime: 99.8,
    lastUpdate: "2 hours ago"
  },
  {
    agent: "Alex AI v3.1",
    status: "Active",
    accuracy: 94,
    responseTime: 0.8,
    callsHandled: 2189,
    successRate: 86,
    customerSatisfaction: 4.6,
    uptime: 99.5,
    lastUpdate: "4 hours ago"
  },
  {
    agent: "David AI v3.2",
    status: "Training",
    accuracy: 92,
    responseTime: 0.9,
    callsHandled: 1967,
    successRate: 84,
    customerSatisfaction: 4.5,
    uptime: 98.9,
    lastUpdate: "6 hours ago"
  },
  {
    agent: "Emma AI v3.0",
    status: "Maintenance",
    accuracy: 89,
    responseTime: 1.1,
    callsHandled: 1834,
    successRate: 81,
    customerSatisfaction: 4.3,
    uptime: 97.2,
    lastUpdate: "1 day ago"
  },
]

const performanceRadarData = [
  { metric: "Accuracy", current: 96, target: 95, baseline: 85 },
  { metric: "Speed", current: 94, target: 90, baseline: 80 },
  { metric: "Empathy", current: 88, target: 85, baseline: 75 },
  { metric: "Problem Solving", current: 92, target: 90, baseline: 82 },
  { metric: "Language Quality", current: 95, target: 92, baseline: 88 },
  { metric: "Adaptability", current: 87, target: 85, baseline: 78 },
]

const realTimeMetrics = [
  { time: "14:00", accuracy: 96, calls: 45, errors: 2 },
  { time: "14:15", accuracy: 94, calls: 52, errors: 3 },
  { time: "14:30", accuracy: 97, calls: 48, errors: 1 },
  { time: "14:45", accuracy: 95, calls: 56, errors: 2 },
  { time: "15:00", accuracy: 98, calls: 61, errors: 1 },
  { time: "15:15", accuracy: 96, calls: 58, errors: 2 },
]

export function AIPerformanceDashboard() {
  const [selectedAgent, setSelectedAgent] = useState("all")
  const [timeframe, setTimeframe] = useState("week")
  const [isRealTimeEnabled, setIsRealTimeEnabled] = useState(true)

  const formatTime = (seconds: number) => {
    return `${seconds.toFixed(1)}s`
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Select value={selectedAgent} onValueChange={setSelectedAgent}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All AI Agents</SelectItem>
              <SelectItem value="sarah">Sarah AI v3.2</SelectItem>
              <SelectItem value="alex">Alex AI v3.1</SelectItem>
              <SelectItem value="david">David AI v3.2</SelectItem>
              <SelectItem value="emma">Emma AI v3.0</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hour">Last Hour</SelectItem>
              <SelectItem value="day">Last 24 Hours</SelectItem>
              <SelectItem value="week">Last 7 Days</SelectItem>
              <SelectItem value="month">Last 30 Days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
        </div>
        <div className="flex space-x-2">
          <Button
            variant={isRealTimeEnabled ? "default" : "outline"}
            size="sm"
            onClick={() => setIsRealTimeEnabled(!isRealTimeEnabled)}
          >
            {isRealTimeEnabled ? (
              <Pause className="mr-2 h-4 w-4" />
            ) : (
              <Play className="mr-2 h-4 w-4" />
            )}
            Real-time
          </Button>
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

      {/* Key Performance Indicators */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Accuracy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96.2%</div>
            <div className="flex items-center space-x-2 mt-2">
              <Progress value={96.2} className="flex-1" />
              <span className="text-xs text-green-600">+2.1%</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Target: 95%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0.73s</div>
            <div className="flex items-center space-x-2 mt-2">
              <Progress value={85} className="flex-1" />
              <span className="text-xs text-green-600">-0.05s</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Target: &lt;1.0s
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing Power</CardTitle>
            <Cpu className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94%</div>
            <div className="flex items-center space-x-2 mt-2">
              <Progress value={94} className="flex-1" />
              <span className="text-xs text-yellow-600">+3.2%</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Efficiency Score
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Model Confidence</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.8%</div>
            <div className="flex items-center space-x-2 mt-2">
              <Progress value={92.8} className="flex-1" />
              <span className="text-xs text-green-600">+1.4%</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Prediction Certainty
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="agents">Agent Comparison</TabsTrigger>
          <TabsTrigger value="performance">Performance Radar</TabsTrigger>
          <TabsTrigger value="realtime">Real-time Monitoring</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* AI Metrics Trend */}
            <Card>
              <CardHeader>
                <CardTitle>AI Performance Trends</CardTitle>
                <CardDescription>
                  Key metrics evolution over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={aiMetricsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="accuracy" stroke="#22c55e" strokeWidth={2} name="Accuracy %" />
                    <Line type="monotone" dataKey="efficiency" stroke="#3b82f6" strokeWidth={2} name="Efficiency %" />
                    <Line type="monotone" dataKey="satisfaction" stroke="#f59e0b" strokeWidth={2} name="Satisfaction" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Conversation Flow Success */}
            <Card>
              <CardHeader>
                <CardTitle>Conversation Flow Analysis</CardTitle>
                <CardDescription>
                  Success rates at each conversation stage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={conversationFlowData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" domain={[0, 100]} />
                    <YAxis dataKey="step" type="category" width={120} />
                    <Tooltip formatter={(value: any, name: string) => [`${value}%`, 'Success Rate']} />
                    <Bar dataKey="success" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Response Time Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Response Time Distribution</CardTitle>
              <CardDescription>
                AI response time patterns throughout the day
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={aiMetricsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value: any) => [`${value}s`, 'Response Time']} />
                  <Area type="monotone" dataKey="responseTime" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="agents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Agent Performance Comparison</CardTitle>
              <CardDescription>
                Detailed comparison of all AI agents in the system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Agent</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Accuracy</TableHead>
                    <TableHead>Response Time</TableHead>
                    <TableHead>Calls Handled</TableHead>
                    <TableHead>Success Rate</TableHead>
                    <TableHead>Satisfaction</TableHead>
                    <TableHead>Uptime</TableHead>
                    <TableHead>Last Update</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {aiAgentComparison.map((agent) => (
                    <TableRow key={agent.agent}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <Brain className="h-4 w-4" />
                          </div>
                          <span className="font-medium">{agent.agent}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            agent.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : agent.status === "Training"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                          }
                        >
                          {agent.status === "Active" && <CheckCircle className="mr-1 h-3 w-3" />}
                          {agent.status === "Training" && <Activity className="mr-1 h-3 w-3" />}
                          {agent.status === "Maintenance" && <AlertTriangle className="mr-1 h-3 w-3" />}
                          {agent.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={agent.accuracy} className="w-16" />
                          <span className="text-sm">{agent.accuracy}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{formatTime(agent.responseTime)}</TableCell>
                      <TableCell>{agent.callsHandled.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={agent.successRate} className="w-16" />
                          <span className="text-sm">{agent.successRate}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <span>{agent.customerSatisfaction}</span>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`text-xs ${i < Math.round(agent.customerSatisfaction) ? 'text-yellow-400' : 'text-gray-300'}`}>
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={agent.uptime} className="w-16" />
                          <span className="text-sm">{agent.uptime}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {agent.lastUpdate}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Radar Analysis</CardTitle>
              <CardDescription>
                Multi-dimensional performance comparison across key metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={performanceRadarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar name="Current" dataKey="current" stroke="#22c55e" fill="#22c55e" fillOpacity={0.3} strokeWidth={2} />
                  <Radar name="Target" dataKey="target" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} strokeDasharray="5 5" />
                  <Radar name="Baseline" dataKey="baseline" stroke="#6b7280" fill="#6b7280" fillOpacity={0.1} strokeWidth={1} />
                  <Legend />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
                <CardDescription>
                  Key observations and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Accuracy Excellence</p>
                    <p className="text-sm text-muted-foreground">Current accuracy of 96% exceeds target by 1%</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Speed Optimization</p>
                    <p className="text-sm text-muted-foreground">Response time improved by 15% this month</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Adaptability Focus</p>
                    <p className="text-sm text-muted-foreground">Consider training on edge cases to improve adaptability</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Optimization Recommendations</CardTitle>
                <CardDescription>
                  AI model improvement suggestions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Model Fine-tuning</p>
                    <p className="text-sm text-muted-foreground">Schedule training session for Sarah AI v3.3</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <SkipForward className="h-5 w-5 text-orange-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Conversation Flow</p>
                    <p className="text-sm text-muted-foreground">Optimize negotiation phase handling</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Award className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Language Quality</p>
                    <p className="text-sm text-muted-foreground">Maintain current high standards</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="realtime" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Live Accuracy</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">96.8%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">Real-time</span> • Last 15 min
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Calls</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">58</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-blue-600">Processing</span> • 4 agents
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">0.8%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600">Below target</span> • 2 errors/hr
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Real-time Performance Monitor</CardTitle>
              <CardDescription>
                Live performance metrics updated every 15 seconds
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={realTimeMetrics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="accuracy" stroke="#22c55e" strokeWidth={2} name="Accuracy %" />
                  <Line yAxisId="right" type="monotone" dataKey="calls" stroke="#3b82f6" strokeWidth={2} name="Calls/15min" />
                  <Line yAxisId="right" type="monotone" dataKey="errors" stroke="#ef4444" strokeWidth={2} name="Errors" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
