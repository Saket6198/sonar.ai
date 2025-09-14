import mongoose from "mongoose";

const callGroupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: "",
    },
    phoneNumbers: [
      {
        number: {
          type: String,
          required: true,
        },
        label: {
          type: String,
          default: "",
        },
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const CallGroup = mongoose.model("CallGroup", callGroupSchema);
