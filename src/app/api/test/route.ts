import { NextResponse } from 'next/server'

/**
 * GET route handler that responds with a simple health-check JSON payload.
 *
 * Returns a JSON HTTP response: `{ message: 'API working', timestamp: <ISO 8601 string> }`.
 * The `timestamp` is generated at request time via `new Date().toISOString()`.
 *
 * @returns A JSON HTTP response indicating the API is reachable and the current timestamp.
 */
export async function GET() {
  return NextResponse.json({ message: 'API working', timestamp: new Date().toISOString() })
}
