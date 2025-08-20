"use client"

import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

export default function UserList() {
  const [items, setItems] = useState<any[]>([])

  async function load() {
    try {
      const res = await fetch('/api/admin/users')
      const data = await res.json()
      setItems(data)
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Users</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map(u => (
            <li key={u._id || u.id} className="p-3 rounded border flex items-center justify-between">
              <div>
                <div className="font-semibold">{u.name} <span className="text-sm text-muted-foreground">({u.role})</span></div>
                <div className="text-sm text-muted-foreground">{u.email}</div>
              </div>
              <div className="text-sm text-muted-foreground">{u.institutionId}</div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
