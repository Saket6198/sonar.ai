"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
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
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { toast } from "sonner"
import {
  Settings,
  Moon,
  Sun,
  Monitor,
  Bell,
  Shield,
  Mic,
  Volume2,
  Lock,
  Key,
  Mail,
  Phone,
  MessageSquare,
  Save,
  RotateCcw,
  Trash2,
  AlertTriangle
} from "lucide-react"

interface SettingsState {
  // Appearance
  theme: string
  fontSize: number[]
  animations: boolean
  
  // Notifications
  emailNotifications: boolean
  pushNotifications: boolean
  smsNotifications: boolean
  notificationSound: boolean
  
  // Voice & AI
  voiceEnabled: boolean
  voiceVolume: number[]
  aiAssistant: boolean
  autoScheduleCalls: boolean
  
  // Privacy & Security
  twoFactorAuth: boolean
  sessionTimeout: string
  dataSharing: boolean
  activityLogging: boolean
  
  // Communication
  defaultCallType: string
  recordCalls: boolean
  callQuality: string
}

export function UserSettings() {
  const { setTheme, theme } = useTheme()
  const [isLoading, setIsLoading] = useState(false)
  
  const [settings, setSettings] = useState<SettingsState>({
    // Appearance
    theme: theme || "system",
    fontSize: [14],
    animations: true,
    
    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    notificationSound: true,
    
    // Voice & AI
    voiceEnabled: true,
    voiceVolume: [75],
    aiAssistant: true,
    autoScheduleCalls: false,
    
    // Privacy & Security
    twoFactorAuth: false,
    sessionTimeout: "8hours",
    dataSharing: false,
    activityLogging: true,
    
    // Communication
    defaultCallType: "payment_reminder",
    recordCalls: true,
    callQuality: "high"
  })

  const handleSaveSettings = async () => {
    setIsLoading(true)
    try {
      // Here you would typically make an API call to save settings
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      toast.success("Settings saved successfully!", {
        description: "Your preferences have been updated.",
      })
    } catch (error) {
      toast.error("Failed to save settings", {
        description: "There was an error saving your settings. Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleResetSettings = () => {
    setSettings({
      theme: "system",
      fontSize: [14],
      animations: true,
      emailNotifications: true,
      pushNotifications: true,
      smsNotifications: false,
      notificationSound: true,
      voiceEnabled: true,
      voiceVolume: [75],
      aiAssistant: true,
      autoScheduleCalls: false,
      twoFactorAuth: false,
      sessionTimeout: "8hours",
      dataSharing: false,
      activityLogging: true,
      defaultCallType: "payment_reminder",
      recordCalls: true,
      callQuality: "high"
    })
    toast.success("Settings reset to defaults")
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Monitor className="h-5 w-5" />
              Appearance
            </CardTitle>
            <CardDescription>
              Customize the look and feel of your dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Theme</Label>
              <Select
                value={settings.theme}
                onValueChange={(value) => {
                  setSettings({ ...settings, theme: value })
                  setTheme(value)
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4" />
                      Light
                    </div>
                  </SelectItem>
                  <SelectItem value="dark">
                    <div className="flex items-center gap-2">
                      <Moon className="h-4 w-4" />
                      Dark
                    </div>
                  </SelectItem>
                  <SelectItem value="system">
                    <div className="flex items-center gap-2">
                      <Monitor className="h-4 w-4" />
                      System
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label>Font Size: {settings.fontSize[0]}px</Label>
              <Slider
                value={settings.fontSize}
                onValueChange={(value) => setSettings({ ...settings, fontSize: value })}
                max={20}
                min={12}
                step={1}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Animations</Label>
                <p className="text-sm text-muted-foreground">
                  Enable smooth transitions and animations
                </p>
              </div>
              <Switch
                checked={settings.animations}
                onCheckedChange={(checked) => setSettings({ ...settings, animations: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>
              Configure how you receive notifications
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Receive updates via email
                </p>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Push Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Browser push notifications
                </p>
              </div>
              <Switch
                checked={settings.pushNotifications}
                onCheckedChange={(checked) => setSettings({ ...settings, pushNotifications: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  SMS Notifications
                </Label>
                <p className="text-sm text-muted-foreground">
                  Text message alerts
                </p>
              </div>
              <Switch
                checked={settings.smsNotifications}
                onCheckedChange={(checked) => setSettings({ ...settings, smsNotifications: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <Volume2 className="h-4 w-4" />
                  Notification Sound
                </Label>
                <p className="text-sm text-muted-foreground">
                  Play sound for notifications
                </p>
              </div>
              <Switch
                checked={settings.notificationSound}
                onCheckedChange={(checked) => setSettings({ ...settings, notificationSound: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Voice & AI Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5" />
              Voice & AI
            </CardTitle>
            <CardDescription>
              Configure voice commands and AI assistant
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Voice Commands</Label>
                <p className="text-sm text-muted-foreground">
                  Enable voice command recognition
                </p>
              </div>
              <Switch
                checked={settings.voiceEnabled}
                onCheckedChange={(checked) => setSettings({ ...settings, voiceEnabled: checked })}
              />
            </div>

            <div className="space-y-2">
              <Label>Voice Volume: {settings.voiceVolume[0]}%</Label>
              <Slider
                value={settings.voiceVolume}
                onValueChange={(value) => setSettings({ ...settings, voiceVolume: value })}
                max={100}
                min={0}
                step={5}
                className="w-full"
                disabled={!settings.voiceEnabled}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>AI Assistant</Label>
                <p className="text-sm text-muted-foreground">
                  Enable AI-powered assistance
                </p>
              </div>
              <Switch
                checked={settings.aiAssistant}
                onCheckedChange={(checked) => setSettings({ ...settings, aiAssistant: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Schedule Calls</Label>
                <p className="text-sm text-muted-foreground">
                  Let AI automatically schedule follow-up calls
                </p>
              </div>
              <Switch
                checked={settings.autoScheduleCalls}
                onCheckedChange={(checked) => setSettings({ ...settings, autoScheduleCalls: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Privacy & Security
            </CardTitle>
            <CardDescription>
              Manage your privacy and security preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="flex items-center gap-2">
                  <Key className="h-4 w-4" />
                  Two-Factor Authentication
                </Label>
                <p className="text-sm text-muted-foreground">
                  Add an extra layer of security
                </p>
              </div>
              <div className="flex items-center gap-2">
                {settings.twoFactorAuth && (
                  <Badge variant="secondary">Enabled</Badge>
                )}
                <Switch
                  checked={settings.twoFactorAuth}
                  onCheckedChange={(checked) => setSettings({ ...settings, twoFactorAuth: checked })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Session Timeout</Label>
              <Select
                value={settings.sessionTimeout}
                onValueChange={(value) => setSettings({ ...settings, sessionTimeout: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1hour">1 Hour</SelectItem>
                  <SelectItem value="4hours">4 Hours</SelectItem>
                  <SelectItem value="8hours">8 Hours</SelectItem>
                  <SelectItem value="24hours">24 Hours</SelectItem>
                  <SelectItem value="never">Never</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Data Sharing</Label>
                <p className="text-sm text-muted-foreground">
                  Share anonymous usage data to improve the service
                </p>
              </div>
              <Switch
                checked={settings.dataSharing}
                onCheckedChange={(checked) => setSettings({ ...settings, dataSharing: checked })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Activity Logging</Label>
                <p className="text-sm text-muted-foreground">
                  Keep logs of your activity for security
                </p>
              </div>
              <Switch
                checked={settings.activityLogging}
                onCheckedChange={(checked) => setSettings({ ...settings, activityLogging: checked })}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Communication Settings - Full Width */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Phone className="h-5 w-5" />
            Communication Settings
          </CardTitle>
          <CardDescription>
            Configure default settings for customer communications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Default Call Type</Label>
              <Select
                value={settings.defaultCallType}
                onValueChange={(value) => setSettings({ ...settings, defaultCallType: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="payment_reminder">Payment Reminder</SelectItem>
                  <SelectItem value="overdue_payment">Overdue Payment</SelectItem>
                  <SelectItem value="loan_inquiry">Loan Inquiry</SelectItem>
                  <SelectItem value="account_query">Account Query</SelectItem>
                  <SelectItem value="document_collection">Document Collection</SelectItem>
                  <SelectItem value="payment_plan">Payment Plan</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Call Quality</Label>
              <Select
                value={settings.callQuality}
                onValueChange={(value) => setSettings({ ...settings, callQuality: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High Quality</SelectItem>
                  <SelectItem value="medium">Medium Quality</SelectItem>
                  <SelectItem value="low">Low Quality (Faster)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Record Calls</Label>
              <p className="text-sm text-muted-foreground">
                Automatically record all customer calls for quality assurance
              </p>
            </div>
            <Switch
              checked={settings.recordCalls}
              onCheckedChange={(checked) => setSettings({ ...settings, recordCalls: checked })}
            />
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
            
            <Button variant="destructive" className="ml-auto">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete Account
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
