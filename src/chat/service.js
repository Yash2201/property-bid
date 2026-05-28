import Chat from "./model.js";
import { fetchRequirementByUserLatLong } from "../admin/requirement/service.js";
import { buildHttpError } from "../common/helper.js";
import mongoose from "mongoose";

export const createChat = async (adminId, userId, propertyId, message) => {
  try {
    const chat = await Chat.create({adminId, userId, propertyId, message});

    return chat;
  } catch (err) {
    throw err;
  }
};

export const fetchMessageFromChat = async (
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

