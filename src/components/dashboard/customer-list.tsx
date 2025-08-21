"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Search,
  Filter,
  MoreHorizontal,
  Phone,
  Mail,
  Edit,
  Trash2,
  UserPlus,
} from "lucide-react"
import Link from "next/link"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  accountNumber: string
  loanAmount: number
  outstandingAmount: number
  daysPastDue: number
  lastContactDate: string
  status: "current" | "overdue" | "delinquent" | "default"
  riskLevel: "low" | "medium" | "high"
}

// Mock data for demonstration
const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "John Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    accountNumber: "ACC001",
    loanAmount: 250000,
    outstandingAmount: 180000,
    daysPastDue: 0,
    lastContactDate: "2024-01-28",
    status: "current",
    riskLevel: "low"
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 234-5678",
    accountNumber: "ACC002",
    loanAmount: 150000,
    outstandingAmount: 95000,
    daysPastDue: 15,
    lastContactDate: "2024-01-20",
    status: "overdue",
    riskLevel: "medium"
  },
  {
    id: "3",
    name: "Michael Brown",
    email: "michael.brown@email.com",
    phone: "+1 (555) 345-6789",
    accountNumber: "ACC003",
    loanAmount: 300000,
    outstandingAmount: 275000,
    daysPastDue: 45,
    lastContactDate: "2024-01-10",
    status: "delinquent",
    riskLevel: "high"
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily.davis@email.com",
    phone: "+1 (555) 456-7890",
    accountNumber: "ACC004",
    loanAmount: 100000,
    outstandingAmount: 50000,
    daysPastDue: 0,
    lastContactDate: "2024-01-29",
    status: "current",
    riskLevel: "low"
  },
  {
    id: "5",
    name: "David Wilson",
    email: "david.wilson@email.com",
    phone: "+1 (555) 567-8901",
    accountNumber: "ACC005",
    loanAmount: 200000,
    outstandingAmount: 185000,
    daysPastDue: 90,
    lastContactDate: "2023-12-15",
    status: "default",
    riskLevel: "high"
  }
]

const getStatusBadge = (status: Customer["status"]) => {
  const variants = {
    current: "default",
    overdue: "secondary",
    delinquent: "destructive",
    default: "destructive"
  } as const

  const labels = {
    current: "Current",
    overdue: "Overdue",
    delinquent: "Delinquent",
    default: "Default"
  }

  return (
    <Badge variant={variants[status]}>
      {labels[status]}
    </Badge>
  )
}

const getRiskBadge = (riskLevel: Customer["riskLevel"]) => {
  const variants = {
    low: "default",
    medium: "secondary",
    high: "destructive"
  } as const

  return (
    <Badge variant={variants[riskLevel]}>
      {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)} Risk
    </Badge>
  )
}

/**
 * CustomerList dashboard component.
 *
 * Renders a searchable, filterable customer dashboard for loan accounts. On mount it loads customer data from `/api/customers` (initial UI seeded with in-file mock data), and exposes:
 * - text search across name, email, account number, and phone,
 * - status and risk-level filters with a "clear filters" action,
 * - summary statistics (total/filtered counts, current/overdue/high-risk counts),
 * - a table of customers showing account, loan/outstanding amounts, days past due, status, risk, last contact, and per-row actions (schedule call, send email, edit, delete).
 *
 * The component reflects loading and error states from the data fetch and shows a no-results view when filters produce no matches.
 *
 * @returns The CustomerList React element.
 */
