import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        accountNumber: {
            type: String,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
        phoneNumber: {
            type: String,
            required: true,
        },
        loanType: {
            type: String,
            required: true,
        },
        accountType: {
            type: String,
            required: true,
        },
        remarks: {
            type: String,
            default: '',
        }
    },
    {
        timestamps: true,
        versions: false,
    }
);

export const Customer = mongoose.model("Customer", customerSchema);