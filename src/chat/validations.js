import Joi from "joi";
import { sendValidationError } from "../common/helper.js";

export const sendMessageValidation = (req, res, next) => {
  const schema = Joi.object({
    adminId: Joi.string().hex().length(24).required(),
    userId: Joi.string().hex().length(24).required(),
    propertyId: Joi.string().hex().length(24).required(),
    message: Joi.string().required(),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return sendValidationError(res, error);
  }

  next();
};