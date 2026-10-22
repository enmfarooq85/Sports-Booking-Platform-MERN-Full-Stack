import Booking from "../../models/user/booking.js";
import Venue from "../../models/vendor/venue.js";
import ApiError from "../../utils/api-error.js";

export const CreateBookingService = async (
  userId,
  venueId,
  bookingDate,
  startTime,
  endTime,
) => {
  const venue = await Venue.findById(venueId);

  if (!venue) {
    throw new ApiError({
      message: "Venue not found.",
      statusCode: 404,
    });
  }

  if (!venue.isActive) {
    throw new ApiError({
      message: "This venue is currently unavailable.",
      statusCode: 400,
    });
  }

  const bookingDateObj = new Date(`${bookingDate}T00:00:00`);

  if (Number.isNaN(bookingDateObj.getTime())) {
    throw new ApiError({
      message: "Invalid booking date.",
      statusCode: 400,
    });
  }

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  if (bookingDateObj < today) {
    throw new ApiError({
      message: "Booking date cannot be in the past.",
      statusCode: 400,
    });
  }

  const [startHour, startMinute] = startTime.split(":").map(Number);
  const [endHour, endMinute] = endTime.split(":").map(Number);

  if (
    Number.isNaN(startHour) ||
    Number.isNaN(startMinute) ||
    Number.isNaN(endHour) ||
    Number.isNaN(endMinute)
  ) {
    throw new ApiError({
      message: "Invalid booking time.",
      statusCode: 400,
    });
  }

  const startTotalMinutes = startHour * 60 + startMinute;
  const endTotalMinutes = endHour * 60 + endMinute;

  if (endTotalMinutes <= startTotalMinutes) {
    throw new ApiError({
      message: "End time must be after start time.",
      statusCode: 400,
    });
  }

  if (bookingDateObj.getTime() === today.getTime()) {
    const now = new Date();

    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    if (startTotalMinutes <= currentMinutes) {
      throw new ApiError({
        message: "Booking start time must be in the future.",
        statusCode: 400,
      });
    }
  }

  const days = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];

  const dayName = days[bookingDateObj.getDay()];

  const operatingHours = venue.operatingHours?.[dayName];

  if (!operatingHours) {
    throw new ApiError({
      message: "Operating hours are not configured for this day.",
      statusCode: 400,
    });
  }

  if (!operatingHours.isOpen) {
    throw new ApiError({
      message: `The venue is closed on ${dayName}.`,
      statusCode: 400,
    });
  }

  if (!operatingHours.openTime || !operatingHours.closeTime) {
    throw new ApiError({
      message: "Venue operating hours are not configured correctly.",
      statusCode: 400,
    });
  }

  const [openHour, openMinute] = operatingHours.openTime.split(":").map(Number);

  const [closeHour, closeMinute] = operatingHours.closeTime
    .split(":")
    .map(Number);

  const openTotalMinutes = openHour * 60 + openMinute;
  let closeTotalMinutes = closeHour * 60 + closeMinute;

  if (operatingHours.closeTime === "00:00" && openTotalMinutes > 0) {
    closeTotalMinutes = 24 * 60;
  }

  if (
    startTotalMinutes < openTotalMinutes ||
    endTotalMinutes > closeTotalMinutes
  ) {
    throw new ApiError({
      message: `Booking must be within venue operating hours (${operatingHours.openTime} - ${operatingHours.closeTime}).`,
      statusCode: 400,
    });
  }

  const durationMinutes = endTotalMinutes - startTotalMinutes;

  const { minBookingDuration, maxBookingDuration } = venue.bookingSettings;

  if (durationMinutes < minBookingDuration) {
    throw new ApiError({
      message: `Minimum booking duration is ${minBookingDuration} minutes.`,
      statusCode: 400,
    });
  }

  if (durationMinutes > maxBookingDuration) {
    throw new ApiError({
      message: `Maximum booking duration is ${maxBookingDuration} minutes.`,
      statusCode: 400,
    });
  }

  const duration = durationMinutes / 60;

  const pricePerHour = venue.pricePerHour;

  const totalAmount = pricePerHour * duration;

  const existingBooking = await Booking.findOne({
    venue: venueId,

    bookingDate: bookingDateObj,

    status: {
      $in: ["pending", "confirmed"],
    },

    startTime: {
      $lt: endTime,
    },

    endTime: {
      $gt: startTime,
    },
  });

  if (existingBooking) {
    throw new ApiError({
      message: "This venue is already booked for the selected time.",
      statusCode: 409,
    });
  }

  const booking = await Booking.create({
    customer: userId,
    vendor: venue.vendor,
    venue: venueId,

    bookingDate: bookingDateObj,

    startTime,
    endTime,

    duration,
    pricePerHour,
    totalAmount,

    status: "pending",

    paymentStatus: "pending",

    paymentId: null,
    paymentMethod: null,

    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  return booking;
};


export const GetBookingsByUserIdService = async ({
  userId,
  page = 1,
  limit = 10,
}) => {
  const skip = (page - 1) * limit;

  const filter = {
    customer: userId,
  };

  const [bookings, totalBookings] = await Promise.all([
    Booking.find(filter)
      .populate("venue")
      .populate("vendor", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Booking.countDocuments(filter),
  ]);

  return {
    bookings,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalBookings / limit),
      totalBookings,
      limit,
    },
  };
};


