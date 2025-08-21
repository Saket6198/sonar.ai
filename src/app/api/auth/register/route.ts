import { NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import clientPromise from "@/lib/mongodb"
import { auth } from '@/lib/auth'

/**
 * POST handler that creates a new user in the database.
 *
 * Only a signed-in session user with role "superadmin" may use this endpoint.
 * Expects a JSON body with `name`, `email`, `password`, `confirmPassword`, and optional `role`.
 *
 * Validation performed:
 * - All of `name`, `email`, `password`, and `confirmPassword` are required.
 * - `role`, if provided, must be `"user"` or `"admin"`.
 * - `password` and `confirmPassword` must match and be at least 6 characters.
 * - `email` must match a basic email format.
 * - Email must not already exist in the users collection.
 *
 * On success inserts a new user with a hashed password and returns 201 with a message and `userId`.
 *
 * Returns NextResponse with:
 * - 201 and `{ message, userId }` on successful creation.
 * - 400 for validation errors (missing fields, invalid role, password mismatch/too short, invalid email).
 * - 403 when the caller is not an authenticated superadmin.
 * - 409 when a user with the same email already exists.
 * - 500 for unexpected internal errors.
 */
export async function POST(request: NextRequest) {
  // Only allow superadmin to create users via this endpoint.
  const session = await auth()
  if (!session || session.user.role !== 'superadmin') {
    return NextResponse.json({ error: 'Registration is restricted' }, { status: 403 })
  }
  try {
    const { name, email, password, confirmPassword, role } = await request.json()

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      )
    }

    // Validate role
    if (role && !["user", "admin"].includes(role)) {
      return NextResponse.json(
        { error: "Invalid role. Must be 'user' or 'admin'" },
        { status: 400 }
      )
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      )
    }

    const client = await clientPromise
    const users = client.db().collection("users")

    // Check if user already exists
    const existingUser = await users.findOne({ 
      email: email.toLowerCase() 
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists with this email" },
        { status: 409 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const result = await users.insertOne({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role || "user",
      createdAt: new Date(),
      updatedAt: new Date()
    })

    return NextResponse.json(
      { 
        message: "User created successfully",
        userId: result.insertedId 
      },
      { status: 201 }
    )

  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
