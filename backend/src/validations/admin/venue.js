import Joi from "joi";

export const updateAdminVenueJoiSchema = Joi.object({
  isApproved: Joi.boolean().optional(),
  isActive: Joi.boolean().optional(),
}).min(1);
