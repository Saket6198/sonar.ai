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
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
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
  Activity,
  Users,
  Phone,
  BarChart3,
  Calendar,
  DollarSign,
  Clock,
  Brain,
  FileText
} from "lucide-react"
import { useSession, signOut } from "next-auth/react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

/**
 * Renders a user avatar that prefers a persisted profile image but falls back to initials.
 *
 * On mount the component attempts to fetch profile data from `/api/profile`; if the response
 * contains a stored `profileImageUrl` it replaces the initial image (derived from
 * `session.user.image`). The fetch is silent on errors and the component avoids updating state
 * after it has unmounted.
 *
 * @param session - Auth session object (expected to contain `session.user.name`, `session.user.email`, and optionally `session.user.image`)
 * @returns A JSX avatar element showing the user's image or a single-letter fallback (name, then email, then 'U').
 */
function HeaderAvatar({ session }: { session: any }) {
  const [img, setImg] = useState<string | undefined>(session?.user?.image || '')
  const [joined, setJoined] = useState<string | undefined>(undefined)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        const res = await fetch('/api/profile')
        if (!res.ok) return
        const json = await res.json()
        const stored = json?.user?.profileImageUrl
  if (mounted && stored) setImg(stored)
  if (mounted && json?.user?.createdAt) setJoined(json.user.createdAt)
      } catch (err) {
        // ignore
      }
    })()
    return () => { mounted = false }
  }, [])

  return (
    <Avatar className="h-8 w-8">
      <AvatarImage src={img || ''} alt={session?.user?.name || ''} />
      <AvatarFallback>
        {session?.user?.name?.[0]?.toUpperCase() || session?.user?.email?.[0]?.toUpperCase() || 'U'}
      </AvatarFallback>
    </Avatar>
  )
}

// Mock search data
const searchData = {
  customers: [
    { id: "1", name: "John Smith", phone: "+1 (555) 123-4567", status: "Active", href: "/dashboard/customers" },
    { id: "2", name: "Sarah Johnson", phone: "+1 (555) 234-5678", status: "Delinquent", href: "/dashboard/customers" },
    { id: "3", name: "Michael Brown", phone: "+1 (555) 345-6789", status: "Current", href: "/dashboard/customers" },
    { id: "4", name: "Emily Davis", phone: "+1 (555) 456-7890", status: "Late", href: "/dashboard/customers" },
    { id: "5", name: "David Wilson", phone: "+1 (555) 567-8901", status: "Active", href: "/dashboard/customers" },
  ],
  calls: [
    { id: "1", customer: "John Smith", date: "2024-07-31", status: "Completed", outcome: "Payment Arranged", href: "/dashboard/calls/history" },
    { id: "2", customer: "Sarah Johnson", date: "2024-07-31", status: "In Progress", outcome: "Negotiating", href: "/dashboard/calls" },
    { id: "3", customer: "Michael Brown", date: "2024-07-30", status: "Scheduled", outcome: "Follow-up", href: "/dashboard/calls/schedule" },
    { id: "4", customer: "Emily Davis", date: "2024-07-30", status: "Completed", outcome: "No Answer", href: "/dashboard/calls/history" },
    { id: "5", customer: "David Wilson", date: "2024-07-29", status: "Completed", outcome: "Payment Received", href: "/dashboard/calls/history" },
  ],
  pages: [
    { id: "1", title: "Customer Management", description: "Manage all customer records", href: "/dashboard/customers", icon: Users },
    { id: "2", title: "Call Management", description: "Handle active and scheduled calls", href: "/dashboard/calls", icon: Phone },
    { id: "3", title: "Analytics Dashboard", description: "View performance metrics", href: "/dashboard/analytics", icon: BarChart3 },
    { id: "4", title: "AI Performance", description: "Monitor AI agent performance", href: "/dashboard/ai/performance", icon: Brain },
    { id: "5", title: "Voice Training", description: "Train AI voice models", href: "/dashboard/ai/training", icon: Mic },
    { id: "6", title: "Conversation Analytics", description: "Analyze conversation patterns", href: "/dashboard/ai/analytics", icon: FileText },
    { id: "7", title: "Schedule Calls", description: "Schedule new customer calls", href: "/dashboard/calls/schedule", icon: Calendar },
    { id: "8", title: "Call History", description: "View past call records", href: "/dashboard/calls/history", icon: Clock },
  ],
  quickActions: [
    { id: "1", title: "Add New Customer", description: "Create a new customer record", href: "/dashboard/customers/add", icon: Users },
    { id: "2", title: "Schedule Call", description: "Schedule a new call", href: "/dashboard/calls/schedule", icon: Calendar },
    { id: "3", title: "View Analytics", description: "Check performance metrics", href: "/dashboard/analytics", icon: BarChart3 },
    { id: "4", title: "AI Settings", description: "Configure AI parameters", href: "/dashboard/ai/training", icon: Brain },
  ]
}

