import Booking from "../../models/user/booking.js";
import ApiError from "../../utils/api-error.js";



export const GetAdminBookingsService = async ({ page = 1, limit = 10 }) => {
  const skip = (page - 1) * limit;

  const [bookings, totalBookings] = await Promise.all([
    Booking.find()
      .populate({
        path: "customer",
        select: "name email role isVerified hasAccess",
      })
      .populate({
        path: "venue",
        select: "name category pricePerHour location images vendor",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    Booking.countDocuments(),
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
