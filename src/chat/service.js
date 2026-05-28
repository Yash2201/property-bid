import Chat from "./model.js";
import Bid from "../bid_requirement/model.js";
import { buildHttpError } from "../common/helper.js";
import mongoose from "mongoose";

export const createChatMessage = async (bidId, propertyId, senderId, message) => {
  try {
    if (!bidId || !propertyId || !senderId || !message) {
      throw buildHttpError("Missing required fields: bidId, propertyId, senderId, message", 400);
    }

    // Fetch bid and validate status
    const bid = await Bid.findById(new mongoose.Types.ObjectId(bidId)).lean();
    
    if (!bid) {
      throw buildHttpError("Bid not found.", 404);
    }

    if (bid.status !== "accept") {
      throw buildHttpError("Chat is only available for accepted bids.", 400);
    }

    // Verify sender is participant (either userId or adminId)
    const bidUserId = bid.userId.toString();
    const bidAdminId = bid.adminId.toString();
    const senderIdStr = senderId.toString();

    if (senderIdStr !== bidUserId && senderIdStr !== bidAdminId) {
      throw buildHttpError("You are not a participant in this chat.", 403);
    }

    // Determine receiver
    const receiverId = senderIdStr === bidUserId ? bidAdminId : bidUserId;

    // Create message
    const chatMessage = await Chat.create({
      bidId: new mongoose.Types.ObjectId(bidId),
      senderId: new mongoose.Types.ObjectId(senderId),
      receiverId: new mongoose.Types.ObjectId(receiverId),
      propertyId: new mongoose.Types.ObjectId(propertyId),
      message,
    });

    return chatMessage;
  } catch (err) {
    throw err;
  }
};

export const fetchChatMessagesByBid = async (bidId, propertyId, userId, userRole) => {
  try {
    if (!bidId || !propertyId || !userId) {
      throw buildHttpError("Missing required fields: bidId, propertyId, userId", 400);
    }

    // Fetch bid and validate status
    const bid = await Bid.findById(new mongoose.Types.ObjectId(bidId)).lean();
    
    if (!bid) {
      throw buildHttpError("Bid not found.", 404);
    }

    if (bid.status !== "accept") {
      throw buildHttpError("Chat is only available for accepted bids.", 400);
    }

    // Verify user is participant
    const bidUserId = bid.userId.toString();
    const bidAdminId = bid.adminId.toString();
    const userIdStr = userId.toString();

    if (userIdStr !== bidUserId && userIdStr !== bidAdminId) {
      throw buildHttpError("You are not a participant in this chat.", 403);
    }

    // Fetch all messages for this bid, sorted by creation time
    const messages = await Chat.find({
      bidId: new mongoose.Types.ObjectId(bidId),
    })
      .select("senderId receiverId message createdAt")
      .populate("senderId", "name email")
      .populate("receiverId", "name email")
      .sort({ createdAt: 1 })
      .lean();

    return messages;
  } catch (err) {
    throw err;
  }
};

export const ensureChatThreadExists = async (bidId) => {
  try {
    // Check if chat thread already exists for this bid
    let chatThread = await Chat.findOne({
      bidId: new mongoose.Types.ObjectId(bidId),
    }).lean();

    if (!chatThread) {
      // Fetch bid to get participants
      const bid = await Bid.findById(new mongoose.Types.ObjectId(bidId));
      
      if (!bid) {
        throw buildHttpError("Bid not found.", 404);
      }

      // Create placeholder chat thread (empty, no initial message)
      chatThread = await Chat.create({
        bidId: new mongoose.Types.ObjectId(bidId),
        senderId: bid.adminId,
        receiverId: bid.userId,
        propertyId: bid.propertyId,
        message: "[Chat thread created]",
      });
    }

    return chatThread;
  } catch (err) {
    throw err;
  }
};