/**
 * Top navigation/header for the dashboard.
 *
 * Renders the main header containing the sidebar trigger, a searchable command dialog with
 * grouped results and recent searches, a voice-search toggle (uses the Web Speech API when available),
 * AI status, notifications, theme toggle, and a user menu including profile, settings, and sign-out.
 *
 * Keyboard shortcuts:
 * - Ctrl/Cmd+K: toggles the search dialog
 * - Escape: closes the search dialog
 *
 * Side effects:
 * - Navigates using the router when a search or menu action is selected.
 * - Calls signOut to log the user out.
 * - Updates local recent search history when selecting searchable items.
 *
 * The component reads session data via useSession to populate user information and avatar.
 */
export function DashboardHeader() {
  const { data: session } = useSession()
  const router = useRouter()
  const [isListening, setIsListening] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [recentSearches, setRecentSearches] = useState<string[]>([
    "Sarah Johnson",
    "Payment arrangements",
    "AI Performance",
    "Active calls"
  ])

  // Keyboard shortcut for search
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen((open) => !open)
      }
      if (e.key === "Escape") {
        setSearchOpen(false)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const handleSignOut = async () => {
    await signOut({ redirectTo: "/login" })
  }

  const toggleVoiceCommand = () => {
    setIsListening(!isListening)
    
    if (!isListening) {
      // Start voice recognition
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
        const recognition = new SpeechRecognition()
        
        recognition.continuous = false
        recognition.interimResults = false
        recognition.lang = 'en-US'
        
        recognition.onstart = () => {
          setIsListening(true)
        }
        
        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          setSearchQuery(transcript)
          setSearchOpen(true)
          setIsListening(false)
        }
        
        recognition.onerror = () => {
          setIsListening(false)
        }
        
        recognition.onend = () => {
          setIsListening(false)
        }
        
        recognition.start()
      } else {
        // Fallback: just open search
        setSearchOpen(true)
        setIsListening(false)
      }
    }
  }

  const handleSearchSelect = (href: string, searchTerm?: string) => {
    setSearchOpen(false)
    
    // Add to recent searches if it's a search term
    if (searchTerm && !recentSearches.includes(searchTerm)) {
      setRecentSearches(prev => [searchTerm, ...prev.slice(0, 3)])
    }
    
    setSearchQuery("")
    router.push(href)
  }

  const handleRecentSearch = (term: string) => {
    setSearchQuery(term)
    // Don't close the dialog, let user see filtered results
  }

  const filteredResults = {
    customers: searchData.customers.filter(customer =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.status.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    calls: searchData.calls.filter(call =>
      call.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.outcome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      call.status.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    pages: searchData.pages.filter(page =>
      page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      page.description.toLowerCase().includes(searchQuery.toLowerCase())
    ),
    quickActions: searchData.quickActions.filter(action =>
      action.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      action.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center gap-4 px-6">
        <SidebarTrigger className="-ml-1" />
        
        <div className="flex flex-1 items-center gap-4">
          {/* Search */}
          <div className="relative w-full max-w-md">
            <Button
              variant="outline"
              className="relative w-full justify-start text-sm text-muted-foreground pl-10 pr-4"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
              Search customers, calls, or analytics...
              <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
                <span className="text-xs">⌘</span>K
              </kbd>
            </Button>
          </div>

          <CommandDialog open={searchOpen} onOpenChange={setSearchOpen}>
            <CommandInput 
              placeholder="Search customers, calls, analytics, and more..." 
              value={searchQuery}
              onValueChange={setSearchQuery}
            />
            <CommandList>
              <CommandEmpty>
                <div className="flex flex-col items-center gap-2 py-6">
                  <Search className="h-8 w-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">No results found.</p>
                  <p className="text-xs text-muted-foreground">Try searching for customers, calls, or pages.</p>
                </div>
              </CommandEmpty>
              
              {filteredResults.customers.length > 0 && (
                <CommandGroup heading="Customers">
                  {filteredResults.customers.map((customer) => (
                    <CommandItem
                      key={customer.id}
                      onSelect={() => handleSearchSelect(customer.href, customer.name)}
                      className="flex items-center gap-3"
                    >
                      <Users className="h-4 w-4" />
                      <div className="flex flex-col">
                        <span className="font-medium">{customer.name}</span>
                        <span className="text-sm text-muted-foreground">
                          {customer.phone} • {customer.status}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              {filteredResults.calls.length > 0 && (
                <CommandGroup heading="Calls">
                  {filteredResults.calls.map((call) => (
                    <CommandItem
                      key={call.id}
                      onSelect={() => handleSearchSelect(call.href, call.customer)}
                      className="flex items-center gap-3"
                    >
                      <Phone className="h-4 w-4" />
                      <div className="flex flex-col">
                        <span className="font-medium">{call.customer}</span>
                        <span className="text-sm text-muted-foreground">
                          {call.date} • {call.status} • {call.outcome}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              {filteredResults.pages.length > 0 && (
                <CommandGroup heading="Pages">
                  {filteredResults.pages.map((page) => (
                    <CommandItem
                      key={page.id}
                      onSelect={() => handleSearchSelect(page.href)}
                      className="flex items-center gap-3"
                    >
                      <page.icon className="h-4 w-4" />
                      <div className="flex flex-col">
                        <span className="font-medium">{page.title}</span>
                        <span className="text-sm text-muted-foreground">
                          {page.description}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              {filteredResults.quickActions.length > 0 && (
                <CommandGroup heading="Quick Actions">
                  {filteredResults.quickActions.map((action) => (
                    <CommandItem
                      key={action.id}
                      onSelect={() => handleSearchSelect(action.href)}
                      className="flex items-center gap-3"
                    >
                      <action.icon className="h-4 w-4" />
                      <div className="flex flex-col">
                        <span className="font-medium">{action.title}</span>
                        <span className="text-sm text-muted-foreground">
                          {action.description}
                        </span>
                      </div>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              {/* Recent searches and default suggestions when no search query */}
              {!searchQuery && (
                <>
                  {recentSearches.length > 0 && (
                    <CommandGroup heading="Recent Searches">
                      {recentSearches.map((term, index) => (
                        <CommandItem
                          key={index}
                          onSelect={() => handleRecentSearch(term)}
                          className="flex items-center gap-3"
                        >
                          <Clock className="h-4 w-4" />
                          <span>{term}</span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  
                  <CommandGroup heading="Quick Navigation">
                    <CommandItem onSelect={() => handleSearchSelect("/dashboard/customers")}>
                      <Users className="mr-2 h-4 w-4" />
                      <span>Customer Management</span>
                    </CommandItem>
                    <CommandItem onSelect={() => handleSearchSelect("/dashboard/calls")}>
                      <Phone className="mr-2 h-4 w-4" />
                      <span>Active Calls</span>
                    </CommandItem>
                    <CommandItem onSelect={() => handleSearchSelect("/dashboard/analytics")}>
                      <BarChart3 className="mr-2 h-4 w-4" />
                      <span>Analytics Dashboard</span>
                    </CommandItem>
                    <CommandItem onSelect={() => handleSearchSelect("/dashboard/ai/performance")}>
                      <Brain className="mr-2 h-4 w-4" />
                      <span>AI Performance</span>
                    </CommandItem>
                  </CommandGroup>
                  
                  <CommandGroup heading="Quick Actions">
                    <CommandItem onSelect={() => handleSearchSelect("/dashboard/customers/add")}>
                      <Users className="mr-2 h-4 w-4" />
                      <span>Add New Customer</span>
                    </CommandItem>
                    <CommandItem onSelect={() => handleSearchSelect("/dashboard/calls/schedule")}>
                      <Calendar className="mr-2 h-4 w-4" />
                      <span>Schedule Call</span>
                    </CommandItem>
                    <CommandItem onSelect={() => handleSearchSelect("/dashboard/ai/training")}>
                      <Mic className="mr-2 h-4 w-4" />
                      <span>Voice Training</span>
                    </CommandItem>
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </CommandDialog>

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
                      <HeaderAvatar session={session} />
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
