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
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"
import {
  MessageSquare,
  TrendingUp,
  TrendingDown,
  Heart,
  Brain,
  Clock,
  Target,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Download,
  Filter,
  Play,
  Volume2,
  Mic,
  Users,
  BarChart3,
  Zap,
  ThumbsUp,
  ThumbsDown,
  Meh
} from "lucide-react"

// Mock conversation analytics data
const sentimentTrends = [
  { date: "Jan", positive: 68, neutral: 22, negative: 10 },
  { date: "Feb", positive: 72, neutral: 19, negative: 9 },
  { date: "Mar", positive: 75, neutral: 18, negative: 7 },
  { date: "Apr", positive: 78, neutral: 16, negative: 6 },
  { date: "May", positive: 81, neutral: 14, negative: 5 },
  { date: "Jun", positive: 84, neutral: 12, negative: 4 },
]

const conversationFlow = [
  { stage: "Opening", avgDuration: 45, successRate: 98, sentimentScore: 0.7 },
  { stage: "Authentication", avgDuration: 120, successRate: 94, sentimentScore: 0.3 },
  { stage: "Problem Discussion", avgDuration: 280, successRate: 89, sentimentScore: -0.2 },
  { stage: "Solution Proposal", avgDuration: 320, successRate: 85, sentimentScore: 0.1 },
  { stage: "Negotiation", avgDuration: 420, successRate: 78, sentimentScore: -0.4 },
  { stage: "Agreement", avgDuration: 180, successRate: 82, sentimentScore: 0.6 },
  { stage: "Closing", avgDuration: 90, successRate: 91, sentimentScore: 0.8 },
]

const emotionalInsights = [
  { emotion: "Frustration", percentage: 28, trend: "down", change: -3.2 },
  { emotion: "Satisfaction", percentage: 42, trend: "up", change: 5.1 },
  { emotion: "Confusion", percentage: 15, trend: "down", change: -1.8 },
  { emotion: "Anger", percentage: 8, trend: "down", change: -2.1 },
  { emotion: "Gratitude", percentage: 7, trend: "up", change: 1.9 },
]

const topConversationPatterns = [
  {
    pattern: "Payment Arrangement Request",
    frequency: 1245,
    avgDuration: "6:32",
    successRate: 78,
    sentiment: 0.3,
    keywords: ["payment plan", "installment", "budget", "difficult"]
  },
  {
    pattern: "Dispute Resolution",
    frequency: 856,
    avgDuration: "8:45",
    successRate: 65,
    sentiment: -0.2,
    keywords: ["mistake", "wrong", "dispute", "error"]
  },
  {
    pattern: "Account Information Update",
    frequency: 634,
    avgDuration: "4:18",
    successRate: 92,
    sentiment: 0.6,
    keywords: ["address", "phone", "update", "change"]
  },
  {
    pattern: "Hardship Application",
    frequency: 423,
    avgDuration: "12:15",
    successRate: 89,
    sentiment: 0.1,
    keywords: ["hardship", "unemployed", "medical", "emergency"]
  },
  {
    pattern: "Full Payment Commitment",
    frequency: 312,
    avgDuration: "3:42",
    successRate: 94,
    sentiment: 0.8,
    keywords: ["pay in full", "complete", "settled", "cleared"]
  },
]

const callQualityMetrics = [
  { metric: "Clarity", score: 92, target: 90 },
  { metric: "Empathy", score: 88, target: 85 },
  { metric: "Effectiveness", score: 85, target: 80 },
  { metric: "Professionalism", score: 94, target: 90 },
  { metric: "Problem Resolution", score: 81, target: 75 },
  { metric: "Customer Satisfaction", score: 87, target: 85 },
]

const languageAnalysis = [
  { category: "Positive Language", usage: 68, effectiveness: 89 },
  { category: "Empathetic Phrases", usage: 45, effectiveness: 92 },
  { category: "Solution-Oriented", usage: 72, effectiveness: 85 },
  { category: "Professional Tone", usage: 91, effectiveness: 88 },
  { category: "Active Listening", usage: 38, effectiveness: 94 },
  { category: "Reassurance", usage: 56, effectiveness: 87 },
]

