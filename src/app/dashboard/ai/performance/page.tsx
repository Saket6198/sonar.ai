import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AIPerformanceDashboard } from "@/components/dashboard/ai-performance-dashboard"

export default function AIPerformancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Performance</h1>
          <p className="text-muted-foreground">
            Monitor and analyze AI agent performance, conversation quality, and optimization insights
          </p>
        </div>
        <AIPerformanceDashboard />
      </div>
    </DashboardLayout>
  )
}
