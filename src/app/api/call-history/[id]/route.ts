import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import callRecordModel from "@/models/CallRecord";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";

export async function GET(request: NextRequest, ctx: any) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { params } = ctx;
    const { id } = params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid call ID" }, { status: 400 });
    }

    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI!);
    }

    const callRecord = await callRecordModel.findById(id).lean();

    if (!callRecord) {
      return NextResponse.json(
        { error: "Call record not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: (callRecord as any)._id.toString(),
      status: (callRecord as any).status,
      conversationId: (callRecord as any).conversationId,
      agentId: (callRecord as any).agentId,
      direction: (callRecord as any).direction,
      agentNumber: (callRecord as any).agentNumber,
      externalNumber: (callRecord as any).externalNumber,
      callDuration: (callRecord as any).callDurationSecs,
      terminationReason: (callRecord as any).terminationReason,
      summary: (callRecord as any).transcriptSummary,
      title: (callRecord as any).callSummaryTitle,
      transcript: (callRecord as any).transcript || [],
      isBatchCall: (callRecord as any).batchCall,
      createdAt: (callRecord as any).createdAt,
      updatedAt: (callRecord as any).updatedAt,
    });
  } catch (error) {
    console.error("Error fetching call details:", error);
    return NextResponse.json(
      { error: "Failed to fetch call details" },
      { status: 500 }
    );
  }
}
