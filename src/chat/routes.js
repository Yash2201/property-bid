import express from "express";
import { sendMessage,readMessage } from "./controller.js";
import { authenticateUser } from "../common/middleware/authentication.js";
import { sendMessageValidation } from "./validations.js"

const router  = express.Router();

router.use(authenticateUser);
router.get('/read',  readMessage);
router.post('/sent', sendMessageValidation,  sendMessage);

export default router;
