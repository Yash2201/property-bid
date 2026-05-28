import Bid from "../../bid_requirement/model.js";
import mongoose from "mongoose";

export const chatAccessGuard = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const { bidId } = req.params || req.body;

    if (!bidId || !userId) {
      return res.status(400).json({
        success: false,
        message: "Missing bidId or userId.",
      });
    }

    // Fetch bid and validate
    const bid = await Bid.findById(new mongoose.Types.ObjectId(bidId));

    if (!bid) {
      return res.status(404).json({
        success: false,
        message: "Bid not found.",
      });
    }

    // Check if bid is accepted
    if (bid.status !== "accept") {
      return res.status(400).json({
        success: false,
        message: "Chat is only available for accepted bids.",
      });
    }

    // Verify user is participant
    const bidUserId = bid.userId.toString();
    const bidAdminId = bid.adminId.toString();
    const userIdStr = userId.toString();

    if (userIdStr !== bidUserId && userIdStr !== bidAdminId) {
      return res.status(403).json({
        success: false,
        message: "Access denied. You are not a participant in this chat.",
      });
    }

    // Attach bid to request for downstream handlers
    req.bid = bid;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};
