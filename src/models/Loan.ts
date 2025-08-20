import mongoose from 'mongoose';

const loanSchema = new mongoose.Schema(
  {
    loanNumber: {
      type: String,
      required: true,
      unique: true,
    },
    accountNumber: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Account',
    },
    loanType: {
      type: String,
      required: true,
    },
    principalAmount: {
      type: Number,
      required: true,
    },
    interestRate: {
      type: Number,
      required: true,
    },
    termMonths: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      required: true,
      default: 'pending',
    },
    remarks: {
      type: String,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Loan = mongoose.model('Loan', loanSchema);
