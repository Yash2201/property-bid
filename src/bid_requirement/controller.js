import {  createBidByUserLatLong,fetchBidByUser,updateBidStatusByAdmin } from "./service.js";
import { getLatLong } from "../common/helper.js"

export const addBid = async (req, res, next) => {
  try {
    const {lat, long} = getLatLong(req.user.savedLocations);
    const { id, price, message } = req.body;
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const bid = await createBidByUserLatLong(lat, long, id, price, message, userId);
    res.status(201).send({ success: true, data: bid });
  } catch (err) {
    next(err);
  }
};

export const viewBid = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const bid = await fetchBidByUser(userId, req.user?.role);
    res.status(200).send({ success: true, data: bid });
  } catch (err) {
    next(err);
  }
};

export const statusUpdateBid = async (req, res, next) => {
  try {
    const userId = req.user?._id || req.user?.id || req.user?.userId;
    const {bidId, status } = req.body;
    const bid = await updateBidStatusByAdmin(bidId, userId, status);
    res.status(200).send({ success: true, data: bid });
  } catch (err) {
    next(err);
  }
};
