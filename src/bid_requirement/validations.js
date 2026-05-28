import Joi from "joi";
import { sendValidationError, BID_STATUS } from "../common/helper.js";

export const addBidValidation = (req, res, next) => {
  const schema = Joi.object({
    id: Joi.string().hex().length(24).required(),
    message: Joi.string().required(),
    price: Joi.number().min(1).required(),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return sendValidationError(res, error);
  }

  next();
};

export const statusUpdateBidValidation = (req, res, next) => {
  const schema = Joi.object({
    bidId: Joi.string().hex().length(24).required(),
    status: Joi.string()
      .valid(...Object.values(BID_STATUS))
      .required()
      .messages({
        "any.only": `Status must be one of: ${Object.values(BID_STATUS).join(", ")}`,
        "any.required": "Status is required",
      }),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return sendValidationError(res, error);
  }

  next();
};
