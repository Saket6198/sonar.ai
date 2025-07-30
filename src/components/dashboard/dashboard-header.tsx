"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ModeToggle } from "@/components/ui/mode-toggle"
import {
  Search,
  Bell,
  Settings,
  User,
  LogOut,
  Mic,
  MicOff,
  Activity
} from "lucide-react"
import { useSession, signOut } from "next-auth/react"
import { useState } from "react"
import Link from "next/link"

export function DashboardHeader() {
  const { data: session } = useSession()
  const [isListening, setIsListening] = useState(false)

  const handleSignOut = async () => {
    await signOut({ redirectTo: "/login" })
  }

  const toggleVoiceCommand = () => {
    setIsListening(!isListening)
    // Here you would implement actual voice recognition
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center gap-4 px-6">
        <SidebarTrigger className="-ml-1" />
        
        <div className="flex flex-1 items-center gap-4">
          {/* Search */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search customers, calls, or analytics..."
              className="pl-10"
            />
          </div>

          {/* Voice Command Button */}
          <Button
            variant={isListening ? "default" : "outline"}
            size="sm"
            onClick={toggleVoiceCommand}
            className="gap-2"
          >
            {isListening ? (
              <>
                <Mic className="h-4 w-4 animate-pulse" />
                Listening...
              </>
            ) : (
              <>
                <MicOff className="h-4 w-4" />
                Voice Command
              </>
            )}
          </Button>

          <div className="ml-auto flex items-center gap-4">
            {/* AI Status */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Activity className="h-4 w-4 text-green-500" />
              <span>AI Active</span>
            </div>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative" asChild>
              <Link href="/dashboard/notifications">
                <Bell className="h-4 w-4" />
                <Badge 
                  variant="destructive" 
                  className="absolute -right-1 -top-1 h-4 w-4 p-0 text-xs"
                >
                  3
                </Badge>
              </Link>
            </Button>

            {/* Theme Toggle */}
            <ModeToggle />

            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="" alt={session?.user?.name || ""} />
                    <AvatarFallback>
                      {session?.user?.name?.[0]?.toUpperCase() || 
                       session?.user?.email?.[0]?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {session?.user?.name || "User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {session?.user?.email}
                    </p>
                    <Badge variant="secondary" className="w-fit">
                      {session?.user?.role || "user"}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  )
}
