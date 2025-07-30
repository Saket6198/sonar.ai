"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Users,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Filter,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
} from "lucide-react"

interface CustomerGroup {
  id: string
  name: string
  description: string
  criteria: {
    type: "loan_type" | "risk_level" | "payment_status" | "overdue_days" | "loan_amount"
    value: string
    operator: "equals" | "greater_than" | "less_than" | "contains"
  }[]
  customerCount: number
  totalOutstanding: number
  averageRisk: "low" | "medium" | "high"
  color: string
  createdAt: string
}

// Mock data for customer groups
const mockGroups: CustomerGroup[] = [
  {
    id: "1",
    name: "High-Value Mortgages",
    description: "Customers with mortgage loans over $200,000",
    criteria: [
      { type: "loan_type", value: "mortgage", operator: "equals" },
      { type: "loan_amount", value: "200000", operator: "greater_than" }
    ],
    customerCount: 45,
    totalOutstanding: 12500000,
    averageRisk: "low",
    color: "blue",
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    name: "Overdue Accounts",
    description: "Customers with payments overdue by more than 30 days",
    criteria: [
      { type: "overdue_days", value: "30", operator: "greater_than" }
    ],
    customerCount: 12,
    totalOutstanding: 850000,
    averageRisk: "high",
    color: "red",
    createdAt: "2024-01-10"
  },
  {
    id: "3",
    name: "Personal Loan - Medium Risk",
    description: "Personal loan customers with medium risk profile",
    criteria: [
      { type: "loan_type", value: "personal", operator: "equals" },
      { type: "risk_level", value: "medium", operator: "equals" }
    ],
    customerCount: 23,
    totalOutstanding: 690000,
    averageRisk: "medium",
    color: "orange",
    createdAt: "2024-01-08"
  },
  {
    id: "4",
    name: "Current Auto Loans",
    description: "Auto loan customers with current payment status",
    criteria: [
      { type: "loan_type", value: "auto", operator: "equals" },
      { type: "payment_status", value: "current", operator: "equals" }
    ],
    customerCount: 67,
    totalOutstanding: 2100000,
    averageRisk: "low",
    color: "green",
    createdAt: "2024-01-05"
  },
  {
    id: "5",
    name: "Small Business Loans",
    description: "Business loan customers with amounts under $100,000",
    criteria: [
      { type: "loan_type", value: "business", operator: "equals" },
      { type: "loan_amount", value: "100000", operator: "less_than" }
    ],
    customerCount: 18,
    totalOutstanding: 1200000,
    averageRisk: "medium",
    color: "purple",
    createdAt: "2024-01-03"
  }
]

export function CustomerGroups() {
  const [groups, setGroups] = useState<CustomerGroup[]>(mockGroups)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newGroupName, setNewGroupName] = useState("")
  const [newGroupDescription, setNewGroupDescription] = useState("")

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getRiskIcon = (risk: "low" | "medium" | "high") => {
    switch (risk) {
      case "low":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "medium":
        return <TrendingUp className="h-4 w-4 text-orange-500" />
      case "high":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
    }
  }

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950",
      red: "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950",
      orange: "border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-950",
      green: "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950",
      purple: "border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-950",
    }
    return colorMap[color as keyof typeof colorMap] || colorMap.blue
  }

  const handleCreateGroup = () => {
    // This would typically make an API call to create the group
    const newGroup: CustomerGroup = {
      id: String(Date.now()),
      name: newGroupName,
      description: newGroupDescription,
      criteria: [],
      customerCount: 0,
      totalOutstanding: 0,
      averageRisk: "medium",
      color: "blue",
      createdAt: new Date().toISOString().split('T')[0]
    }
    
    setGroups([...groups, newGroup])
    setNewGroupName("")
    setNewGroupDescription("")
    setIsCreateDialogOpen(false)
  }

  const handleDeleteGroup = (groupId: string) => {
    setGroups(groups.filter(group => group.id !== groupId))
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter Groups
          </Button>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Group
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create Customer Group</DialogTitle>
              <DialogDescription>
                Create a new customer group to organize your loan portfolio.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Name
                </Label>
                <Input
                  id="name"
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  className="col-span-3"
                  placeholder="Group name"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  Description
                </Label>
                <Textarea
                  id="description"
                  value={newGroupDescription}
                  onChange={(e) => setNewGroupDescription(e.target.value)}
                  className="col-span-3"
                  placeholder="Group description"
                />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" onClick={handleCreateGroup}>
                Create Group
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Group Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Groups</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{groups.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {groups.reduce((sum, group) => sum + group.customerCount, 0)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Outstanding</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(groups.reduce((sum, group) => sum + group.totalOutstanding, 0))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk Groups</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {groups.filter(group => group.averageRisk === "high").length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Groups Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <Card key={group.id} className={getColorClasses(group.color)}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-base">{group.name}</CardTitle>
                <CardDescription>{group.description}</CardDescription>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 p-0">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit Group
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Users className="mr-2 h-4 w-4" />
                    View Customers
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="text-red-600"
                    onClick={() => handleDeleteGroup(group.id)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete Group
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Customers</span>
                <span className="font-medium">{group.customerCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Outstanding</span>
                <span className="font-medium">{formatCurrency(group.totalOutstanding)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Average Risk</span>
                <div className="flex items-center space-x-1">
                  {getRiskIcon(group.averageRisk)}
                  <Badge variant={group.averageRisk === "low" ? "default" : group.averageRisk === "medium" ? "secondary" : "destructive"}>
                    {group.averageRisk}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span className="text-sm">{formatDate(group.createdAt)}</span>
              </div>
              <div className="space-y-2">
                <span className="text-sm text-muted-foreground">Criteria:</span>
                <div className="flex flex-wrap gap-1">
                  {group.criteria.length > 0 ? (
                    group.criteria.map((criterion, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {criterion.type.replace('_', ' ')}: {criterion.value}
                      </Badge>
                    ))
                  ) : (
                    <Badge variant="outline" className="text-xs">
                      No criteria set
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
