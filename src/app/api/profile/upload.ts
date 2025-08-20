import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ error: 'Deprecated route, use /api/profile/upload (folder route) instead' }, { status: 410 })
}

export async function POST() {
  return NextResponse.json({ error: 'Deprecated route, use /api/profile/upload (folder route) instead' }, { status: 410 })
}
