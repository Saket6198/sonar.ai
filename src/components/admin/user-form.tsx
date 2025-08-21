"use client"

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

/**
 * Form component that creates a new user via the admin API.
 *
 * Renders inputs for email, full name, password/confirm, role, and an optional institution selector.
 * On mount it loads available institutions from GET /api/admin/institutions. Submitting the form sends a
 * POST to /api/admin/users with { email, name, password, confirmPassword, role, institutionId }.
 *
 * The component manages a `status` state with values: 'idle', 'loading', 'success', and 'error'.
 * While submitting the submit button is disabled; on success the form fields are cleared and `status`
 * is set to 'success' (reverting to 'idle' after ~1.5s). Network or non-OK responses set `status` to 'error'.
 *
 * @returns A Card-wrapped form JSX element for creating a user.
 */
export default function UserForm() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [role, setRole] = useState('user')
  const [institutionId, setInstitutionId] = useState('')
  const [institutions, setInstitutions] = useState<any[]>([])
  const [status, setStatus] = useState('idle')

  useEffect(() => { fetch('/api/admin/institutions').then(r=>r.json()).then(setInstitutions).catch(console.error) }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, password, confirmPassword: confirm, role, institutionId }),
      })
      if (!res.ok) throw new Error('Failed')
      setEmail('')
      setName('')
      setPassword('')
      setConfirm('')
      setStatus('success')
      setTimeout(()=>setStatus('idle'), 1500)
    } catch (e) {
      console.error(e)
      setStatus('error')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create User</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <Label>Email</Label>
            <Input value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@company.com" className='mt-2' />
          </div>
          <div>
            <Label>Full name</Label>
            <Input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name"className='mt-2' />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label>Password</Label>
              <Input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password"className='mt-2' />
            </div>
            <div>
              <Label>Confirm Password</Label>
              <Input value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Confirm password" type="password" className='mt-2'/>
            </div>
          </div>
          <div>
            <Label className='mb-2'>Role</Label>
            <select value={role} onChange={e=>setRole(e.target.value)} className="w-full p-2 border rounded-md text-sm">
              <option value="user" >User</option>
              <option value="admin">Admin</option>
              <option value="institution_admin">Institution Admin</option>
            </select>
          </div>
          <div>
            <Label className='mb-2'>Institution (optional)</Label>
            <select value={institutionId} onChange={e=>setInstitutionId(e.target.value)} className="w-full p-2 border rounded-md text-sm">
              <option value="">-- Select Institution (optional) --</option>
              {institutions.map(i=> <option key={i.id} value={i.id}>{i.name}</option>)}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Button type="submit" disabled={status==='loading'}>{status==='loading' ? 'Creating...' : 'Create User'}</Button>
            {status === 'success' && <div className="text-green-600">Created</div>}
            {status === 'error' && <div className="text-red-600">Error</div>}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
