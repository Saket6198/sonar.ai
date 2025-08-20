"use client"

import { useEffect, useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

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
