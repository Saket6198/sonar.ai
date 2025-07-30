import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { CustomerList } from "@/components/dashboard/customer-list"

export default function CustomersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">All Customers</h1>
          <p className="text-muted-foreground">
            Manage your customer database and track loan repayment status
          </p>
        </div>
        <CustomerList />
      </div>
    </DashboardLayout>
  )
}
