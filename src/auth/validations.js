import Joi from "joi";

export const loginValidation = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().trim().required(),
    password: Joi.string().required(),
  })

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    const combinedErrors = error.details.map((detail) => detail.message).join('; ');
    return res.status(400).send({ message: combinedErrors });
  }

  next();
}