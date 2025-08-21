import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import InstitutionForm from '@/components/admin/institution-form'
import InstitutionList from '@/components/admin/institution-list'
import UserForm from '@/components/admin/user-form'
import UserList from '@/components/admin/user-list'
import { DashboardLayout } from '@/components/dashboard/dashboard-layout'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

/**
 * Server component for the Admin Console page.
 *
 * Checks authentication and enforces role-based access (only `superadmin` and
 * `institution_admin` are allowed). Unauthenticated users are redirected to
 * `/login`; unauthorized users are redirected to `/dashboard`. When access is
 * permitted, renders the admin UI for managing institutions and users.
 *
 * @returns A React element containing the admin layout, institution and user management forms and lists.
 */
export default async function AdminPage() {
  const session = await auth()
  if (!session) redirect('/login')
  // only superadmin and institution_admin allowed
  if (!['superadmin', 'institution_admin'].includes(session.user.role)) {
    redirect('/dashboard')
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Admin Console</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Manage institutions and users</p>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <InstitutionForm />
            <InstitutionList />
          </div>

          <div className="space-y-4">
            <UserForm />
            <UserList />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
