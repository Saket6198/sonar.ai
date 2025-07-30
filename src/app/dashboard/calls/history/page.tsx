import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { CallHistory } from "@/components/dashboard/call-history"

export default function CallHistoryPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Call History</h1>
          <p className="text-muted-foreground">
            Review past AI conversations and call outcomes for analytics and follow-up
          </p>
        </div>
        <CallHistory />
      </div>
    </DashboardLayout>
  )
}
