import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AddCustomerForm } from "@/components/dashboard/add-customer-form"

export default function AddCustomerPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add New Customer</h1>
          <p className="text-muted-foreground">
            Register a new customer for loan tracking and follow-up calls
          </p>
        </div>
        <AddCustomerForm />
      </div>
    </DashboardLayout>
  )
}