const conversationOutcomes = [
  { outcome: "Payment Arranged", value: 34, color: "#22c55e" },
  { outcome: "Follow-up Scheduled", value: 28, color: "#3b82f6" },
  { outcome: "Information Updated", value: 18, color: "#f59e0b" },
  { outcome: "Escalated", value: 12, color: "#ef4444" },
  { outcome: "No Resolution", value: 8, color: "#6b7280" },
]

export function ConversationAnalyticsDashboard() {
  const [timeframe, setTimeframe] = useState("month")
  const [selectedPattern, setSelectedPattern] = useState("all")
  const [sentimentFilter, setSentimentFilter] = useState("all")

  const getSentimentColor = (score: number) => {
    if (score > 0.3) return "text-green-600"
    if (score < -0.3) return "text-red-600"
    return "text-yellow-600"
  }

  const getSentimentLabel = (score: number) => {
    if (score > 0.3) return "Positive"
    if (score < -0.3) return "Negative"
    return "Neutral"
  }

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="day">Last 24 Hours</SelectItem>
              <SelectItem value="week">Last 7 Days</SelectItem>
              <SelectItem value="month">Last 30 Days</SelectItem>
              <SelectItem value="quarter">Last 3 Months</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sentiment</SelectItem>
              <SelectItem value="positive">Positive</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="negative">Negative</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Advanced Filter
          </Button>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Sentiment Score</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+0.42</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+0.08</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolution Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">82.4%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+4.2%</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Call Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7:23</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-red-600">+18s</span> from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87.8</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.1</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sentiment" className="space-y-4">
        <TabsList>
          <TabsTrigger value="sentiment">Sentiment Analysis</TabsTrigger>
          <TabsTrigger value="patterns">Conversation Patterns</TabsTrigger>
          <TabsTrigger value="quality">Quality Metrics</TabsTrigger>
          <TabsTrigger value="language">Language Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="sentiment" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Sentiment Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Sentiment Trends</CardTitle>
                <CardDescription>
                  Customer sentiment distribution over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={sentimentTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="positive" stackId="1" stroke="#22c55e" fill="#22c55e" />
                    <Area type="monotone" dataKey="neutral" stackId="1" stroke="#f59e0b" fill="#f59e0b" />
                    <Area type="monotone" dataKey="negative" stackId="1" stroke="#ef4444" fill="#ef4444" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Conversation Outcomes */}
            <Card>
              <CardHeader>
                <CardTitle>Conversation Outcomes</CardTitle>
                <CardDescription>
                  Distribution of conversation results
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={conversationOutcomes}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                    >
                      {conversationOutcomes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Emotional Insights */}
          <Card>
            <CardHeader>
              <CardTitle>Emotional Insights</CardTitle>
              <CardDescription>
                Detected emotions and their trends in customer conversations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emotionalInsights.map((emotion, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        {emotion.emotion === "Satisfaction" && <ThumbsUp className="h-4 w-4 text-green-500" />}
                        {emotion.emotion === "Frustration" && <ThumbsDown className="h-4 w-4 text-red-500" />}
                        {emotion.emotion === "Confusion" && <Meh className="h-4 w-4 text-yellow-500" />}
                        {emotion.emotion === "Anger" && <AlertTriangle className="h-4 w-4 text-red-600" />}
                        {emotion.emotion === "Gratitude" && <Heart className="h-4 w-4 text-pink-500" />}
                        <span className="font-medium">{emotion.emotion}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <Progress value={emotion.percentage} className="w-24" />
                        <span className="text-sm font-medium w-8">{emotion.percentage}%</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        {emotion.trend === "up" ? (
                          <TrendingUp className="h-4 w-4 text-green-500" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500" />
                        )}
                        <span className={`text-sm ${emotion.trend === "up" ? "text-green-600" : "text-red-600"}`}>
                          {emotion.change > 0 ? "+" : ""}{emotion.change}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Conversation Flow Sentiment */}
          <Card>
            <CardHeader>
              <CardTitle>Sentiment by Conversation Stage</CardTitle>
              <CardDescription>
                How customer sentiment changes throughout the conversation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={conversationFlow}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="stage" angle={-45} textAnchor="end" height={80} />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" domain={[-1, 1]} />
                  <Tooltip />
                  <Legend />
                  <Bar yAxisId="left" dataKey="successRate" fill="#3b82f6" name="Success Rate %" />
                  <Line yAxisId="right" type="monotone" dataKey="sentimentScore" stroke="#22c55e" strokeWidth={3} name="Sentiment Score" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Conversation Patterns</CardTitle>
              <CardDescription>
                Most common conversation themes and their performance metrics
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Pattern</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Avg Duration</TableHead>
                    <TableHead>Success Rate</TableHead>
                    <TableHead>Sentiment</TableHead>
                    <TableHead>Key Phrases</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {topConversationPatterns.map((pattern, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="font-medium">{pattern.pattern}</div>
                      </TableCell>
                      <TableCell>{pattern.frequency.toLocaleString()}</TableCell>
                      <TableCell>{pattern.avgDuration}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={pattern.successRate} className="w-16" />
                          <span className="text-sm">{pattern.successRate}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            pattern.sentiment > 0.3
                              ? "bg-green-100 text-green-800"
                              : pattern.sentiment < -0.3
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {getSentimentLabel(pattern.sentiment)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {pattern.keywords.slice(0, 3).map((keyword, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                          {pattern.keywords.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{pattern.keywords.length - 3}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Play className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <BarChart3 className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Pattern Frequency Over Time */}
          <Card>
            <CardHeader>
              <CardTitle>Pattern Trends</CardTitle>
              <CardDescription>
                How conversation patterns have evolved over time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sentimentTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="positive" stroke="#22c55e" strokeWidth={2} name="Payment Arrangements" />
                  <Line type="monotone" dataKey="neutral" stroke="#3b82f6" strokeWidth={2} name="Disputes" />
                  <Line type="monotone" dataKey="negative" stroke="#f59e0b" strokeWidth={2} name="Hardship Applications" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quality" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Call Quality Metrics</CardTitle>
                <CardDescription>
                  Quality assessment across different dimensions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {callQualityMetrics.map((metric, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-medium">{metric.metric}</span>
                        <span className="text-sm text-muted-foreground">
                          {metric.score}/{metric.target}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Progress value={metric.score} className="flex-1" />
                        <span className="text-sm w-8">{metric.score}%</span>
                        {metric.score >= metric.target ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-yellow-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quality Score Distribution</CardTitle>
                <CardDescription>
                  Quality scores across all conversations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={callQualityMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="metric" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#22c55e" name="Current Score" />
                    <Bar dataKey="target" fill="#e5e7eb" name="Target" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Quality Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Quality Improvement Trends</CardTitle>
              <CardDescription>
                Quality metrics evolution over the past 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={sentimentTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[80, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="positive" stroke="#22c55e" strokeWidth={2} name="Overall Quality" />
                  <Line type="monotone" dataKey="neutral" stroke="#3b82f6" strokeWidth={2} name="Customer Satisfaction" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="language" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Language Usage Analysis</CardTitle>
              <CardDescription>
                Effectiveness of different language patterns and phrases
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart data={languageAnalysis}>
                  <CartesianGrid />
                  <XAxis dataKey="usage" name="Usage %" />
                  <YAxis dataKey="effectiveness" name="Effectiveness %" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Language Categories" dataKey="effectiveness" fill="#3b82f6" />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Language Effectiveness</CardTitle>
                <CardDescription>
                  How different language styles impact conversation success
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {languageAnalysis.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="font-medium">{item.category}</span>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">Usage:</span>
                          <span className="text-sm font-medium">{item.usage}%</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-muted-foreground">Effectiveness:</span>
                          <span className="text-sm font-medium">{item.effectiveness}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Language Recommendations</CardTitle>
                <CardDescription>
                  Suggestions to improve conversation effectiveness
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Increase Active Listening</p>
                    <p className="text-sm text-muted-foreground">Current usage: 38% | Effectiveness: 94%</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Zap className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Boost Empathetic Phrases</p>
                    <p className="text-sm text-muted-foreground">Current usage: 45% | Effectiveness: 92%</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <p className="font-medium">Maintain Professional Tone</p>
                    <p className="text-sm text-muted-foreground">Currently performing well at 91% usage</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
