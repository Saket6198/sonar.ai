import mongoose from 'mongoose';

const accountSchema = new mongoose.Schema(
    {
        accountNumber: {
            type: String,
            required: true,
            unique: true,
        },
        accountType: {
            type: String,
            required: true,
        },
        balance: {
            type: Number,
            required: true,
            default: 0,
        },
        ownerPhoneNumber: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Customer',
        },
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

