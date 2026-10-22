import Joi from "joi";

export const updateAdminUserJoiSchema = Joi.object({
  name: Joi.string().trim().min(2).max(50).optional(),
  email: Joi.string().trim().lowercase().email().optional(),
  hasAccess: Joi.boolean().optional(),
  isVerified: Joi.boolean().optional(),
}).min(1);
