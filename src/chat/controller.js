import { createChatMessage, fetchChatMessagesByBid } from "./service.js";

export const sendMessage = async (req, res, next) => {
  try {
    const senderId = req.user?._id || req.user?.id || req.user?.userId;
    const { bidId, propertyId, message } = req.body;

    const chatMessage = await createChatMessage(bidId, propertyId, senderId, message);
    res.status(201).send({ success: true, data: chatMessage });
  } catch (err) {
    next(err);
  }
};

export const getMessages = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const userRole = req.user?.role;
    const { bidId, propertyId } = req.params;

    const messages = await fetchChatMessagesByBid(bidId, propertyId, userId, userRole);
    res.status(200).send({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
};