import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default async function Home() {
  const session = await auth()
  
  if (session) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Sonar.AI</h1>
          <p className="text-gray-600 text-lg">AI-powered healthcare management system</p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Get Started</h2>
            <div className="space-y-3">
              <Link href="/login" className="block">
                <Button className="w-full" size="lg">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup" className="block">
                <Button variant="outline" className="w-full" size="lg">
                  Create Account
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="text-sm text-gray-500">
            <p>Secure authentication with NextAuth.js and MongoDB</p>
          </div>
        </div>
      </div>
    </div>
  )
}
