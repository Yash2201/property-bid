import express from "express";
import { sendMessage, getMessages } from "./controller.js";
import { authenticateUser } from "../common/middleware/authentication.js";
import { sendMessageValidation } from "./validations.js";

const router = express.Router();

router.use(authenticateUser);

// POST /chat/message - send a message
router.post("/message", sendMessageValidation, sendMessage);

// GET /chat/messages/:bidId/:propertyId - fetch all messages for a bid
router.get("/messages/:bidId/:propertyId", getMessages);

export default router;
