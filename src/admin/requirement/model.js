// models/Requirement.model.js
import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const requirementSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
      required: true,
    },
    property_name: {
      type: String,
      required: true,
      trim: true,
    },
    lat: {
      type: Number,
      required: true,
    },
    long: {
      type: Number,
      required: true,
    },

    // GeoJSON field for $nearSphere queries
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]  ← order matters!
        required: true,
      },
    },
  },
  { timestamps: true }
);

requirementSchema.index({ location: "2dsphere" });

requirementSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: true,
});

const Requirement = mongoose.model("Requirement", requirementSchema);
export default Requirement;