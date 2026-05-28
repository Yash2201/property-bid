import express from "express";
import { getRequirementByUserLocation } from "../admin/requirement/controller.js";
import { addBid, viewBid, statusUpdateBid } from "./controller.js";
import {authenticateUser,isAdminUser} from "../common/middleware/authentication.js";
import { addBidValidation, statusUpdateBidValidation } from "./validations.js"

const router  = express.Router();

// User Routes
router.get('/nearby-requirement',authenticateUser,  getRequirementByUserLocation);
router.get('/view-bid',authenticateUser,  viewBid);


// Admin Routes
router.post('/nearby-requirement',isAdminUser ,addBidValidation,  addBid);
router.put('/update-status', isAdminUser, statusUpdateBidValidation,  statusUpdateBid);

export default router;
