"use client"

import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

/**
 * Client-side React component that fetches and renders a list of institutions inside a Card.
 *
 * Fetches institution data from `/api/admin/institutions` when mounted, stores the result in local state,
 * and renders each institution's name (bold), address (muted), and id (muted, right-aligned).
 *
 * The component expects each institution object to include at least `id`, `name`, and `address`.
 * Fetch errors are logged to the console; there is no built-in loading indicator or user-facing error UI.
 *
 * @returns The institution list rendered as JSX.
 */
export default function InstitutionList() {
  const [items, setItems] = useState<any[]>([])

  async function load() {
    try {
      const res = await fetch('/api/admin/institutions')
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
        <CardTitle>Institutions</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {items.map(i => (
            <li key={i.id} className="flex items-center justify-between p-3 rounded border">
              <div>
                <div className="font-semibold">{i.name}</div>
                <div className="text-sm text-muted-foreground">{i.address}</div>
              </div>
              <div className="text-sm text-muted-foreground">{i.id}</div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
