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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"
import {
  Mic,
  Play,
  Pause,
  Square,
  Volume2,
  VolumeX,
  Upload,
  Download,
  Brain,
  Zap,
  Clock,
  Target,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Plus,
  Settings,
  Headphones,
  Cpu,
  Database
} from "lucide-react"

// Mock training data
const trainingModels = [
  {
    id: "model-1",
    name: "Sarah AI v3.2",
    status: "Training",
    progress: 78,
    accuracy: 94.2,
    voiceClarity: 96,
    emotionalRange: 88,
    lastTrained: "2 hours ago",
    trainingTime: "4h 32m",
    datasetSize: "15,420 samples"
  },
  {
    id: "model-2",
    name: "Alex AI v3.1",
    status: "Active",
    progress: 100,
    accuracy: 91.8,
    voiceClarity: 93,
    emotionalRange: 85,
    lastTrained: "1 day ago",
    trainingTime: "6h 18m",
    datasetSize: "12,890 samples"
  },
  {
    id: "model-3",
    name: "David AI v3.2",
    status: "Pending",
    progress: 0,
    accuracy: 89.5,
    voiceClarity: 91,
    emotionalRange: 82,
    lastTrained: "3 days ago",
    trainingTime: "5h 45m",
    datasetSize: "18,230 samples"
  },
  {
    id: "model-4",
    name: "Emma AI v3.0",
    status: "Failed",
    progress: 45,
    accuracy: 87.2,
    voiceClarity: 89,
    emotionalRange: 79,
    lastTrained: "5 days ago",
    trainingTime: "2h 15m",
    datasetSize: "9,340 samples"
  },
]

const trainingMetrics = [
  { epoch: 1, accuracy: 72, loss: 0.8, validation: 69 },
  { epoch: 2, accuracy: 78, loss: 0.65, validation: 75 },
  { epoch: 3, accuracy: 84, loss: 0.52, validation: 81 },
  { epoch: 4, accuracy: 88, loss: 0.43, validation: 85 },
  { epoch: 5, accuracy: 91, loss: 0.37, validation: 88 },
  { epoch: 6, accuracy: 93, loss: 0.32, validation: 90 },
  { epoch: 7, accuracy: 94, loss: 0.29, validation: 92 },
  { epoch: 8, accuracy: 95, loss: 0.26, validation: 93 },
]

const voiceParameters = [
  { parameter: "Pitch", value: [125], min: 80, max: 300, unit: "Hz" },
  { parameter: "Speed", value: [1.0], min: 0.5, max: 2.0, unit: "x" },
  { parameter: "Emphasis", value: [0.7], min: 0, max: 1, unit: "" },
  { parameter: "Warmth", value: [0.8], min: 0, max: 1, unit: "" },
  { parameter: "Clarity", value: [0.9], min: 0, max: 1, unit: "" },
  { parameter: "Emotion Range", value: [0.6], min: 0, max: 1, unit: "" },
]

const trainingDatasets = [
  { name: "Banking Conversations", size: "8.2 GB", samples: 15420, quality: 98, type: "Audio + Transcript" },
  { name: "Customer Service Calls", size: "6.1 GB", samples: 12890, quality: 96, type: "Audio + Transcript" },
  { name: "Loan Collection Scripts", size: "4.8 GB", samples: 9340, quality: 97, type: "Audio + Transcript" },
  { name: "Empathy Training Data", size: "3.2 GB", samples: 6750, quality: 94, type: "Emotional Markers" },
  { name: "Multi-language Dataset", size: "12.4 GB", samples: 28430, quality: 92, type: "Multilingual Audio" },
]

