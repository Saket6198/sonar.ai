"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Phone,
  MoreHorizontal,
  Search,
  Filter,
  Calendar,
  Mail,
  MapPin,
  Edit,
  Trash2,
  PhoneCall
} from "lucide-react"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  company: string
  status: "active" | "inactive" | "prospect"
  lastCall: string | null
  nextCall: string | null
  location: string
  callCount: number
  successRate: number
}

const sampleCustomers: Customer[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    company: "TechCorp Inc.",
    status: "active",
    lastCall: "2024-01-30",
    nextCall: "2024-02-05",
    location: "New York, NY",
    callCount: 12,
    successRate: 85
  },
  {
    id: "2",
    name: "Sarah Johnson",
    email: "sarah@company.com",
    phone: "+1 (555) 987-6543",
    company: "Digital Solutions",
    status: "prospect",
    lastCall: null,
    nextCall: "2024-02-01",
    location: "San Francisco, CA",
    callCount: 0,
    successRate: 0
  },
  {
    id: "3",
    name: "Mike Wilson",
    email: "mike@startup.io",
    phone: "+1 (555) 456-7890",
    company: "StartupX",
    status: "active",
    lastCall: "2024-01-28",
    nextCall: null,
    location: "Austin, TX",
    callCount: 8,
    successRate: 92
  },
  {
    id: "4",
    name: "Emma Brown",
    email: "emma@enterprise.com",
    phone: "+1 (555) 234-5678",
    company: "Enterprise Corp",
    status: "inactive",
    lastCall: "2024-01-15",
    nextCall: null,
    location: "Chicago, IL",
    callCount: 15,
    successRate: 67
  },
  {
    id: "5",
    name: "David Lee",
    email: "david@agency.com",
    phone: "+1 (555) 345-6789",
    company: "Creative Agency",
    status: "active",
    lastCall: "2024-01-29",
    nextCall: "2024-02-03",
    location: "Los Angeles, CA",
    callCount: 6,
    successRate: 78
  }
]

export function CustomerTable() {
  const [customers, setCustomers] = useState<Customer[]>(sampleCustomers)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || customer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: Customer["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-500">Active</Badge>
      case "prospect":
        return <Badge variant="secondary">Prospect</Badge>
      case "inactive":
        return <Badge variant="outline">Inactive</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const handleScheduleCall = (customerId: string) => {
    // Implementation for scheduling a call
    console.log("Schedule call for customer:", customerId)
  }

  const handleEditCustomer = (customerId: string) => {
    // Implementation for editing customer
    console.log("Edit customer:", customerId)
  }

  const handleDeleteCustomer = (customerId: string) => {
    // Implementation for deleting customer
    setCustomers(prev => prev.filter(c => c.id !== customerId))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customer Management</CardTitle>
        <CardDescription>
          Manage your customer database and schedule AI-powered calls
        </CardDescription>
        
        {/* Filters */}
        <div className="flex items-center gap-4 pt-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Status: {statusFilter === "all" ? "All" : statusFilter}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                All Customers
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("active")}>
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("prospect")}>
                Prospects
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter("inactive")}>
                Inactive
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Call</TableHead>
                <TableHead>Next Call</TableHead>
                <TableHead>Success Rate</TableHead>
                <TableHead className="w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium">{customer.name}</span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {customer.location}
                      </span>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {customer.email}
                      </span>
                      <span className="text-sm flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        {customer.phone}
                      </span>
                    </div>
                  </TableCell>
                  
                  <TableCell>{customer.company}</TableCell>
                  
                  <TableCell>{getStatusBadge(customer.status)}</TableCell>
                  
                  <TableCell>
                    {customer.lastCall ? (
                      <span className="text-sm">
                        {new Date(customer.lastCall).toLocaleDateString()}
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">Never</span>
                    )}
                  </TableCell>
                  
                  <TableCell>
                    {customer.nextCall ? (
                      <span className="text-sm">
                        {new Date(customer.nextCall).toLocaleDateString()}
                      </span>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleScheduleCall(customer.id)}
                        className="gap-1"
                      >
                        <Calendar className="h-3 w-3" />
                        Schedule
                      </Button>
                    )}
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{customer.successRate}%</span>
                      <div className="w-12 h-2 bg-muted rounded-full">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${customer.successRate}%` }}
                        />
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => handleScheduleCall(customer.id)}
                        >
                          <PhoneCall className="mr-2 h-4 w-4" />
                          Schedule Call
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleEditCustomer(customer.id)}
                        >
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Customer
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => handleDeleteCustomer(customer.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {filteredCustomers.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No customers found matching your criteria.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
