import mongoose from "mongoose";

export interface ICustomer {
  name: string;
  email: string;
  accountNumber: string;
  address: string;
  phoneNumber: string;
  loanType: string;
  accountType: string;
  remarks?: string;
}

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
      default: "",
    },
  },
  {
    timestamps: true,
    versions: false,
  }
);

export const Customer = mongoose.models.Customer || mongoose.model<ICustomer>("Customer", customerSchema);
