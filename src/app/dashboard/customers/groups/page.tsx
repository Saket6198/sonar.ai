import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { CustomerGroups } from "@/components/dashboard/customer-groups"

export default function CustomerGroupsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Customer Groups</h1>
          <p className="text-muted-foreground">
            Organize customers by loan type, risk level, or payment status
          </p>
        </div>
        <CustomerGroups />
      </div>
    </DashboardLayout>
  )
}
