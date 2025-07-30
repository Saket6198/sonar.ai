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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import {
  Mic,
  Volume2,
  Settings,
  Play,
  Pause,
  RotateCcw,
  Save,
  User,
  Globe,
  Clock,
  MessageSquare,
  Zap,
  Shield,
  TestTube
} from "lucide-react"

interface VoiceSettingsState {
  // Voice Profile
  voiceModel: string
  voiceGender: string
  voiceAccent: string
  speakingRate: number[]
  voicePitch: number[]
  voiceVolume: number[]
  
  // Language & Localization
  primaryLanguage: string
  fallbackLanguage: string
  timeZone: string
  dateFormat: string
  currencyFormat: string
  
  // Conversation Settings
  conversationStyle: string
  maxCallDuration: number[]
  holdMusic: boolean
  backgroundNoise: boolean
  pauseDetection: number[]
  
  // AI Behavior
  empathyLevel: number[]
  assertivenessLevel: number[]
  complianceMode: boolean
  recordingsEnabled: boolean
  transcriptionEnabled: boolean
  
  // Custom Scripts
  greetingScript: string
  closingScript: string
  holdScript: string
  transferScript: string
  
  // Advanced Features
  sentimentAnalysis: boolean
  realTimeCoaching: boolean
  voiceAuthentication: boolean
  multilingual: boolean
}

