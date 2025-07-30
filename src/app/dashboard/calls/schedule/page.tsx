import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { CallScheduler } from "@/components/dashboard/call-scheduler"

export default function ScheduleCallPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Schedule Call</h1>
          <p className="text-muted-foreground">
            Schedule AI-powered follow-up calls for loan collection and customer support
          </p>
        </div>
        <CallScheduler />
      </div>
    </DashboardLayout>
  )
}
