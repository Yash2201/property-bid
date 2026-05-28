import {  fetchMessageFromChat,createChat } from "./service.js";

export const sendMessage = async (req, res, next) => {
  try {
    const { adminId, userId, message, propertyId } = req.body;
    const message = await createChat(adminId, userId, propertyId,  message);
    res.status(201).send({ success: true, data: message });
  } catch (err) {
    next(err);
  }
};

export const readMessage = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const bid = await fetchMessageFromChat(userId, req.user?.role);
    res.status(200).send({ success: true, data: bid });
  } catch (err) {
    next(err);
  }
};