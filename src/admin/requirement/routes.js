import express from "express";
import { addRequirement, getRequirement, editRequirement } from "./controller.js";
import { updateRequirementValidation, createRequirementValidation } from "./validations.js";
import {isAdminUser} from "../../common/middleware/authentication.js";

const router  = express.Router();

router.use(isAdminUser);

router.get('/requirement',  getRequirement);
router.post('/requirement', createRequirementValidation, addRequirement);
router.put('/requirement/:id', updateRequirementValidation, editRequirement);


export default router;
