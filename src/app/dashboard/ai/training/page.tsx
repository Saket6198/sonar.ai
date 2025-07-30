import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { VoiceTrainingDashboard } from "@/components/dashboard/voice-training-dashboard"

export default function VoiceTrainingPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Voice Training</h1>
          <p className="text-muted-foreground">
            Train and fine-tune AI voice models for optimal customer interactions
          </p>
        </div>
        <VoiceTrainingDashboard />
      </div>
    </DashboardLayout>
  )
}
