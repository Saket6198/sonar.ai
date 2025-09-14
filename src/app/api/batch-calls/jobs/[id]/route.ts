import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import { ObjectId } from "mongodb";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

export async function GET(request: NextRequest, ctx: any) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { params } = ctx;
    const { id } = params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid job ID" }, { status: 400 });
    }

    const client = await clientPromise;
    const col = client.db().collection("batchcalljobs");

    const filter: any = { _id: new ObjectId(id) };
    if (session.user.role !== "superadmin") {
      filter.createdBy = new ObjectId(session.user.id);
    }

    const job = await col.findOne(filter);
    if (!job) {
      return NextResponse.json(
        { error: "Job not found or access denied" },
        { status: 404 }
      );
    }

    try {
      const elevenApiKey = process.env.ELEVEN_API_KEY;
      if (!elevenApiKey) {
        return NextResponse.json(
          { error: "ElevenLabs configuration missing" },
          { status: 500 }
        );
      }

      const elevenLabsClient = new ElevenLabsClient({ apiKey: elevenApiKey });

      const elevenLabsDetails =
        await elevenLabsClient.conversationalAi.batchCalls.get(job.jobId);

      await col.updateOne(
        { _id: new ObjectId(id) },
        {
          $set: {
            status: elevenLabsDetails.status,
            totalCallsScheduled: elevenLabsDetails.totalCallsScheduled,
            totalCallsDispatched: elevenLabsDetails.totalCallsDispatched,
            updatedAt: new Date(),
            elevenLabsDetails: elevenLabsDetails, // Store complete details
          },
        }
      );

      return NextResponse.json({
        id: job._id.toString(),
        jobId: job.jobId,
        name: job.name,
        groupId: job.groupId?.toString(),
        agentId: job.agentId,
        agentPhoneNumberId: job.agentPhoneNumberId,
        createdBy: job.createdBy.toString(),
        createdAt: job.createdAt,
        updatedAt: new Date(),

        status: elevenLabsDetails.status,
        totalCallsScheduled: elevenLabsDetails.totalCallsScheduled,
        totalCallsDispatched: elevenLabsDetails.totalCallsDispatched,
        phoneProvider: elevenLabsDetails.phoneProvider,
        agentName: elevenLabsDetails.agentName,
        createdAtUnix: elevenLabsDetails.createdAtUnix,
        scheduledTimeUnix: elevenLabsDetails.scheduledTimeUnix,
        lastUpdatedAtUnix: elevenLabsDetails.lastUpdatedAtUnix,

        recipients: elevenLabsDetails.recipients || [],

        elevenLabsDetails: elevenLabsDetails,
      });
    } catch (elevenLabsError: any) {
      console.error("ElevenLabs API error:", elevenLabsError);

      return NextResponse.json({
        id: job._id.toString(),
        jobId: job.jobId,
        name: job.name,
        groupId: job.groupId?.toString(),
        agentId: job.agentId,
        agentPhoneNumberId: job.agentPhoneNumberId,
        status: job.status,
        totalCallsScheduled: job.totalCallsScheduled,
        totalCallsDispatched: job.totalCallsDispatched,
        createdBy: job.createdBy.toString(),
        createdAt: job.createdAt,
        updatedAt: job.updatedAt,
        phoneProvider: job.phoneProvider,
        recipients: job.recipients || [],

        elevenLabsError:
          elevenLabsError.message || "Failed to fetch detailed information",
      });
    }
  } catch (error) {
    console.error("GET /api/batch-calls/jobs/[id] error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
