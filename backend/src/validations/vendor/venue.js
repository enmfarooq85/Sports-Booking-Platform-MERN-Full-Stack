import Joi from "joi";

const timeSchema = Joi.string()
  .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
  .allow(null);

const operatingDaySchema = Joi.object({
  isOpen: Joi.boolean().optional(),

  openTime: timeSchema.optional().messages({
    "string.pattern.base": "Opening time must be in HH:mm format.",
  }),

  closeTime: timeSchema.optional().messages({
    "string.pattern.base": "Closing time must be in HH:mm format.",
  }),
});

export const createVenueJoiSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).required().messages({
    "string.empty": "Venue name is required.",
    "string.min": "Venue name must be at least 3 characters.",
    "string.max": "Venue name cannot exceed 100 characters.",
    "any.required": "Venue name is required.",
  }),

  description: Joi.string().trim().min(20).max(1000).required().messages({
    "string.empty": "Venue description is required.",
    "string.min": "Description must be at least 20 characters.",
    "string.max": "Description cannot exceed 1000 characters.",
    "any.required": "Venue description is required.",
  }),

  category: Joi.string()
    .valid("Tennis", "Padel", "Badminton", "Football", "Basketball", "Cricket")
    .required()
    .messages({
      "any.only": "Please select a valid venue category.",
      "any.required": "Venue category is required.",
    }),

  location: Joi.object({
    address: Joi.string().trim().required().messages({
      "string.empty": "Venue address is required.",
      "any.required": "Venue address is required.",
    }),

    city: Joi.string().trim().required().messages({
      "string.empty": "City is required.",
      "any.required": "City is required.",
    }),

    state: Joi.string().trim().allow("", null),

    country: Joi.string().trim().required().messages({
      "string.empty": "Country is required.",
      "any.required": "Country is required.",
    }),

    coordinates: Joi.object({
      latitude: Joi.number().min(-90).max(90).required().messages({
        "number.base": "Latitude must be a number.",
        "number.min": "Latitude cannot be less than -90.",
        "number.max": "Latitude cannot be greater than 90.",
        "any.required": "Latitude is required.",
      }),

      longitude: Joi.number().min(-180).max(180).required().messages({
        "number.base": "Longitude must be a number.",
        "number.min": "Longitude cannot be less than -180.",
        "number.max": "Longitude cannot be greater than 180.",
        "any.required": "Longitude is required.",
      }),
    }).required(),
  }).required(),

  pricePerHour: Joi.number().min(0).required().messages({
    "number.base": "Price per hour must be a number.",
    "number.min": "Price cannot be negative.",
    "any.required": "Price per hour is required.",
  }),

  facilities: Joi.array()
    .items(Joi.string().trim().min(2).max(50))
    .max(20)
    .default([])
    .messages({
      "array.max": "You can add a maximum of 20 facilities.",
    }),

  operatingHours: Joi.object({
    monday: operatingDaySchema.required(),
    tuesday: operatingDaySchema.required(),
    wednesday: operatingDaySchema.required(),
    thursday: operatingDaySchema.required(),
    friday: operatingDaySchema.required(),
    saturday: operatingDaySchema.required(),
    sunday: operatingDaySchema.required(),
  })
    .required()
    .messages({
      "any.required": "Operating hours are required.",
    }),

  bookingSettings: Joi.object({
    slotDuration: Joi.number().integer().min(15).max(240).required().messages({
      "number.base": "Slot duration must be a number.",
      "number.integer": "Slot duration must be a whole number.",
      "number.min": "Slot duration must be at least 15 minutes.",
      "number.max": "Slot duration cannot exceed 240 minutes.",
      "any.required": "Slot duration is required.",
    }),

    minBookingDuration: Joi.number()
      .integer()
      .min(15)
      .max(240)
      .required()
      .messages({
        "number.base": "Minimum booking duration must be a number.",
        "number.integer": "Minimum booking duration must be a whole number.",
        "number.min": "Minimum booking duration must be at least 15 minutes.",
        "number.max": "Minimum booking duration cannot exceed 240 minutes.",
        "any.required": "Minimum booking duration is required.",
      }),

    maxBookingDuration: Joi.number()
      .integer()
      .min(15)
      .max(480)
      .required()
      .messages({
        "number.base": "Maximum booking duration must be a number.",
        "number.integer": "Maximum booking duration must be a whole number.",
        "number.min": "Maximum booking duration must be at least 15 minutes.",
        "number.max": "Maximum booking duration cannot exceed 480 minutes.",
        "any.required": "Maximum booking duration is required.",
      }),
  })
    .required()
    .custom((value, helpers) => {
      if (value.minBookingDuration > value.maxBookingDuration) {
        return helpers.error("any.invalid");
      }

      if (value.slotDuration > value.maxBookingDuration) {
        return helpers.error("any.invalid");
      }

      return value;
    })
    .messages({
      "any.required": "Booking settings are required.",
      "any.invalid":
        "Minimum booking duration cannot be greater than maximum booking duration, and slot duration cannot exceed maximum booking duration.",
    }),

  images: Joi.any().optional(),

  isActive: Joi.boolean().optional().default(true).messages({
    "boolean.base": "isActive must be a boolean.",
  }),
});

