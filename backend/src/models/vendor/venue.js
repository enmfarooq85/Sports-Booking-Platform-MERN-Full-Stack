import mongoose from "mongoose";

const dayScheduleSchema = new mongoose.Schema(
  {
    isOpen: {
      type: Boolean,
      default: true,
    },

    openTime: {
      type: String,
      default: "08:00",
      match: /^([01]\d|2[0-3]):([0-5]\d)$/,
    },

    closeTime: {
      type: String,
      default: "23:00",
      match: /^([01]\d|2[0-3]):([0-5]\d)$/,
    },
  },
  {
    _id: false,
  },
);

const venueSchema = new mongoose.Schema(
  {

    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100,
    },

    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },

    category: {
      type: String,
      required: true,
      enum: [
        "Tennis",
        "Padel",
        "Badminton",
        "Football",
        "Basketball",
        "Cricket",
      ],
      index: true,
    },

    location: {
      address: {
        type: String,
        required: true,
        trim: true,
      },

      city: {
        type: String,
        required: true,
        trim: true,
        index: true,
      },

      state: {
        type: String,
        trim: true,
      },

      country: {
        type: String,
        required: true,
        trim: true,
      },

      coordinates: {
        latitude: {
          type: Number,
          required: true,
        },

        longitude: {
          type: Number,
          required: true,
        },
      },
    },

    pricePerHour: {
      type: Number,
      required: true,
      min: 0,
    },

    images: [
      {
        url: {
          type: String,
          required: true,
        },

        publicId: {
          type: String,
          required: true,
        },
      },
    ],
    
    facilities: [
      {
        type: String,
        trim: true,
      },
    ],

    operatingHours: {
      monday: {
        type: dayScheduleSchema,
        required: true,
      },

      tuesday: {
        type: dayScheduleSchema,
        required: true,
      },

      wednesday: {
        type: dayScheduleSchema,
        required: true,
      },

      thursday: {
        type: dayScheduleSchema,
        required: true,
      },

      friday: {
        type: dayScheduleSchema,
        required: true,
      },

      saturday: {
        type: dayScheduleSchema,
        required: true,
      },

      sunday: {
        type: dayScheduleSchema,
        required: true,
      },
    },

    bookingSettings: {
      slotDuration: {
        type: Number,
        required: true,
        default: 60,
        min: 15,
      },

      minBookingDuration: {
        type: Number,
        required: true,
        default: 60,
        min: 15,
      },

      maxBookingDuration: {
        type: Number,
        required: true,
        default: 180,
        min: 15,
      },
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    isApproved: {
      type: Boolean,
      default: true,
      index: true,
    },
  },

  {
    timestamps: true,
  },
);

const Venue = mongoose.model("Venue", venueSchema);

export default Venue;