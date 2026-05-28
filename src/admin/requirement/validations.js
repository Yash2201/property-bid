import Joi from "joi";
import { sendValidationError } from "../../common/helper.js"

export const createRequirementValidation = (req, res, next) => {
  const schema = Joi.object({
    property_name: Joi.string().min(3).max(100).required(),
    lat: Joi.number().min(-90).max(90).required(),
    long: Joi.number().min(-180).max(180).required(),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return sendValidationError(res, error);
  }

  next();
};

export const updateRequirementValidation = (req, res, next) => {
  const schema = Joi.object({
    lat: Joi.number().min(-90).max(90),
    long: Joi.number().min(-180).max(180),
  })
    .min(1)
    .messages({ "object.min": "No Data Found To Update." });

  const validateId = Joi.object({
    id: Joi.string().hex().length(24).required(),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });
  const { error: idError } = validateId.validate(req.params, { abortEarly: false });
  
  if (error) {
    return sendValidationError(res, error);
  }
  
  if (idError) {
    return sendValidationError(res, idError);
  }

  next();
};
