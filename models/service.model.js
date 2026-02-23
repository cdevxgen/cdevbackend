import mongoose from "mongoose";

const MetricSchema = new mongoose.Schema(
  {
    timePerAcreMinutes: Number,
    patternNotes: String,
    unit: String,
    capacityKgMin: Number,
    capacityKgMax: Number,
  },
  { _id: false }
);

const VariantSchema = new mongoose.Schema(
  {
    variantName: {
      type: String,
      required: true,
    },
    specifications: {
      type: String,
    },
    regularPrice: {
      type: Number,
      default: null,
    },
    ourPrice: {
      type: Number,
      default: null,
    },
    commission: {
      type: Number,
      default: 0,
    },
    commissionType: {
      type: String,
      enum: ["FLAT", "FLAT_PER_ORDER", "PERCENTAGE_PER_LOAD"],
      default: "FLAT",
    },
    metrics: MetricSchema,
  },
  { _id: false }
);

const ServiceSchema = new mongoose.Schema(
  {
    serviceId: {
      type: String,
      required: true,
      unique: true,
    },
    category: {
      type: String,
      required: true,
    },
    serviceName: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
    },
    pricingUnit: {
      type: String,
      enum: [
        "PER_HOUR",
        "PER_KM",
        "PER_LOAD",
        "PER_ORDER",
        "PER_LENGTH",
        "HYBRID",
      ],
      required: true,
    },
    variants: {
      type: [VariantSchema],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Service = mongoose.model("Service", ServiceSchema);
