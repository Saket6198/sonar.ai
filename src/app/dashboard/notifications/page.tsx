import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { NotificationsList } from "@/components/dashboard/notifications-list"

export default function NotificationsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">
            Stay updated with system alerts, call notifications, and important updates
          </p>
        </div>
        <NotificationsList />
      </div>
    </DashboardLayout>
  )
}