export const updateVenueJoiSchema = Joi.object({
  name: Joi.string().trim().min(3).max(100).optional().messages({
    "string.empty": "Venue name cannot be empty.",
    "string.min": "Venue name must be at least 3 characters.",
    "string.max": "Venue name cannot exceed 100 characters.",
  }),

  description: Joi.string().trim().min(20).max(1000).optional().messages({
    "string.empty": "Venue description cannot be empty.",
    "string.min": "Description must be at least 20 characters.",
    "string.max": "Description cannot exceed 1000 characters.",
  }),

  category: Joi.string()
    .valid("Tennis", "Padel", "Badminton", "Football", "Basketball", "Cricket")
    .optional()
    .messages({
      "any.only": "Please select a valid venue category.",
    }),

  location: Joi.object({
    address: Joi.string().trim().optional().messages({
      "string.empty": "Venue address cannot be empty.",
    }),

    city: Joi.string().trim().optional().messages({
      "string.empty": "City cannot be empty.",
    }),

    state: Joi.string().trim().allow("", null).optional(),

    country: Joi.string().trim().optional().messages({
      "string.empty": "Country cannot be empty.",
    }),

    coordinates: Joi.object({
      latitude: Joi.number().min(-90).max(90).optional().messages({
        "number.base": "Latitude must be a number.",
        "number.min": "Latitude cannot be less than -90.",
        "number.max": "Latitude cannot be greater than 90.",
      }),

      longitude: Joi.number().min(-180).max(180).optional().messages({
        "number.base": "Longitude must be a number.",
        "number.min": "Longitude cannot be less than -180.",
        "number.max": "Longitude cannot be greater than 180.",
      }),
    }).optional(),
  }).optional(),

  pricePerHour: Joi.number().min(0).optional().messages({
    "number.base": "Price per hour must be a number.",
    "number.min": "Price cannot be negative.",
  }),

  facilities: Joi.array()
    .items(Joi.string().trim().min(2).max(50))
    .max(20)
    .optional()
    .messages({
      "array.base": "Facilities must be an array.",
      "array.max": "You can add a maximum of 20 facilities.",
    }),

  operatingHours: Joi.object({
    monday: operatingDaySchema.optional(),
    tuesday: operatingDaySchema.optional(),
    wednesday: operatingDaySchema.optional(),
    thursday: operatingDaySchema.optional(),
    friday: operatingDaySchema.optional(),
    saturday: operatingDaySchema.optional(),
    sunday: operatingDaySchema.optional(),
  }).optional(),

  bookingSettings: Joi.object({
    slotDuration: Joi.number().integer().min(15).max(240).optional().messages({
      "number.base": "Slot duration must be a number.",
      "number.integer": "Slot duration must be a whole number.",
      "number.min": "Slot duration must be at least 15 minutes.",
      "number.max": "Slot duration cannot exceed 240 minutes.",
    }),

    minBookingDuration: Joi.number()
      .integer()
      .min(15)
      .max(240)
      .optional()
      .messages({
        "number.base": "Minimum booking duration must be a number.",
        "number.integer": "Minimum booking duration must be a whole number.",
        "number.min": "Minimum booking duration must be at least 15 minutes.",
        "number.max": "Minimum booking duration cannot exceed 240 minutes.",
      }),

    maxBookingDuration: Joi.number()
      .integer()
      .min(15)
      .max(480)
      .optional()
      .messages({
        "number.base": "Maximum booking duration must be a number.",
        "number.integer": "Maximum booking duration must be a whole number.",
        "number.min": "Maximum booking duration must be at least 15 minutes.",
        "number.max": "Maximum booking duration cannot exceed 480 minutes.",
      }),
  })
    .optional()
    .custom((value, helpers) => {
      const { slotDuration, minBookingDuration, maxBookingDuration } = value;

      if (
        minBookingDuration !== undefined &&
        maxBookingDuration !== undefined &&
        minBookingDuration > maxBookingDuration
      ) {
        return helpers.error("any.invalid");
      }

      if (
        slotDuration !== undefined &&
        maxBookingDuration !== undefined &&
        slotDuration > maxBookingDuration
      ) {
        return helpers.error("any.invalid");
      }

      return value;
    })
    .messages({
      "any.invalid":
        "Minimum booking duration cannot be greater than maximum booking duration, and slot duration cannot exceed maximum booking duration.",
    }),

  images: Joi.any().optional(),

  isActive: Joi.boolean().optional().messages({
    "boolean.base": "isActive must be a boolean.",
  }),
}).min(1);
