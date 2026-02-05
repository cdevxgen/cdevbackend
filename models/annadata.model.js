import mongoose from "mongoose";

const annadataSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location/Address is required"],
      trim: true,
    },
    message: {
      type: String,
      required: [true, "Message is required"],
    },
    photoUrl: {
      type: String,
      default: "", // Stores the Cloudinary URL if provided
    },
    requestType: {
      type: String,
      enum: ["contact", "issue"],
      required: true,
      default: "contact",
    },
    language: {
      type: String,
      enum: ["en", "kn"],
      default: "en",
    },
    // Optional: Status field for Admin management (Pending, Resolved, etc.)
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Prevent model recompilation error in Next.js development
export const Annadata =
  mongoose.models.Annadata || mongoose.model("Annadata", annadataSchema);
