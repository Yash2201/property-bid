import Bid from "./model.js";
import { fetchRequirementByUserLatLong } from "../admin/requirement/service.js";
import { ensureChatThreadExists } from "../chat/service.js";
import { buildHttpError } from "../common/helper.js";
import mongoose from "mongoose";

export const createBidByUserLatLong = async (
  lat,
  long,
  id,
  price,
  message,
  userId,
) => {
  try {
    const requirements = await fetchRequirementByUserLatLong(lat, long, id);
    const requirement = Array.isArray(requirements)
      ? requirements[0]
      : requirements;

    if (!requirement) {
      throw buildHttpError("Given Requirement Not Found.", 404);
    }

    if (!userId) {
      throw buildHttpError("Authenticated user id not found.", 401);
    }

    const adminId = requirement.createdBy?._id || requirement.createdBy;

    if (!adminId) {
      throw buildHttpError("Requirement owner not found.", 404);
    }

    const createdBid = await Bid.create({
      userId,
      adminId,
      propertyId: id,
      price,
      message,
    });

    return {
      bid: createdBid,
      requirement,
    };
  } catch (err) {
    if (err.code === 11000) {
      throw buildHttpError(
        "You have already placed a bid on this property.",
        409,
      );
    }
    throw err;
  }
};

export const fetchBidByUser = async (userId, role) => {
  try {
    if (!userId) {
      throw buildHttpError("Authenticated user id not found.", 401);
    }

    const query = {};

    if (role === "admin") {
      query.adminId = userId;
    } else {
      query.userId = userId;
    }

    const Bids = await Bid.find(query)
      .select("adminId propertyId message price status")
      .populate("adminId", "name email")
      .populate("propertyId", "property_name location")
      .lean();

    return Bids;
  } catch (err) {
    throw err;
  }
};

export const updateBidStatusByAdmin = async (bidId, adminId, status) => {
  try {
    const bid = await Bid.updateOne({ _id: new mongoose.Types.ObjectId(bidId), adminId },{status});

    // If status is 'accept', auto-create chat thread
    if (status === "accept") {
      await ensureChatThreadExists(bidId);
    }

    return bid;
  } catch (err) {
    throw err;
  }
};
