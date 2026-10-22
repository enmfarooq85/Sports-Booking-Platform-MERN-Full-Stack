import Joi from "joi";

export const signupJoiSchema = Joi.object({
  name: Joi.string().min(3).max(100).trim().required(),
  email: Joi.string().email().trim().required(),
  role: Joi.string().valid("user", "vendor").required(),
  password: Joi.string().min(8).required(),
});

export const signinJoiSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

export const verifyUserEmailJoiSchema = Joi.object({
  token: Joi.string().required(),
});

export const forgotPasswordJoiSchema = Joi.object({
  email: Joi.string().email().required(),
});

export const resetPasswordJoiSchema = Joi.object({
  token: Joi.string().required(),
  newPassword: Joi.string().min(8).required(),
});

export const changePasswordJoiSchema = Joi.object({
  oldPassword: Joi.string().min(8).required(),
  newPassword: Joi.string().min(8).required(),
});
