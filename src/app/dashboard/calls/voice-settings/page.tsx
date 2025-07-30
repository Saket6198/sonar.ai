import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { VoiceSettings } from "@/components/dashboard/voice-settings"

export default function VoiceSettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Voice Settings</h1>
          <p className="text-muted-foreground">
            Configure AI voice parameters, speech patterns, and conversation settings
          </p>
        </div>
        <VoiceSettings />
      </div>
    </DashboardLayout>
  )
}
