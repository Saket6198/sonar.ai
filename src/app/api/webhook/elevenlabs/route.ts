import callRecordModel from "@/models/CallRecord";
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

export async function POST(request: NextRequest) {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI!);
    }

    const body = await request.json();

    const callData = {
      status: body.data.status,
      conversationId: body.data.conversation_id,
      agentId: body.data.agent_id,

      direction: body.data.metadata.phone_call.direction,
      agentNumber: body.data.metadata.phone_call.agent_number,
      externalNumber: body.data.metadata.phone_call.external_number,

      callDurationSecs: body.data.metadata.call_duration_secs,
      batchCall: body.data.metadata.batch_call,
      terminationReason: body.data.metadata.termination_reason,

      transcriptSummary: body.data.analysis.transcript_summary,
      callSummaryTitle: body.data.analysis.call_summary_title,

      transcript: body.data.transcript
        .filter((item: any) => item.message !== null)
        .map((item: any) => ({
          role: item.role,
          message: item.message,
        })),

      createdAt: new Date(),
    };

    const callRecord = await callRecordModel.create(callData);

    console.log(
      `Call record saved for external number: ${callData.externalNumber}`
    );
    console.log("Call Summary:", callData.callSummaryTitle);
    console.log("Duration:", callData.callDurationSecs, "seconds");
    console.log("Termination Reason:", callData.terminationReason);

    return NextResponse.json(
      { message: "Webhook received and data saved successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { message: "Error processing webhook" },
      { status: 500 }
    );
  }
}
