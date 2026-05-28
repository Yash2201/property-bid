import mongoose from "mongoose";
import mongooseDelete from "mongoose-delete";

const bidSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
      required: true,
    },
    adminId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      index: true,
      required: true,
    },
    propertyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Requirement",
      index: true,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      trim: true,
      enum: ['accept','rejected','pending'],
      default: 'pending',
    },
  },
  { timestamps: true },
);

bidSchema.index({ userId: 1, propertyId: 1 }, { unique: true });

bidSchema.plugin(mongooseDelete, {
  deletedAt: true,
  deletedBy: true,
  overrideMethods: true,
});

const Bid = mongoose.model("Bid", bidSchema);

export default Bid;
