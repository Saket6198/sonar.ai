"use client"

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import Link from 'next/link'

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().optional(),
  email: z.string().email().optional(),
  institutionId: z.string().optional(),
  phone: z.string().min(1),
  accountNumber: z.string().optional(),
  loanType: z.string().optional(),
  loanAmount: z.any().optional(),
  interestRate: z.any().optional(),
  loanTerm: z.any().optional(),
  monthlyPayment: z.any().optional(),
  startDate: z.string().optional(),
  riskLevel: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  notes: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

/**
 * Client-side form component for editing an existing customer.
 *
 * Renders a validated, pre-filled form for the customer identified by `id`, loads available institutions for the optional institution selector, and submits updates via a PUT request. On mount the component fetches the customer's data and populates form fields (splitting a full name into `firstName` / `lastName`, formatting `startDate`, mapping `remarks` → `notes`). On submit it normalizes the institution sentinel value and parses numeric fields before sending the request; on success it navigates to the customers list and shows a success toast, on failure it shows an error toast.
 *
 * @param id - The customer ID to load and edit.
 * @returns A JSX element containing the edit form.
 */
export default function EditCustomerForm({ id }: { id: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [institutions, setInstitutions] = useState<any[]>([])

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      accountNumber: '',
      loanType: '',
      loanAmount: '',
      interestRate: '',
      loanTerm: '',
      monthlyPayment: '',
      startDate: '',
      riskLevel: '',
      address: '',
      city: '',
      state: '',
      zipCode: '',
      notes: '',
    }
  })

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch(`/api/customers/${id}`)
      .then(r => r.json())
      .then((data) => {
        if (!mounted) return
        if (data && !data.error) {
          // map incoming to form fields
          const parts = data.name ? String(data.name).split(' ') : ['','']
          form.reset({
            firstName: parts[0] || '',
            lastName: parts.slice(1).join(' ') || '',
            email: data.email || '',
            institutionId: data.institutionId ?? '__none',
            phone: data.phone || '',
            accountNumber: data.accountNumber || '',
            loanType: data.loanType || '',
            loanAmount: data.loanAmount || '',
            interestRate: data.interestRate || '',
            loanTerm: data.loanTerm || '',
            monthlyPayment: data.monthlyPayment || '',
            startDate: data.startDate ? new Date(data.startDate).toISOString().split('T')[0] : '',
            riskLevel: data.riskLevel || '',
            address: data.address || '',
            city: data.city || '',
            state: data.state || '',
            zipCode: data.zipCode || '',
            notes: data.remarks || '',
          })
        } else {
          toast.error('Failed to load customer')
        }
      })
      .catch((err) => console.error('load customer', err))
      .finally(() => mounted && setLoading(false))

    return () => { mounted = false }
  }, [id])

  useEffect(() => {
    fetch('/api/admin/institutions')
      .then(r => r.json())
      .then((data) => setInstitutions(Array.isArray(data) ? data : []))
      .catch(() => setInstitutions([]))
  }, [])

  async function onSubmit(values: FormValues) {
    setSaving(true)
    try {
  const payload: any = { ...values }
  // normalize institution sentinel
  if (payload.institutionId === '__none') payload.institutionId = undefined
  // parse numeric fields
  if (payload.loanAmount !== undefined && payload.loanAmount !== '') payload.loanAmount = Number(payload.loanAmount)
  if (payload.interestRate !== undefined && payload.interestRate !== '') payload.interestRate = Number(payload.interestRate)
  if (payload.loanTerm !== undefined && payload.loanTerm !== '') payload.loanTerm = Number(payload.loanTerm)
  if (payload.monthlyPayment !== undefined && payload.monthlyPayment !== '') payload.monthlyPayment = Number(payload.monthlyPayment)
      const res = await fetch(`/api/customers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || 'Failed to update')
      toast.success('Customer updated')
      router.push('/dashboard/customers')
    } catch (err: any) {
      console.error(err)
      toast.error(err?.message || 'Update failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Edit Customer</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="institutionId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Institution (optional)</FormLabel>
                      <FormControl>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select institution (for superadmin)" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="__none">-- None --</SelectItem>
                            {institutions.map(it => (
                              <SelectItem key={it.id} value={it.id}>{it.name}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Loan details */}
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="accountNumber" render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Number</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="loanType" render={({ field }) => (
                <FormItem>
                  <FormLabel>Loan Type</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select loan type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="personal">Personal Loan</SelectItem>
                        <SelectItem value="mortgage">Mortgage</SelectItem>
                        <SelectItem value="auto">Auto Loan</SelectItem>
                        <SelectItem value="business">Business Loan</SelectItem>
                        <SelectItem value="credit-card">Credit Card</SelectItem>
                        <SelectItem value="student">Student Loan</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <FormField control={form.control} name="loanAmount" render={({ field }) => (
                <FormItem>
                  <FormLabel>Loan Amount</FormLabel>
                  <FormControl><Input type="number" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="interestRate" render={({ field }) => (
                <FormItem>
                  <FormLabel>Interest Rate (%)</FormLabel>
                  <FormControl><Input type="number" step="0.01" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="loanTerm" render={({ field }) => (
                <FormItem>
                  <FormLabel>Loan Term (months)</FormLabel>
                  <FormControl><Input type="number" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="monthlyPayment" render={({ field }) => (
                <FormItem>
                  <FormLabel>Monthly Payment</FormLabel>
                  <FormControl><Input type="number" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="startDate" render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Date</FormLabel>
                  <FormControl><Input type="date" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            {/* Risk & Address */}
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="riskLevel" render={({ field }) => (
                <FormItem>
                  <FormLabel>Risk Level</FormLabel>
                  <FormControl>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="address" render={({ field }) => (
                <FormItem>
                  <FormLabel>Address</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <FormField control={form.control} name="city" render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="state" render={({ field }) => (
                <FormItem>
                  <FormLabel>State</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="zipCode" render={({ field }) => (
                <FormItem>
                  <FormLabel>ZIP Code</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>

            <FormField control={form.control} name="notes" render={({ field }) => (
              <FormItem>
                <FormLabel>Notes</FormLabel>
                <FormControl><Textarea {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            {/* more fields can be added similarly; keep it minimal for now */}

            <div className="flex justify-end gap-2">
              <Button variant="outline" asChild>
                <Link href="/dashboard/customers">Cancel</Link>
              </Button>
              <Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}
