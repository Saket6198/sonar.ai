"use client"

import React from 'react'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import EditCustomerForm from '@/components/dashboard/edit-customer-form'

/**
 * Page component that renders the Edit Customer screen inside the dashboard layout.
 *
 * This component extracts a customer `id` from Next.js page `props` (supports `params`
 * that may be a promise-like value) and passes it to <EditCustomerForm />.
 *
 * @param props - Next.js page props; may contain `params` or a promise-like `params` object with an `id` property.
 * @returns The Edit Customer page JSX wrapped in the dashboard layout.
 */
export default function EditCustomerPage(props: any) {
  // Next.js may pass `params` as a promise; unwrap safely with React.use()
  // eslint-disable-next-line @typescript-eslint/ban-ts-comment
  // @ts-ignore-next-line
  const params = props?.params
  // @ts-ignore
  const resolved = (React as any).use ? (React as any).use(params) : params
  const id = (resolved as any)?.id

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Edit Customer</h1>
          <p className="text-muted-foreground">Update customer information and loan details</p>
        </div>
        <EditCustomerForm id={id} />
      </div>
    </DashboardLayout>
  )
}
