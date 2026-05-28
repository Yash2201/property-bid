import express from "express";
import { login } from "./controller.js";
import { loginValidation } from "./validations.js";

const router  = express.Router();

router.post('/login', loginValidation, login);

export default router;
