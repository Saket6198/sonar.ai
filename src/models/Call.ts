import mongoose from 'mongoose';

const callLogSchema = new mongoose.Schema(
    {
        timestamp: { type: Date, default: Date.now },
        event: { type: String },
        details: { type: mongoose.Schema.Types.Mixed },
    },
    { _id: false }
);

const callSchema = new mongoose.Schema(
    {
        callId: {
            type: String,
            required: true,
            unique: true,
        },
        accountNumber: {
            type: String,
            required: true,
        },
        callLogs: {
            type: [callLogSchema],
            default: [],
        },
        callFrom: {
            type: String,
            required: true,
        },
        callTo: {
            type: String,
            required: true,
        },
        phoneNumber: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Customer',
        },
        callDuration: {
            // duration in seconds
            type: String,
            required: true,
            default: 0,
        },
        startTime: {
            type: Date,
        },
        endTime: {
            type: Date,
        },
        status: {
            type: String,
            required: true,
            enum: ['scheduled', 'ongoing', 'completed', 'missed', 'cancelled'],
            default: 'completed',
        },
        rescheduledDate: {
            type: Date,
        },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

export const Call = mongoose.model("Call", callSchema);