export const UpdateBookingService = async (bookingId, userId, data) => {
  const booking = await Booking.findOne({
    _id: bookingId,
    customer: userId,
  });

  if (!booking) {
    throw new ApiError({
      message: "Booking not found.",
      statusCode: 404,
    });
  }

  // Only pending bookings can be cancelled
  if (booking.status !== "pending") {
    throw new ApiError({
      message: "Only pending bookings can be cancelled.",
      statusCode: 400,
    });
  }

  // Customer can only cancel the booking
  if (data.status !== "cancelled") {
    throw new ApiError({
      message: "You can only cancel a booking.",
      statusCode: 400,
    });
  }

  // Customer can cancel only within 20 minutes
  const now = new Date();

  const createdAt = new Date(booking.createdAt);

  const twentyMinutes = 20 * 60 * 1000;

  const elapsedTime = now.getTime() - createdAt.getTime();

  if (elapsedTime > twentyMinutes) {
    throw new ApiError({
      message: "Booking can only be cancelled within 20 minutes of creation.",
      statusCode: 400,
    });
  }

  booking.status = "cancelled";

  await booking.save();

  return booking;
};

export const DeleteBookingService = async (bookingId, userId) => {
  const booking = await Booking.findOne({
    _id: bookingId,
    customer: userId,
  });

  if (!booking) {
    throw new ApiError({
      message: "Booking not found.",
      statusCode: 400,
    });
  }

  if (booking.status !== "pending") {
    throw new ApiError({
      message: "Only pending payment bookings can be deleted.",
      statusCode: 400,
    });
  }

  if (booking.paymentStatus !== "pending") {
    throw new ApiError({
      message:
        "This booking cannot be deleted because payment has already been processed.",
      statusCode: 400,
    });
  }

  await Booking.findByIdAndDelete(bookingId);
  return booking;
};

