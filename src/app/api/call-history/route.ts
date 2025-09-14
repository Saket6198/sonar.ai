import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import callRecordModel from "@/models/CallRecord";
import mongoose from "mongoose";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI!);
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");
    const direction = searchParams.get("direction");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");
    const filter: any = {};

    if (status) filter.status = status;
    if (direction) filter.direction = direction;

    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;

    const [callRecords, totalCount, stats] = await Promise.all([
      callRecordModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .select({
          status: 1,
          conversationId: 1,
          agentId: 1,
          direction: 1,
          agentNumber: 1,
          externalNumber: 1,
          callDurationSecs: 1,
          terminationReason: 1,
          transcriptSummary: 1,
          callSummaryTitle: 1,
          createdAt: 1,
          batchCall: 1,
        })
        .lean(),
      callRecordModel.countDocuments(filter),
      // Calculate statistics
      Promise.all([
        // Total calls
        callRecordModel.countDocuments({}),
        // Completed calls
        callRecordModel.countDocuments({ status: "done" }),
        // Average duration
        callRecordModel.aggregate([
          { $group: { _id: null, avgDuration: { $avg: "$callDurationSecs" } } },
        ]),
        // This month calls
        callRecordModel.countDocuments({
          createdAt: {
            $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
            $lt: new Date(
              new Date().getFullYear(),
              new Date().getMonth() + 1,
              1
            ),
          },
        }),
        callRecordModel.countDocuments({
          createdAt: {
            $gte: new Date(
              new Date().getFullYear(),
              new Date().getMonth() - 1,
              1
            ),
            $lt: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          },
        }),
      ]),
    ]);

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalCount / limit);
    const hasNext = page < totalPages;
    const hasPrev = page > 1;

    // Extract statistics
    const [
      totalCalls,
      completedCalls,
      avgDurationResult,
      thisMonthCalls,
      lastMonthCalls,
    ] = stats;
    const avgDuration = avgDurationResult[0]?.avgDuration || 0;
    const monthlyGrowth =
      lastMonthCalls > 0
        ? Math.round(((thisMonthCalls - lastMonthCalls) / lastMonthCalls) * 100)
        : 0;

    return NextResponse.json({
      calls: callRecords.map((call: any) => ({
        id: call._id.toString(),
        status: call.status,
        conversationId: call.conversationId,
        agentId: call.agentId,
        direction: call.direction,
        agentNumber: call.agentNumber,
        externalNumber: call.externalNumber,
        callDuration: call.callDurationSecs,
        terminationReason: call.terminationReason,
        summary: call.transcriptSummary,
        title: call.callSummaryTitle,
        createdAt: call.createdAt,
        isBatchCall: call.batchCall,
      })),
      pagination: {
        currentPage: page,
        totalPages,
        totalCount,
        hasNext,
        hasPrev,
        limit,
      },
      statistics: {
        totalCalls,
        completedCalls,
        avgDuration: Math.round(avgDuration),
        thisMonthCalls,
        monthlyGrowth,
        successRate:
          totalCalls > 0 ? Math.round((completedCalls / totalCalls) * 100) : 0,
      },
    });
  } catch (error) {
    console.error("Error fetching call history:", error);
    return NextResponse.json(
      { error: "Failed to fetch call history" },
      { status: 500 }
    );
  }
}
