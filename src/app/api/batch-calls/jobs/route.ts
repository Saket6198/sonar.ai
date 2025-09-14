import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { auth } from "@/lib/auth";
import { ObjectId } from "mongodb";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

export async function GET() {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const client = await clientPromise;
    const col = client.db().collection("batchcalljobs");

    try {
      const elevenApiKey = process.env.ELEVEN_API_KEY;
      if (elevenApiKey) {
        const elevenLabsClient = new ElevenLabsClient({ apiKey: elevenApiKey });
        const elevenLabsJobs =
          await elevenLabsClient.conversationalAi.batchCalls.list();

        if (elevenLabsJobs.batchCalls) {
          for (const elevenJob of elevenLabsJobs.batchCalls) {
            await col.updateOne(
              { jobId: elevenJob.id },
              {
                $set: {
                  status: elevenJob.status,
                  totalCallsScheduled: elevenJob.totalCallsScheduled,
                  totalCallsDispatched: elevenJob.totalCallsDispatched,
                  updatedAt: new Date(),
                },
              }
            );
          }
        }
      }
    } catch (syncError) {
      console.error("Failed to sync with ElevenLabs:", syncError);
    }

    if (session.user.role === "superadmin") {
      const jobs = await col.find({}).sort({ createdAt: -1 }).toArray();
      return NextResponse.json(
        jobs.map((job) => ({
          id: job._id.toString(),
          jobId: job.jobId,
          name: job.name,
          groupId: job.groupId?.toString(),
          status: job.status,
          totalCallsScheduled: job.totalCallsScheduled,
          totalCallsDispatched: job.totalCallsDispatched,
          createdAt: job.createdAt,
        }))
      );
    }

    const jobs = await col
      .find({
        createdBy: new ObjectId(session.user.id),
      })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(
      jobs.map((job) => ({
        id: job._id.toString(),
        jobId: job.jobId,
        name: job.name,
        groupId: job.groupId?.toString(),
        status: job.status,
        totalCallsScheduled: job.totalCallsScheduled,
        totalCallsDispatched: job.totalCallsDispatched,
        createdAt: job.createdAt,
      }))
    );
  } catch (error) {
    console.error("GET /api/batch-calls/jobs error:", error);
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
    const { groupId, callName } = body;

    if (!groupId || !callName) {
      return NextResponse.json(
        {
          error: "Missing required fields: groupId and callName",
        },
        { status: 400 }
      );
    }

    if (!ObjectId.isValid(groupId)) {
      return NextResponse.json({ error: "Invalid group ID" }, { status: 400 });
    }

    const client = await clientPromise;
    const groupsCol = client.db().collection("callgroups");
    const jobsCol = client.db().collection("batchcalljobs");

    const filter: any = { _id: new ObjectId(groupId), isActive: true };
    if (session.user.role !== "superadmin") {
      filter.createdBy = new ObjectId(session.user.id);
    }

    const group = await groupsCol.findOne(filter);
    if (!group) {
      return NextResponse.json(
        { error: "Group not found or access denied" },
        { status: 404 }
      );
    }

    if (!group.phoneNumbers || group.phoneNumbers.length === 0) {
      return NextResponse.json(
        { error: "Group has no phone numbers" },
        { status: 400 }
      );
    }

    const elevenApiKey = process.env.ELEVEN_API_KEY;
    const agentId = process.env.ELEVEN_AGENT_ID;
    const agentPhoneNumberId = process.env.ELEVEN_PHONE_NUMBER_AGENT_ID;

    if (!elevenApiKey || !agentId || !agentPhoneNumberId) {
      return NextResponse.json(
        {
          error: "ElevenLabs configuration missing",
        },
        { status: 500 }
      );
    }

    const recipients = group.phoneNumbers.map((phoneData: any) => ({
      phoneNumber: phoneData.number,
    }));

    try {
      const elevenLabsClient = new ElevenLabsClient({ apiKey: elevenApiKey });

      const requestPayload = {
        callName: callName,
        agentId: agentId,
        agentPhoneNumberId: agentPhoneNumberId,
        recipients: recipients,
        scheduledTimeUnix: Math.floor(Date.now() / 1000), // Current Unix timestamp for immediate execution
      };
      const elevenLabsResponse =
        await elevenLabsClient.conversationalAi.batchCalls.create(
          requestPayload
        );

      const newJob = {
        jobId: elevenLabsResponse.id,
        name: callName,
        groupId: new ObjectId(groupId),
        agentId: agentId,
        agentPhoneNumberId: agentPhoneNumberId,
        status: elevenLabsResponse.status || "pending",
        totalCallsScheduled:
          elevenLabsResponse.totalCallsScheduled || recipients.length,
        totalCallsDispatched: elevenLabsResponse.totalCallsDispatched || 0,
        createdBy: new ObjectId(session.user.id),
        phoneProvider: elevenLabsResponse.phoneProvider || "twilio",
        elevenLabsResponse: elevenLabsResponse,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await jobsCol.insertOne(newJob);

      return NextResponse.json(
        {
          success: true,
          jobId: elevenLabsResponse.id,
          id: result.insertedId.toString(),
          status: elevenLabsResponse.status,
          totalCallsScheduled:
            elevenLabsResponse.totalCallsScheduled || recipients.length,
          elevenLabsResponse,
        },
        { status: 201 }
      );
    } catch (elevenLabsError: any) {
      return NextResponse.json(
        {
          error: "Failed to create batch call job",
          details: elevenLabsError.message || "Unknown ElevenLabs error",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("POST /api/batch-calls/jobs error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
