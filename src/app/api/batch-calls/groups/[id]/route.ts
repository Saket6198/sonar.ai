import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import { ObjectId } from "mongodb";

export async function PUT(request: NextRequest, ctx: any) {
  const { params } = ctx;
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, description, phoneNumbers } = body;
    const groupId = params.id;

    if (!ObjectId.isValid(groupId)) {
      return NextResponse.json({ error: "Invalid group ID" }, { status: 400 });
    }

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

    const filter: any = { _id: new ObjectId(groupId) };
    if (session.user.role !== "superadmin") {
      filter.createdBy = new ObjectId(session.user.id);
    }

    const updateData = {
      name: name.trim(),
      description: description?.trim() || "",
      phoneNumbers: validatedNumbers,
      updatedAt: new Date(),
    };

    const result = await col.updateOne(filter, { $set: updateData });

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: "Group not found or access denied" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/batch-calls/groups/[id] error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, ctx: any) {
  const { params } = ctx;
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const groupId = params.id;

    if (!ObjectId.isValid(groupId)) {
      return NextResponse.json({ error: "Invalid group ID" }, { status: 400 });
    }

    const client = await clientPromise;
    const col = client.db().collection("callgroups");

    const filter: any = { _id: new ObjectId(groupId) };
    if (session.user.role !== "superadmin") {
      filter.createdBy = new ObjectId(session.user.id);
    }

    const result = await col.updateOne(filter, {
      $set: {
        isActive: false,
        updatedAt: new Date(),
      },
    });

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: "Group not found or access denied" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/batch-calls/groups/[id] error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
