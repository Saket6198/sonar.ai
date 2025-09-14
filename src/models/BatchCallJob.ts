import mongoose from "mongoose";

const batchCallJobSchema = new mongoose.Schema(
  {
    jobId: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    groupId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CallGroup",
      required: true,
    },
    agentId: {
      type: String,
      required: true,
    },
    agentPhoneNumberId: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "in_progress", "completed", "failed", "cancelled"],
      default: "pending",
    },
    totalCallsScheduled: {
      type: Number,
      default: 0,
    },
    totalCallsDispatched: {
      type: Number,
      default: 0,
    },
    scheduledTimeUnix: {
      type: Number,
      default: null,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    phoneProvider: {
      type: String,
      enum: ["twilio", "sip_trunk"],
      default: "twilio",
    },
    elevenLabsResponse: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const BatchCallJob = mongoose.model("BatchCallJob", batchCallJobSchema);
