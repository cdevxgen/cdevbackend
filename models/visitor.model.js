import mongoose from "mongoose";

const VisitorSchema = new mongoose.Schema(
  {
    totalVisitors: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

export const Visitor = mongoose.model("Visitor", VisitorSchema);
