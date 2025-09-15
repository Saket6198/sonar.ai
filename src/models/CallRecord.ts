import mongoose, { Schema } from "mongoose";

const CallRecordSchema: Schema = new Schema(
  {
    status: {
      type: String,
      required: true,
    },
    conversationId: {
      type: String,
      required: true,
      unique: true,
    },
    agentId: {
      type: String,
      required: true,
    },
    direction: {
      type: String,
      required: true,
      enum: ["inbound", "outbound"],
    },
    agentNumber: {
      type: String,
      required: true,
    },
    externalNumber: {
      type: String,
      required: true,
      index: true,
    },
    callDurationSecs: {
      type: Number,
      required: true,
    },
    terminationReason: {
      type: String,
      required: true,
    },
    transcriptSummary: {
      type: String,
      required: true,
    },
    callSummaryTitle: {
      type: String,
      required: true,
    },
    transcript: [
      {
        role: {
          type: String,
          required: true,
          enum: ["agent", "user"],
        },
        message: {
          type: String,
          required: true,
        },
      },
    ],
    batchCall: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

CallRecordSchema.index({ externalNumber: 1, createdAt: -1 });

const callRecordModel =
  mongoose.models.CallRecords ||
  mongoose.model("CallRecords", CallRecordSchema);
export default callRecordModel;
