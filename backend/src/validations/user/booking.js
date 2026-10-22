import Joi from "joi";

export const createBookingJoiSchema = Joi.object({
  bookingDate: Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .required()
    .messages({
      "string.isoDate": "Please provide a valid booking date.",
      "any.required": "Booking date is required.",
    }),

  startTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required()
    .messages({
      "string.pattern.base": "Start time must be in HH:mm format.",
      "any.required": "Start time is required.",
    }),

  endTime: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
    .required()
    .messages({
      "string.pattern.base": "End time must be in HH:mm format.",
      "any.required": "End time is required.",
    }),
});

export const updateBookingJoiSchema = Joi.object({
  status: Joi.string().valid("cancelled").required().messages({
    "any.only": "You can only cancel a booking.",
    "any.required": "Booking status is required.",
  }),
});
