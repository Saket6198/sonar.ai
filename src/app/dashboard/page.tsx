import { auth, signOut } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"

export default async function Dashboard() {
  const session = await auth()
  
  if (!session) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600">Welcome back, {session.user?.name || session.user?.email}!</p>
              <div className="mt-2">
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                  session.user?.role === 'admin' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {session.user?.role?.toUpperCase() || 'USER'}
                </span>
              </div>
            </div>
            <form
              action={async () => {
                "use server"
                await signOut({ redirectTo: "/login" })
              }}
            >
              <Button type="submit" variant="outline">
                Sign Out
              </Button>
            </form>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">User Info</h3>
              <p><strong>Name:</strong> {session.user?.name || "Not provided"}</p>
              <p><strong>Email:</strong> {session.user?.email}</p>
              <p><strong>Role:</strong> {session.user?.role || "user"}</p>
              <p><strong>Access Level:</strong> {session.user?.role === 'admin' ? 'Full Access' : 'Standard Access'}</p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-900 mb-2">Quick Stats</h3>
              <p>Session Active</p>
              <p>Authentication: NextAuth.js</p>
              <p>Database: MongoDB</p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-900 mb-2">Actions</h3>
              <p>• View Profile</p>
              <p>• Settings</p>
              <p>• Analytics</p>
              {session.user?.role === 'admin' && (
                <>
                  <p>• User Management</p>
                  <p>• System Settings</p>
                  <p>• Admin Panel</p>
                </>
              )}
            </div>
          </div>
          
          {session.user?.role === 'admin' && (
            <div className="mt-6 bg-red-50 border border-red-200 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-red-900 mb-2">⚠️ Admin Features</h3>
              <p className="text-red-700 mb-4">You have administrator privileges. Use these features carefully.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="text-red-700 border-red-300 hover:bg-red-100">
                  Manage Users
                </Button>
                <Button variant="outline" className="text-red-700 border-red-300 hover:bg-red-100">
                  System Configuration
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
