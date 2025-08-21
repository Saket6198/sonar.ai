import { NextResponse } from "next/server";

/**
 * Responds to GET requests for the deprecated upload route with HTTP 410 Gone.
 *
 * Returns a JSON response containing an error message directing clients to use `/api/profile/upload` (folder route) instead.
 *
 * @returns A NextResponse with status 410 and body `{ error: 'Deprecated route, use /api/profile/upload (folder route) instead' }`.
 */
export async function GET() {
  return NextResponse.json({ error: 'Deprecated route, use /api/profile/upload (folder route) instead' }, { status: 410 })
}

/**
 * Responds to POST requests with HTTP 410 Gone and a JSON deprecation error pointing to the folder route.
 *
 * Returns a NextResponse with body `{ error: 'Deprecated route, use /api/profile/upload (folder route) instead' }`
 * and status 410.
 *
 * @returns A NextResponse containing the deprecation error and a 410 status.
 */
export async function POST() {
  return NextResponse.json({ error: 'Deprecated route, use /api/profile/upload (folder route) instead' }, { status: 410 })
}
