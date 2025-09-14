import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function GET() {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await clientPromise;
    const col = client.db().collection("callgroups");

    if (session.user.role === "superadmin") {
      const groups = await col
        .find({ isActive: true })
        .sort({ createdAt: -1 })
        .toArray();
      return NextResponse.json(
        groups.map((group) => ({
          id: group._id.toString(),
          name: group.name,
          description: group.description,
          phoneNumbers: group.phoneNumbers,
          createdAt: group.createdAt,
          createdBy: group.createdBy,
        }))
      );
    }

    // For regular users, only return their groups
    const groups = await col
      .find({
        createdBy: new ObjectId(session.user.id),
        isActive: true,
      })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(
      groups.map((group) => ({
        id: group._id.toString(),
        name: group.name,
        description: group.description,
        phoneNumbers: group.phoneNumbers,
        createdAt: group.createdAt,
      }))
    );
  } catch (error) {
    console.error("GET /api/batch-calls/groups error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, description, phoneNumbers } = body;

    if (!name || !phoneNumbers || !Array.isArray(phoneNumbers)) {
      return NextResponse.json(
        {
          error: "Missing required fields: name and phoneNumbers array",
        },
        { status: 400 }
      );
    }

    const validatedNumbers = phoneNumbers
      .filter(
        (item) =>
          item && typeof item === "object" && item.number && item.number.trim()
      )
      .map((item) => ({
        number: item.number.trim(),
        label: item.label || "",
      }));

    if (validatedNumbers.length === 0) {
      return NextResponse.json(
        {
          error: "At least one valid phone number is required",
        },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const col = client.db().collection("callgroups");

    const newGroup = {
      name: name.trim(),
      description: description?.trim() || "",
      phoneNumbers: validatedNumbers,
      createdBy: new ObjectId(session.user.id),
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await col.insertOne(newGroup);

    return NextResponse.json(
      {
        success: true,
        id: result.insertedId.toString(),
        group: {
          id: result.insertedId.toString(),
          name: newGroup.name,
          description: newGroup.description,
          phoneNumbers: newGroup.phoneNumbers,
          createdAt: newGroup.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/batch-calls/groups error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
