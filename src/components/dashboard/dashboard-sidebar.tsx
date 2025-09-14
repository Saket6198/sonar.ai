"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Phone,
  Calendar,
  BarChart3,
  Settings,
  Mic,
  PhoneCall,
  UserPlus,
  Clock,
  TrendingUp,
  Database,
  Bot,
  Headphones,
  Activity,
  Bell,
  LogOut,
  PhoneForwarded,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

const navigation = [
  {
    title: "Overview",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    title: "Customer Management",
    icon: Users,
    children: [
      { title: "All Customers", icon: Users, href: "/dashboard/customers" },
      {
        title: "Add Customer",
        icon: UserPlus,
        href: "/dashboard/customers/add",
      },
      {
        title: "Customer Groups",
        icon: Database,
        href: "/dashboard/customers/groups",
      },
    ],
  },
  {
    title: "Call Management",
    icon: Phone,
    children: [
      { title: "Active Calls", icon: PhoneCall, href: "/dashboard/calls" },
      {
        title: "Schedule Call",
        icon: Calendar,
        href: "/dashboard/calls/schedule",
      },
      { title: "Call History", icon: Clock, href: "/dashboard/call-history" },
      {
        title: "Voice Settings",
        icon: Mic,
        href: "/dashboard/calls/voice-settings",
      },
    ],
  },
  {
    title: "Batch Calling",
    icon: PhoneForwarded,
    href: "/dashboard/batch-calls",
  },
  {
    title: "AI Assistant",
    icon: Bot,
    children: [
      {
        title: "AI Performance",
        icon: Activity,
        href: "/dashboard/ai/performance",
      },
      {
        title: "Voice Training",
        icon: Headphones,
        href: "/dashboard/ai/training",
      },
      {
        title: "Conversation Analytics",
        icon: BarChart3,
        href: "/dashboard/ai/analytics",
      },
    ],
  },
  {
    title: "Analytics",
    icon: TrendingUp,
    href: "/dashboard/analytics",
  },
  {
    title: "Notifications",
    icon: Bell,
    href: "/dashboard/notifications",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/dashboard/settings",
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  const handleSignOut = async () => {
    await signOut({ redirectTo: "/login" });
  };

  return (
    <Sidebar className="border-r">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
            <Mic className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Sonar AI</span>
            <span className="text-xs text-muted-foreground">Voice CRM</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <ScrollArea className="flex-1">
          <SidebarMenu>
            {navigation.map((item) => (
              <SidebarMenuItem key={item.title}>
                {item.children ? (
                  <>
                    <SidebarMenuButton className="w-full">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      {item.children.map((child) => (
                        <SidebarMenuSubItem key={child.href}>
                          <SidebarMenuSubButton asChild>
                            <Link
                              href={child.href}
                              className={cn(
                                "flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                                pathname === child.href
                                  ? "bg-secondary text-secondary-foreground"
                                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                              )}
                            >
                              <child.icon className="h-3 w-3" />
                              {child.title}
                            </Link>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </>
                ) : (
                  <SidebarMenuButton asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                        pathname === item.href
                          ? "bg-secondary text-secondary-foreground"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                      )}
                    >
                      <item.icon className="h-4 w-4" />
                      {item.title}
                    </Link>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </ScrollArea>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <Separator className="mb-4" />
        <Button
          onClick={handleSignOut}
          variant="ghost"
          className="w-full justify-start"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
