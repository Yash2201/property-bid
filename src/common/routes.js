import express from "express";
import adminRouters from "../admin/requirement/routes.js";
import authRouters from "../auth/routes.js";
import bidRouters from "../bid_requirement/routes.js";
import chatRouters from "../chat/routes.js";

const router = express.Router();

router.use('/admin', adminRouters);
router.use('/auth', authRouters);
router.use('/bid', bidRouters);
router.use('/chat', chatRouters);

export default router;
