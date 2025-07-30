import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { ActiveCallsList } from "@/components/dashboard/active-calls-list"

export default function ActiveCallsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Active Calls</h1>
          <p className="text-muted-foreground">
            Monitor ongoing AI-powered customer calls and real-time status
          </p>
        </div>
        <ActiveCallsList />
      </div>
    </DashboardLayout>
  )
}