export function VoiceTrainingDashboard() {
  const [selectedModel, setSelectedModel] = useState("model-1")
  const [isRecording, setIsRecording] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [trainingDialogOpen, setTrainingDialogOpen] = useState(false)
  const [voiceParams, setVoiceParams] = useState(voiceParameters)

  const handleParameterChange = (index: number, newValue: number[]) => {
    const updatedParams = [...voiceParams]
    updatedParams[index].value = newValue
    setVoiceParams(updatedParams)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Training": return "bg-blue-100 text-blue-800"
      case "Active": return "bg-green-100 text-green-800"
      case "Pending": return "bg-yellow-100 text-yellow-800"
      case "Failed": return "bg-red-100 text-red-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Training": return <Brain className="mr-1 h-3 w-3" />
      case "Active": return <CheckCircle className="mr-1 h-3 w-3" />
      case "Pending": return <Clock className="mr-1 h-3 w-3" />
      case "Failed": return <AlertCircle className="mr-1 h-3 w-3" />
      default: return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Select value={selectedModel} onValueChange={setSelectedModel}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {trainingModels.map((model) => (
                <SelectItem key={model.id} value={model.id}>
                  {model.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Settings className="mr-2 h-4 w-4" />
            Configure
          </Button>
        </div>
        <div className="flex space-x-2">
          <Dialog open={trainingDialogOpen} onOpenChange={setTrainingDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="mr-2 h-4 w-4" />
                New Training
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Start New Training Session</DialogTitle>
                <DialogDescription>
                  Configure and start a new AI voice model training session.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="model-name" className="text-right">
                    Model Name
                  </Label>
                  <Input id="model-name" placeholder="Sarah AI v3.3" className="col-span-3" />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="dataset" className="text-right">
                    Dataset
                  </Label>
                  <Select>
                    <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select training dataset" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="banking">Banking Conversations</SelectItem>
                      <SelectItem value="customer">Customer Service Calls</SelectItem>
                      <SelectItem value="collection">Loan Collection Scripts</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="epochs" className="text-right">
                    Epochs
                  </Label>
                  <Input id="epochs" type="number" placeholder="10" className="col-span-3" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Start Training</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button variant="outline" size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Upload Data
          </Button>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export Model
          </Button>
        </div>
      </div>

      {/* Training Overview Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Models</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <p className="text-xs text-muted-foreground">
              2 training, 1 active, 1 pending
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Accuracy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">93.2%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2.1%</span> from last week
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Training Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4h 32m</div>
            <p className="text-xs text-muted-foreground">
              Current session remaining
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Data Processed</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34.7GB</div>
            <p className="text-xs text-muted-foreground">
              56,730 training samples
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="models" className="space-y-4">
        <TabsList>
          <TabsTrigger value="models">Models</TabsTrigger>
          <TabsTrigger value="training">Training Progress</TabsTrigger>
          <TabsTrigger value="voice">Voice Parameters</TabsTrigger>
          <TabsTrigger value="datasets">Datasets</TabsTrigger>
        </TabsList>

        <TabsContent value="models" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>AI Voice Models</CardTitle>
              <CardDescription>
                Manage and monitor all AI voice training models
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Accuracy</TableHead>
                    <TableHead>Voice Clarity</TableHead>
                    <TableHead>Emotional Range</TableHead>
                    <TableHead>Dataset Size</TableHead>
                    <TableHead>Last Trained</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trainingModels.map((model) => (
                    <TableRow key={model.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <Mic className="h-4 w-4" />
                          </div>
                          <span className="font-medium">{model.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(model.status)}>
                          {getStatusIcon(model.status)}
                          {model.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.progress} className="w-16" />
                          <span className="text-sm">{model.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{model.accuracy}%</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.voiceClarity} className="w-16" />
                          <span className="text-sm">{model.voiceClarity}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={model.emotionalRange} className="w-16" />
                          <span className="text-sm">{model.emotionalRange}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{model.datasetSize}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {model.lastTrained}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Play className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Settings className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="training" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Training Progress</CardTitle>
                <CardDescription>
                  Real-time training metrics for Sarah AI v3.2
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trainingMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="epoch" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="accuracy" stroke="#22c55e" strokeWidth={2} name="Training Accuracy" />
                    <Line type="monotone" dataKey="validation" stroke="#3b82f6" strokeWidth={2} name="Validation Accuracy" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Training Loss</CardTitle>
                <CardDescription>
                  Loss reduction over training epochs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trainingMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="epoch" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="loss" stroke="#ef4444" strokeWidth={2} name="Training Loss" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Current Training Session</CardTitle>
              <CardDescription>
                Sarah AI v3.2 - Epoch 6/10 (78% complete)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Progress</span>
                  <span className="text-sm text-muted-foreground">78%</span>
                </div>
                <Progress value={78} className="w-full" />
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Current Epoch</p>
                    <p className="font-medium">6/10</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Time Remaining</p>
                    <p className="font-medium">1h 23m</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Current Accuracy</p>
                    <p className="font-medium">94.2%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Validation Loss</p>
                    <p className="font-medium">0.32</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Pause className="mr-2 h-4 w-4" />
                    Pause Training
                  </Button>
                  <Button variant="outline" size="sm">
                    <Square className="mr-2 h-4 w-4" />
                    Stop Training
                  </Button>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Restart Epoch
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="voice" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Voice Parameters</CardTitle>
                <CardDescription>
                  Fine-tune voice characteristics for optimal performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {voiceParams.map((param, index) => (
                  <div key={param.parameter} className="space-y-2">
                    <div className="flex justify-between">
                      <Label className="text-sm font-medium">{param.parameter}</Label>
                      <span className="text-sm text-muted-foreground">
                        {param.value[0]}{param.unit}
                      </span>
                    </div>
                    <Slider
                      value={param.value}
                      onValueChange={(newValue) => handleParameterChange(index, newValue)}
                      max={param.max}
                      min={param.min}
                      step={param.unit === "Hz" ? 5 : 0.1}
                      className="w-full"
                    />
                  </div>
                ))}
                <div className="flex space-x-2 pt-4">
                  <Button variant="outline" className="flex-1">
                    Reset to Default
                  </Button>
                  <Button className="flex-1">
                    Apply Changes
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Voice Preview</CardTitle>
                <CardDescription>
                  Test voice parameters with sample phrases
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sample-text">Sample Text</Label>
                  <Textarea
                    id="sample-text"
                    placeholder="Hello, this is Sarah from the loan collection department. I'm calling regarding your account..."
                    className="min-h-[100px]"
                  />
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant={isPlaying ? "default" : "outline"}
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex-1"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="mr-2 h-4 w-4" />
                        Stop Preview
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-4 w-4" />
                        Play Preview
                      </>
                    )}
                  </Button>
                  <Button variant="outline">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  <Label>Voice Recording</Label>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant={isRecording ? "destructive" : "outline"}
                      onClick={() => setIsRecording(!isRecording)}
                      size="sm"
                    >
                      {isRecording ? (
                        <>
                          <Square className="mr-2 h-4 w-4" />
                          Stop Recording
                        </>
                      ) : (
                        <>
                          <Mic className="mr-2 h-4 w-4" />
                          Record Sample
                        </>
                      )}
                    </Button>
                    <div className="flex-1 h-8 bg-muted rounded-md flex items-center px-3">
                      {isRecording ? (
                        <div className="flex space-x-1">
                          <div className="w-1 h-4 bg-red-500 animate-pulse rounded-full"></div>
                          <div className="w-1 h-3 bg-red-400 animate-pulse rounded-full delay-75"></div>
                          <div className="w-1 h-5 bg-red-500 animate-pulse rounded-full delay-150"></div>
                          <div className="w-1 h-2 bg-red-400 animate-pulse rounded-full delay-225"></div>
                        </div>
                      ) : (
                        <span className="text-sm text-muted-foreground">Ready to record</span>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="datasets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Training Datasets</CardTitle>
              <CardDescription>
                Manage training data for voice model development
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Dataset Name</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Samples</TableHead>
                    <TableHead>Quality Score</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {trainingDatasets.map((dataset, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <Database className="h-4 w-4" />
                          </div>
                          <span className="font-medium">{dataset.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{dataset.size}</TableCell>
                      <TableCell>{dataset.samples.toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={dataset.quality} className="w-16" />
                          <span className="text-sm">{dataset.quality}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{dataset.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Play className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Settings className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Dataset Quality Analysis</CardTitle>
                <CardDescription>
                  Quality metrics across all training datasets
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={trainingDatasets}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="quality" fill="#22c55e" name="Quality Score %" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upload New Dataset</CardTitle>
                <CardDescription>
                  Add new training data to improve AI performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="dataset-name">Dataset Name</Label>
                  <Input id="dataset-name" placeholder="Customer Complaints Dataset" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataset-type">Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select dataset type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="audio">Audio + Transcript</SelectItem>
                      <SelectItem value="emotion">Emotional Markers</SelectItem>
                      <SelectItem value="multilingual">Multilingual Audio</SelectItem>
                      <SelectItem value="conversation">Conversation Flow</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-sm text-muted-foreground">
                    Drop files here or click to upload
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Supports .wav, .mp3, .txt, .json files
                  </p>
                </div>
                <Button className="w-full">
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Dataset
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
