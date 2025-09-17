import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import callRecordModel from "@/models/CallRecord";
import { Customer } from "@/models/Customer";
import { record } from "zod";

export async function GET(request: NextRequest, ctx: any) {
  try {
    const { params } = ctx;
    const { userId } = params;
    const phoneNumber = userId.startsWith("+91") ? userId : "+91" + userId;

    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI!);
    }

    const callRecords = await callRecordModel
      .find({ externalNumber: phoneNumber })
      .sort({ createdAt: -1 }) // Sort by latest first
      .lean();

    const customerDetails = await Customer.find({
      phoneNumber: callRecords.map((record) => record.externalNumber),
    })
    console.log(customerDetails);

    if (callRecords.length === 0) {
      return NextResponse.json(
        {
          message: "No call records found for this phone number",
          phoneNumber: phoneNumber,
        },
        { status: 404 }
      );
    }

    const latestRecord = callRecords[0] as any;

    const response = {
      transcriptSummary: latestRecord.transcriptSummary,
      customerDetail: customerDetails, 
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: "Error fetching call records",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
