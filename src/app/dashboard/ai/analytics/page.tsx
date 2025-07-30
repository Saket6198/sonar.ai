import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ConversationAnalyticsDashboard } from "@/components/dashboard/conversation-analytics-dashboard"

export default function ConversationAnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Conversation Analytics</h1>
          <p className="text-muted-foreground">
            Deep dive into conversation patterns, sentiment analysis, and dialogue optimization
          </p>
        </div>
        <ConversationAnalyticsDashboard />
      </div>
    </DashboardLayout>
  )
}