export function CustomerList() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>(mockCustomers)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [riskFilter, setRiskFilter] = useState<string>("all")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('/api/customers')
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return
        setCustomers(data)
        setFilteredCustomers(data)
      })
      .catch((err) => {
        console.error('Failed to load customers', err)
        if (mounted) setError('Failed to load customers')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => { mounted = false }
  }, [])

  useEffect(() => {
    let filtered = customers

    // Apply search filter
    if (searchQuery.trim()) {
      filtered = filtered.filter(customer =>
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.accountNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.phone.includes(searchQuery)
      )
    }

    // Apply status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(customer => customer.status === statusFilter)
    }

    // Apply risk filter
    if (riskFilter !== "all") {
      filtered = filtered.filter(customer => customer.riskLevel === riskFilter)
    }

    setFilteredCustomers(filtered)
  }, [searchQuery, customers, statusFilter, riskFilter])

  const clearFilters = () => {
    setSearchQuery("")
    setStatusFilter("all")
    setRiskFilter("all")
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, email, account, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 w-[350px]"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Status
                {statusFilter !== "all" && (
                  <Badge variant="secondary" className="ml-1">
                    1
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                <div className="flex items-center">
                  All Status
                  {statusFilter === "all" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("current")}>
                <div className="flex items-center">
                  Current
                  {statusFilter === "current" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("overdue")}>
                <div className="flex items-center">
                  Overdue
                  {statusFilter === "overdue" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("delinquent")}>
                <div className="flex items-center">
                  Delinquent
                  {statusFilter === "delinquent" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("default")}>
                <div className="flex items-center">
                  Default
                  {statusFilter === "default" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Risk
                {riskFilter !== "all" && (
                  <Badge variant="secondary" className="ml-1">
                    1
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Filter by Risk Level</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setRiskFilter("all")}>
                <div className="flex items-center">
                  All Risk Levels
                  {riskFilter === "all" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setRiskFilter("low")}>
                <div className="flex items-center">
                  Low Risk
                  {riskFilter === "low" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setRiskFilter("medium")}>
                <div className="flex items-center">
                  Medium Risk
                  {riskFilter === "medium" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setRiskFilter("high")}>
                <div className="flex items-center">
                  High Risk
                  {riskFilter === "high" && <Badge className="ml-2">✓</Badge>}
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {(searchQuery || statusFilter !== "all" || riskFilter !== "all") && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
        <Button asChild>
          <Link href="/dashboard/customers/add">
            <UserPlus className="mr-2 h-4 w-4" />
            Add Customer
          </Link>
        </Button>
      </div>

      {/* Search Results Indicator */}
      {(searchQuery || statusFilter !== "all" || riskFilter !== "all") && (
        <div className="bg-muted/50 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                Showing {filteredCustomers.length} of {customers.length} customers
                {searchQuery && ` matching "${searchQuery}"`}
                {statusFilter !== "all" && ` with status "${statusFilter}"`}
                {riskFilter !== "all" && ` with "${riskFilter}" risk level`}
              </p>
            </div>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear all filters
            </Button>
          </div>
        </div>
      )}

      {/* Customer Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {(searchQuery || statusFilter !== "all" || riskFilter !== "all") ? "Filtered Results" : "Total Customers"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredCustomers.length}</div>
            {(searchQuery || statusFilter !== "all" || riskFilter !== "all") && (
              <p className="text-xs text-muted-foreground">of {customers.length} total</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {filteredCustomers.filter(c => c.status === "current").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {filteredCustomers.filter(c => c.status === "overdue" || c.status === "delinquent").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {filteredCustomers.filter(c => c.riskLevel === "high").length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Table */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Database</CardTitle>
          <CardDescription>
            A list of all customers in your loan portfolio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Loan Amount</TableHead>
                <TableHead>Outstanding</TableHead>
                <TableHead>Days Past Due</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Risk Level</TableHead>
                <TableHead>Last Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12">
                    <div className="text-sm text-muted-foreground">Loading customers…</div>
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12">
                    <div className="text-sm text-destructive">{error}</div>
                  </TableCell>
                </TableRow>
              ) : filteredCustomers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-12">
                    <div className="flex flex-col items-center justify-center space-y-3">
                      <Search className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <h3 className="text-lg font-medium">No customers found</h3>
                        <p className="text-sm text-muted-foreground">
                          {searchQuery 
                            ? `No customers match your search "${searchQuery}"`
                            : "No customers match the selected filters"
                          }
                        </p>
                      </div>
                      {(searchQuery || statusFilter !== "all" || riskFilter !== "all") && (
                        <Button variant="outline" size="sm" onClick={clearFilters}>
                          Clear filters
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{customer.name}</div>
                      <div className="text-sm text-muted-foreground">{customer.email}</div>
                      <div className="text-sm text-muted-foreground">{customer.phone}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-mono text-sm">{customer.accountNumber}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{formatCurrency(customer.loanAmount)}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{formatCurrency(customer.outstandingAmount)}</div>
                  </TableCell>
                  <TableCell>
                    <div className={`font-medium ${customer.daysPastDue > 0 ? 'text-red-600' : 'text-green-600'}`}>
                      {customer.daysPastDue === 0 ? 'Current' : `${customer.daysPastDue} days`}
                    </div>
                  </TableCell>
                  <TableCell>
                    {getStatusBadge(customer.status)}
                  </TableCell>
                  <TableCell>
                    {getRiskBadge(customer.riskLevel)}
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{formatDate(customer.lastContactDate)}</div>
                  </TableCell>
                  <TableCell className="text-right">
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
                          <Phone className="mr-2 h-4 w-4" />
                          Schedule Call
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" />
                          Send Email
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                          <Link href={`/dashboard/customers/${customer.id}/edit`}>
                            <div className="flex items-center gap-2">
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Customer
                            </div>
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete Customer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
