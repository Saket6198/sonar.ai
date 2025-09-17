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

    // Build a list of candidate phone numbers to match customer records.
    // Some records may be stored with or without the +91 prefix, so include both variants.
    const externalNumbers = callRecords
      .map((record) => record.externalNumber)
      .filter(Boolean);
    const candidates = new Set<string>();
    for (const n of externalNumbers) {
      candidates.add(n);
      if (n.startsWith("+91")) candidates.add(n.replace(/^\+91/, ""));
      else candidates.add("+91" + n);
    }

    const customerDetails = await Customer.find({
      phoneNumber: { $in: Array.from(candidates) },
    }).lean();
    console.log("customerDetails", customerDetails);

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

    const customer =
      customerDetails && customerDetails.length > 0
        ? (customerDetails[0] as any)
        : null;

    const response = {
      transcriptSummary: latestRecord.transcriptSummary,
      name: customer?.name ?? null,
      email: customer?.email ?? null,
      address: customer?.address ?? null,
      accountNumber: customer?.accountNumber ?? null,
      loanType: customer?.loanType ?? null,
      // Numeric/optional loan fields: default to null when missing
      loanAmount: customer?.loanAmount ?? null,
      interestRate: customer?.interestRate ?? null,
      startDate: customer?.startDate ?? null,
      monthlyPayment: customer?.monthlyPayment ?? null,
      loanTerm: customer?.loanTerm ?? null,
    };

    console.log(response);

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