export function VoiceSettings() {
  const [isLoading, setIsLoading] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  
  const [settings, setSettings] = useState<VoiceSettingsState>({
    // Voice Profile
    voiceModel: "sarah_professional",
    voiceGender: "female",
    voiceAccent: "american",
    speakingRate: [1.0],
    voicePitch: [0.0],
    voiceVolume: [0.8],
    
    // Language & Localization
    primaryLanguage: "en-US",
    fallbackLanguage: "en-US",
    timeZone: "America/New_York",
    dateFormat: "MM/DD/YYYY",
    currencyFormat: "USD",
    
    // Conversation Settings
    conversationStyle: "professional",
    maxCallDuration: [15],
    holdMusic: true,
    backgroundNoise: false,
    pauseDetection: [3],
    
    // AI Behavior
    empathyLevel: [7],
    assertivenessLevel: [6],
    complianceMode: true,
    recordingsEnabled: true,
    transcriptionEnabled: true,
    
    // Custom Scripts
    greetingScript: "Hello, this is {agent_name} from {company_name}. I'm calling regarding your account {account_number}. How are you today?",
    closingScript: "Thank you for your time today, {customer_name}. Is there anything else I can help you with before we end the call?",
    holdScript: "Please hold while I look up that information for you. Thank you for your patience.",
    transferScript: "I'm going to transfer you to a specialist who can better assist you with this matter. Please hold.",
    
    // Advanced Features
    sentimentAnalysis: true,
    realTimeCoaching: false,
    voiceAuthentication: false,
    multilingual: false
  })

  const handleSaveSettings = async () => {
    setIsLoading(true)
    try {
      // Here you would typically make an API call to save voice settings
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      toast.success("Voice settings saved successfully!", {
        description: "Your AI voice configuration has been updated.",
      })
    } catch (error) {
      toast.error("Failed to save voice settings", {
        description: "There was an error saving your settings. Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleTestVoice = () => {
    setIsPlaying(!isPlaying)
    // Simulate voice testing
    if (!isPlaying) {
      toast.info("Playing voice sample...", {
        description: "Testing current voice configuration",
      })
      setTimeout(() => setIsPlaying(false), 3000)
    }
  }

  const handleResetSettings = () => {
    setSettings({
      voiceModel: "sarah_professional",
      voiceGender: "female",
      voiceAccent: "american",
      speakingRate: [1.0],
      voicePitch: [0.0],
      voiceVolume: [0.8],
      primaryLanguage: "en-US",
      fallbackLanguage: "en-US",
      timeZone: "America/New_York",
      dateFormat: "MM/DD/YYYY",
      currencyFormat: "USD",
      conversationStyle: "professional",
      maxCallDuration: [15],
      holdMusic: true,
      backgroundNoise: false,
      pauseDetection: [3],
      empathyLevel: [7],
      assertivenessLevel: [6],
      complianceMode: true,
      recordingsEnabled: true,
      transcriptionEnabled: true,
      greetingScript: "Hello, this is {agent_name} from {company_name}. I'm calling regarding your account {account_number}. How are you today?",
      closingScript: "Thank you for your time today, {customer_name}. Is there anything else I can help you with before we end the call?",
      holdScript: "Please hold while I look up that information for you. Thank you for your patience.",
      transferScript: "I'm going to transfer you to a specialist who can better assist you with this matter. Please hold.",
      sentimentAnalysis: true,
      realTimeCoaching: false,
      voiceAuthentication: false,
      multilingual: false
    })
    toast.success("Settings reset to defaults")
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Voice Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Voice Profile
            </CardTitle>
            <CardDescription>
              Configure the AI voice characteristics and personality
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Voice Model</Label>
              <Select
                value={settings.voiceModel}
                onValueChange={(value) => setSettings({ ...settings, voiceModel: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sarah_professional">Sarah (Professional)</SelectItem>
                  <SelectItem value="alex_friendly">Alex (Friendly)</SelectItem>
                  <SelectItem value="david_authoritative">David (Authoritative)</SelectItem>
                  <SelectItem value="emma_empathetic">Emma (Empathetic)</SelectItem>
                  <SelectItem value="michael_confident">Michael (Confident)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Voice Gender</Label>
                <Select
                  value={settings.voiceGender}
                  onValueChange={(value) => setSettings({ ...settings, voiceGender: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="neutral">Neutral</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Accent</Label>
                <Select
                  value={settings.voiceAccent}
                  onValueChange={(value) => setSettings({ ...settings, voiceAccent: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="american">American</SelectItem>
                    <SelectItem value="british">British</SelectItem>
                    <SelectItem value="australian">Australian</SelectItem>
                    <SelectItem value="canadian">Canadian</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Speaking Rate: {settings.speakingRate[0].toFixed(1)}x</Label>
                <Slider
                  value={settings.speakingRate}
                  onValueChange={(value) => setSettings({ ...settings, speakingRate: value })}
                  max={2.0}
                  min={0.5}
                  step={0.1}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label>Voice Pitch: {settings.voicePitch[0] > 0 ? '+' : ''}{settings.voicePitch[0].toFixed(1)}</Label>
                <Slider
                  value={settings.voicePitch}
                  onValueChange={(value) => setSettings({ ...settings, voicePitch: value })}
                  max={1.0}
                  min={-1.0}
                  step={0.1}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label>Voice Volume: {Math.round(settings.voiceVolume[0] * 100)}%</Label>
                <Slider
                  value={settings.voiceVolume}
                  onValueChange={(value) => setSettings({ ...settings, voiceVolume: value })}
                  max={1.0}
                  min={0.1}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </div>

            <Button onClick={handleTestVoice} className="w-full">
              {isPlaying ? (
                <>
                  <Pause className="mr-2 h-4 w-4" />
                  Stop Test
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Test Voice
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Language & Localization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Language & Localization
            </CardTitle>
            <CardDescription>
              Configure language and regional settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Primary Language</Label>
                <Select
                  value={settings.primaryLanguage}
                  onValueChange={(value) => setSettings({ ...settings, primaryLanguage: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-US">English (US)</SelectItem>
                    <SelectItem value="en-GB">English (UK)</SelectItem>
                    <SelectItem value="es-US">Spanish (US)</SelectItem>
                    <SelectItem value="es-ES">Spanish (Spain)</SelectItem>
                    <SelectItem value="fr-FR">French</SelectItem>
                    <SelectItem value="de-DE">German</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Fallback Language</Label>
                <Select
                  value={settings.fallbackLanguage}
                  onValueChange={(value) => setSettings({ ...settings, fallbackLanguage: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en-US">English (US)</SelectItem>
                    <SelectItem value="es-US">Spanish (US)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Time Zone</Label>
              <Select
                value={settings.timeZone}
                onValueChange={(value) => setSettings({ ...settings, timeZone: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/New_York">Eastern Time</SelectItem>
                  <SelectItem value="America/Chicago">Central Time</SelectItem>
                  <SelectItem value="America/Denver">Mountain Time</SelectItem>
                  <SelectItem value="America/Los_Angeles">Pacific Time</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date Format</Label>
                <Select
                  value={settings.dateFormat}
                  onValueChange={(value) => setSettings({ ...settings, dateFormat: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                    <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                    <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Currency Format</Label>
                <Select
                  value={settings.currencyFormat}
                  onValueChange={(value) => setSettings({ ...settings, currencyFormat: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                    <SelectItem value="GBP">GBP (£)</SelectItem>
                    <SelectItem value="CAD">CAD (C$)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conversation Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              Conversation Settings
            </CardTitle>
            <CardDescription>
              Configure call behavior and conversation flow
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Conversation Style</Label>
              <Select
                value={settings.conversationStyle}
                onValueChange={(value) => setSettings({ ...settings, conversationStyle: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="friendly">Friendly</SelectItem>
                  <SelectItem value="empathetic">Empathetic</SelectItem>
                  <SelectItem value="authoritative">Authoritative</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Max Call Duration: {settings.maxCallDuration[0]} minutes</Label>
              <Slider
                value={settings.maxCallDuration}
                onValueChange={(value) => setSettings({ ...settings, maxCallDuration: value })}
                max={30}
                min={5}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label>Pause Detection: {settings.pauseDetection[0]} seconds</Label>
              <Slider
                value={settings.pauseDetection}
                onValueChange={(value) => setSettings({ ...settings, pauseDetection: value })}
                max={10}
                min={1}
                step={0.5}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Hold Music</Label>
                <p className="text-sm text-muted-foreground">
                  Play music when customer is on hold
                </p>
              </div>
              <Switch
                checked={settings.holdMusic}
                onCheckedChange={(checked) => setSettings({ ...settings, holdMusic: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Background Noise Suppression</Label>
                <p className="text-sm text-muted-foreground">
                  Reduce background noise during calls
                </p>
              </div>
              <Switch
                checked={settings.backgroundNoise}
                onCheckedChange={(checked) => setSettings({ ...settings, backgroundNoise: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* AI Behavior */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              AI Behavior
            </CardTitle>
            <CardDescription>
              Fine-tune AI personality and compliance settings
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Empathy Level: {settings.empathyLevel[0]}/10</Label>
              <Slider
                value={settings.empathyLevel}
                onValueChange={(value) => setSettings({ ...settings, empathyLevel: value })}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label>Assertiveness Level: {settings.assertivenessLevel[0]}/10</Label>
              <Slider
                value={settings.assertivenessLevel}
                onValueChange={(value) => setSettings({ ...settings, assertivenessLevel: value })}
                max={10}
                min={1}
                step={1}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Compliance Mode
                </Label>
                <p className="text-sm text-muted-foreground">
                  Ensure all calls follow regulatory guidelines
                </p>
              </div>
              <Switch
                checked={settings.complianceMode}
                onCheckedChange={(checked) => setSettings({ ...settings, complianceMode: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Call Recordings</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically record all calls
                </p>
              </div>
              <Switch
                checked={settings.recordingsEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, recordingsEnabled: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Live Transcription</Label>
                <p className="text-sm text-muted-foreground">
                  Generate real-time call transcripts
                </p>
              </div>
              <Switch
                checked={settings.transcriptionEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, transcriptionEnabled: checked })}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Custom Scripts - Full Width */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Custom Scripts
          </CardTitle>
          <CardDescription>
            Customize AI conversation scripts for different scenarios
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Greeting Script</Label>
              <Textarea
                value={settings.greetingScript}
                onChange={(e) => setSettings({ ...settings, greetingScript: e.target.value })}
                className="min-h-[80px]"
                placeholder="Enter greeting script..."
              />
            </div>

            <div className="space-y-2">
              <Label>Closing Script</Label>
              <Textarea
                value={settings.closingScript}
                onChange={(e) => setSettings({ ...settings, closingScript: e.target.value })}
                className="min-h-[80px]"
                placeholder="Enter closing script..."
              />
            </div>

            <div className="space-y-2">
              <Label>Hold Script</Label>
              <Textarea
                value={settings.holdScript}
                onChange={(e) => setSettings({ ...settings, holdScript: e.target.value })}
                className="min-h-[80px]"
                placeholder="Enter hold script..."
              />
            </div>

            <div className="space-y-2">
              <Label>Transfer Script</Label>
              <Textarea
                value={settings.transferScript}
                onChange={(e) => setSettings({ ...settings, transferScript: e.target.value })}
                className="min-h-[80px]"
                placeholder="Enter transfer script..."
              />
            </div>
          </div>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">
              <strong>Available Variables:</strong> {"{agent_name}"}, {"{company_name}"}, {"{customer_name}"}, {"{account_number}"}, {"{outstanding_balance}"}, {"{due_date}"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TestTube className="h-5 w-5" />
            Advanced Features
            <Badge variant="secondary">Beta</Badge>
          </CardTitle>
          <CardDescription>
            Experimental AI features and capabilities
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Sentiment Analysis</Label>
                <p className="text-sm text-muted-foreground">
                  Real-time emotion detection
                </p>
              </div>
              <Switch
                checked={settings.sentimentAnalysis}
                onCheckedChange={(checked) => setSettings({ ...settings, sentimentAnalysis: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Real-time Coaching</Label>
                <p className="text-sm text-muted-foreground">
                  Live AI suggestions during calls
                </p>
              </div>
              <Switch
                checked={settings.realTimeCoaching}
                onCheckedChange={(checked) => setSettings({ ...settings, realTimeCoaching: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Voice Authentication</Label>
                <p className="text-sm text-muted-foreground">
                  Verify customer identity by voice
                </p>
              </div>
              <Switch
                checked={settings.voiceAuthentication}
                onCheckedChange={(checked) => setSettings({ ...settings, voiceAuthentication: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Multilingual Support</Label>
                <p className="text-sm text-muted-foreground">
                  Auto-detect and switch languages
                </p>
              </div>
              <Switch
                checked={settings.multilingual}
                onCheckedChange={(checked) => setSettings({ ...settings, multilingual: checked })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-4">
              <Button onClick={handleSaveSettings} disabled={isLoading}>
                <Save className="mr-2 h-4 w-4" />
                {isLoading ? "Saving..." : "Save Settings"}
              </Button>
              <Button variant="outline" onClick={handleResetSettings}>
                <RotateCcw className="mr-2 h-4 w-4" />
                Reset to Defaults
              </Button>
            </div>
            
            <Button variant="outline" onClick={handleTestVoice}>
              <TestTube className="mr-2 h-4 w-4" />
              Run Voice Test
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
