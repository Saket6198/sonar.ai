"use client"

import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

/**
 * Renders a form to create an institution and handles submission to the server.
 *
 * The component manages local state for `name`, `address`, and a `status` flag
 * ('idle' | 'loading' | 'success' | 'error'). Submitting the form sends a POST
 * request to `/api/admin/institutions` with a JSON body `{ name, address }`.
 * On success the inputs are cleared, `status` is set to `success` and reset to
 * `idle` after 1.5s. On failure `status` becomes `error`. While the request is
 * in progress the submit button is disabled and shows "Creating...". Success
 * and error states are reflected inline as small text indicators.
 *
 * @returns The form UI as a JSX element.
 */
export default function InstitutionForm() {
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/admin/institutions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, address }),
      })
      if (!res.ok) throw new Error('Failed')
      setName('')
      setAddress('')
      setStatus('success')
      // small delay then clear
      setTimeout(()=>setStatus('idle'), 1500)
    } catch (e) {
      console.error(e)
      setStatus('error')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create Institution</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Institution name</Label>
            <Input value={name} onChange={e => setName(e.target.value)} placeholder="Acme Bank" className='mt-2' />
          </div>
          <div>
            <Label>Address</Label>
            <Input value={address} onChange={e => setAddress(e.target.value)} placeholder="123 Main St" className='mt-2'/>
          </div>
          <div className="flex items-center gap-2">
            <Button type="submit" disabled={status==='loading'}>{status==='loading' ? 'Creating...' : 'Create Institution'}</Button>
            {status === 'success' && <div className="text-green-600">Created</div>}
            {status === 'error' && <div className="text-red-600">Error</div>}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