export const GetUserMiniBookingStatsService = async (userId) => {
  const now = new Date();

  // Start of today
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );

  // Start of tomorrow
  const startOfTomorrow = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
  );

  const stats = await Booking.aggregate([
    {
      $match: {
        customer: userId,
      },
    },

    {
      $group: {
        _id: null,

        // =========================
        // BOOKING COUNTS
        // =========================

        totalBookings: {
          $sum: 1,
        },

        pendingBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "pending"] }, 1, 0],
          },
        },

        confirmedBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "confirmed"] }, 1, 0],
          },
        },

        completedBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "completed"] }, 1, 0],
          },
        },

        cancelledBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0],
          },
        },

        rejectedBookings: {
          $sum: {
            $cond: [{ $eq: ["$status", "rejected"] }, 1, 0],
          },
        },

        // =========================
        // MONEY
        // =========================

        totalSpent: {
          $sum: {
            $cond: [
              {
                $eq: ["$paymentStatus", "paid"],
              },
              "$totalAmount",
              0,
            ],
          },
        },

        pendingPaymentAmount: {
          $sum: {
            $cond: [
              {
                $eq: ["$paymentStatus", "pending"],
              },
              "$totalAmount",
              0,
            ],
          },
        },

        paidAmount: {
          $sum: {
            $cond: [
              {
                $eq: ["$paymentStatus", "paid"],
              },
              "$totalAmount",
              0,
            ],
          },
        },

        refundedAmount: {
          $sum: {
            $cond: [
              {
                $eq: ["$paymentStatus", "refunded"],
              },
              "$totalAmount",
              0,
            ],
          },
        },

        // =========================
        // TODAY
        // =========================

        todayBookings: {
          $sum: {
            $cond: [
              {
                $and: [
                  {
                    $gte: ["$bookingDate", startOfToday],
                  },
                  {
                    $lt: ["$bookingDate", startOfTomorrow],
                  },
                ],
              },
              1,
              0,
            ],
          },
        },
      },
    },

    {
      $project: {
        _id: 0,

        totalBookings: 1,

        pendingBookings: 1,
        confirmedBookings: 1,
        completedBookings: 1,
        cancelledBookings: 1,
        rejectedBookings: 1,

        totalSpent: 1,
        pendingPaymentAmount: 1,
        paidAmount: 1,
        refundedAmount: 1,

        todayBookings: 1,
      },
    },
  ]);

  return (
    stats[0] || {
      totalBookings: 0,

      pendingBookings: 0,
      confirmedBookings: 0,
      completedBookings: 0,
      cancelledBookings: 0,
      rejectedBookings: 0,

      totalSpent: 0,
      pendingPaymentAmount: 0,
      paidAmount: 0,
      refundedAmount: 0,

      todayBookings: 0,
    }
  );
};

export const GetUserMonthlySpendingService = async (userId) => {
  const now = new Date();

  // First day of current month
  const currentMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  // First day of 5 months before current month
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const stats = await Booking.aggregate([
    {
      $match: {
        customer: userId,

        createdAt: {
          $gte: sixMonthsAgo,
          $lt: new Date(now.getFullYear(), now.getMonth() + 1, 1),
        },

        paymentStatus: "paid",
      },
    },

    {
      $group: {
        _id: {
          year: {
            $year: "$createdAt",
          },

          month: {
            $month: "$createdAt",
          },
        },

        spent: {
          $sum: "$totalAmount",
        },
      },
    },

    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
  ]);

  // Fill all six months
  const monthlyStats = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    const found = stats.find(
      (item) => item._id.year === year && item._id.month === month,
    );

    monthlyStats.push({
      month: date.toLocaleString("en-US", {
        month: "short",
      }),

      revenue: found?.spent ?? 0,
    });
  }

  return monthlyStats;
};

export const GetUserMonthlyBookingStatsService = async (userId) => {
  const now = new Date();

  // Start of six-month period
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  // Start of next month
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);

  const stats = await Booking.aggregate([
    {
      $match: {
        customer: userId,

        createdAt: {
          $gte: sixMonthsAgo,
          $lt: nextMonth,
        },
      },
    },

    {
      $group: {
        _id: {
          year: {
            $year: "$createdAt",
          },

          month: {
            $month: "$createdAt",
          },
        },

        pending: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "pending"],
              },
              1,
              0,
            ],
          },
        },

        confirmed: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "confirmed"],
              },
              1,
              0,
            ],
          },
        },

        cancelled: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "cancelled"],
              },
              1,
              0,
            ],
          },
        },

        rejected: {
          $sum: {
            $cond: [
              {
                $eq: ["$status", "rejected"],
              },
              1,
              0,
            ],
          },
        },
      },
    },

    {
      $sort: {
        "_id.year": 1,
        "_id.month": 1,
      },
    },
  ]);

  // Create all six months
  const monthlyStats = [];

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);

    const year = date.getFullYear();
    const month = date.getMonth() + 1;

    const found = stats.find(
      (item) => item._id.year === year && item._id.month === month,
    );

    monthlyStats.push({
      month: date.toLocaleString("en-US", {
        month: "short",
      }),

      pending: found?.pending ?? 0,
      confirmed: found?.confirmed ?? 0,
      cancelled: found?.cancelled ?? 0,
      rejected: found?.rejected ?? 0,
    });
  }

  return monthlyStats;
};
