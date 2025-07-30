import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { UserSettings } from "@/components/dashboard/user-settings"

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground">
            Configure your application preferences and system settings
          </p>
        </div>
        <UserSettings />
      </div>
    </DashboardLayout>
  )
}
